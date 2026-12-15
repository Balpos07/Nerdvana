import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 16_384;
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xgayypen";
const SERVICE_OPTIONS = [
  "Nerdvana Technologies",
  "Figures by Nerdvana",
  "Cloud, DevOps & Security",
  "Software & Web Engineering",
  "AI, Automations, Data & Enterprise Systems",
  "Branding & UI/UX Design",
  "Marketing, Content & Growth",
  "Other",
  "Not sure",
];
const BUDGET_OPTIONS = [
  "Under $10,000",
  "$10,000 to $25,000",
  "$25,000 to $50,000",
  "$50,000+",
];
const TIMEFRAME_OPTIONS = [
  "Immediately / ASAP",
  "Within 1 month",
  "1 to 3 months",
  "Flexible / Exploring",
];

type ContactSubmission = {
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  services: string[];
  description: string;
  budget: string;
  timeframe: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= maxLength ? trimmed : null;
}

function isOneOf(value: string | null, options: string[]): value is string {
  return value !== null && options.includes(value);
}

function isValidBudget(value: string | null): value is string {
  return (
    value !== null &&
    (isOneOf(value, BUDGET_OPTIONS) || /^\$\d{1,12}(?:\.\d{1,2})?$/.test(value))
  );
}

function parseSubmission(body: unknown): ContactSubmission | null {
  if (!isRecord(body)) return null;

  const name = readText(body.name, 120);
  const email = readText(body.email, 254)?.toLowerCase() ?? null;
  const phone = readText(body.phone, 40);
  const company = readText(body.company, 160);
  const country = readText(body.country, 100);
  const description = readText(body.description, 5_000);
  const budget = readText(body.budget, 40);
  const timeframe = readText(body.timeframe, 40);

  if (
    !name ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone ||
    !company ||
    !country ||
    !description ||
    !isValidBudget(budget) ||
    !isOneOf(timeframe, TIMEFRAME_OPTIONS) ||
    !Array.isArray(body.services) ||
    body.services.length === 0 ||
    body.services.length > SERVICE_OPTIONS.length ||
    !body.services.every(
      (service): service is string =>
        typeof service === "string" && SERVICE_OPTIONS.includes(service),
    ) ||
    new Set(body.services).size !== body.services.length
  ) {
    return null;
  }

  return {
    name,
    email,
    phone,
    company,
    country,
    services: body.services,
    description,
    budget,
    timeframe,
  };
}

function getFormReferer(req: Request): string {
  const requestUrl = new URL(req.url);
  const referer = req.headers.get("referer");

  if (referer) {
    try {
      const refererUrl = new URL(referer);
      if (refererUrl.origin === requestUrl.origin) return referer;
    } catch {
      return `${requestUrl.origin}/`;
    }
  }

  return `${requestUrl.origin}/`;
}

async function submitToFormspree(
  submission: ContactSubmission,
  submissionId: string,
  referer: string,
): Promise<boolean> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Referer: referer,
    },
    body: JSON.stringify({
      _subject: `New project inquiry from ${submission.name}`,
      submission_id: submissionId,
      ...submission,
      services: submission.services.join(", "),
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    console.error(
      `Formspree submission failed for submission ${submissionId} (status ${response.status}).`,
    );
    return false;
  }

  return true;
}

export async function POST(req: Request) {
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return NextResponse.json(
      { error: "Please submit the form as JSON." },
      { status: 415 },
    );
  }

  const contentLength = Number(req.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Submission is too large." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    const rawBody = await req.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Submission is too large." },
        { status: 413 },
      );
    }
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Please submit valid JSON." },
      { status: 400 },
    );
  }

  if (
    isRecord(body) &&
    typeof body.honeypot === "string" &&
    body.honeypot.trim()
  ) {
    return NextResponse.json({
      success: true,
      message: "Inquiry processed.",
    });
  }

  const submission = parseSubmission(body);
  if (!submission) {
    return NextResponse.json(
      { error: "Please check the required fields and try again." },
      { status: 400 },
    );
  }

  const submissionId = randomUUID();
  let formspreeSubmitted: boolean;
  try {
    formspreeSubmitted = await submitToFormspree(
      submission,
      submissionId,
      getFormReferer(req),
    );
  } catch (error) {
    console.error(
      `Contact submission failed for submission ${submissionId}:`,
      error,
    );
    return NextResponse.json(
      { error: "We could not send your brief. Please try again later." },
      { status: 502 },
    );
  }

  if (!formspreeSubmitted) {
    return NextResponse.json(
      { error: "We could not send your brief. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Thank you. Your brief has been sent.",
  });
}
