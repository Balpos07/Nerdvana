"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import type { Project } from "@/lib/cms/types";

interface WorkDetailProps {
  project: Project;
  nextProject: Project;
}

export default function WorkDetail({ project, nextProject }: WorkDetailProps) {
  const [demoOpen, setDemoOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = demoOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [demoOpen]);

  async function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("fullName"),
          email: form.get("workEmail"),
          phone: form.get("phone"),
          company: form.get("company"),
          country: "Not specified",
          services: ["Product Demo"],
          description: `Demo request for ${project.title}: ${form.get("message") || ""}`,
          budget: "Not specified",
          timeframe: form.get("timeline"),
          honeypot: "",
        }),
      });
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  }

  return (
    <div className="work-detail">
      <section className="work-detail-hero">
        <div className="work-detail-container work-detail-content">
          <p className="work-detail-kicker">WORK // {project.industry}</p>
          <h1>{project.title}</h1>
          <p className="work-detail-summary">{project.summary}</p>

          <div className="work-detail-actions">
            <button type="button" onClick={() => setDemoOpen(true)}>
              <span>Book a demo</span>
              <ArrowRight size={16} />
            </button>
            <a href="#product-details">See the modules</a>
          </div>
        </div>
      </section>

      <section className="work-detail-talk" id="product-details">
        <div className="work-detail-container work-detail-talk-inner">
          <p className="work-detail-kicker">LET&apos;S TALK</p>
          <h2>See how {project.title} works for your team.</h2>
          <p>
            Discover the product, the workflow, and the next right step for your
            organization.
          </p>
        </div>
      </section>

      <section className="work-detail-info">
        <div className="work-detail-container work-detail-info-inner">
          <div className="work-detail-contact">
            <a href="mailto:hello@nerdvana.global">
              <Mail size={15} />
              <span>
                <small>Email</small>
                hello@nerdvana.global
              </span>
            </a>
            <a href="tel:+23418809214">
              <Phone size={15} />
              <span>
                <small>Phone</small>
                +234 817 605 8087
              </span>
            </a>
            <div>
              <MapPin size={15} />
              <span>
                <small>Office</small>
                Lagos, Nigeria
              </span>
            </div>
            <div className="work-detail-steps">
              <strong>What happens next?</strong>
              <ol>
                <li>We review your message and match you with the right specialist.</li>
                <li>We align on goals, users, and a practical product direction.</li>
                <li>We schedule a tailored product demo or live walkthrough.</li>
              </ol>
            </div>
          </div>

          <div className="work-detail-overview">
            <p className="work-detail-kicker">THE OPPORTUNITY</p>
            <h3>{project.challenge}</h3>
            <p>{project.approach}</p>
            <p>{project.results}</p>

            {project.services.length > 0 && (
              <div className="work-detail-services">
                {project.services.map((service) => (
                  <span key={service}>{service}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Link
        href={`/work/${nextProject.slug}`}
        className="work-detail-next"
        aria-label={`View next project: ${nextProject.title}`}
      >
        <div className="work-detail-container work-detail-next-inner">
          <div className="work-detail-next-copy">
            <p className="work-detail-kicker">NEXT WORK</p>
            <h2>{nextProject.title}</h2>
          </div>
          <span className="work-detail-next-cta">
            <span>View project</span>
            <ArrowRight size={16} />
          </span>
        </div>
      </Link>

      {demoOpen && (
        <div className="work-demo-backdrop" role="presentation">
          <button
            className="work-demo-close"
            type="button"
            onClick={() => setDemoOpen(false)}
            aria-label="Close demo request"
          >
            <X size={20} />
          </button>

          <div className="work-demo-shell" role="dialog" aria-modal="true" aria-label={`Book a demo of ${project.title}`}>
            <aside className="work-demo-aside">
              <p className="work-detail-kicker">PRODUCT DEMO</p>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <div className="work-demo-aside-steps">
                <strong>What happens next?</strong>
                <ol>
                  <li>Tell us a little about your team.</li>
                  <li>We align on your goals and workflow.</li>
                  <li>We arrange a tailored product walkthrough.</li>
                </ol>
              </div>
            </aside>

            <div className="work-demo-form-wrap">
              {submitted ? (
                <div className="work-demo-success">
                  <span>✓</span>
                  <h3>Request received</h3>
                  <p>Thanks. The Nerdvana team will be in touch to arrange your demo.</p>
                  <button type="button" onClick={() => setDemoOpen(false)}>Close</button>
                </div>
              ) : (
                <form onSubmit={submitDemo}>
                  <div className="work-demo-heading">
                    <p>LET&apos;S TALK</p>
                    <h3>About your project</h3>
                  </div>

                  <div className="work-demo-grid">
                    <label>
                      Full name *
                      <input name="fullName" required placeholder="Your name" />
                    </label>
                    <label>
                      Work email *
                      <input name="workEmail" type="email" required placeholder="you@company.com" />
                    </label>
                    <label>
                      Phone number *
                      <input name="phone" required placeholder="+234..." />
                    </label>
                    <label>
                      Company *
                      <input name="company" required placeholder="Company name" />
                    </label>
                    <label>
                      Industry *
                      <select name="industry" defaultValue="" required>
                        <option value="" disabled>Select your industry</option>
                        <option>Technology</option>
                        <option>Retail</option>
                        <option>Financial Services</option>
                        <option>Healthcare</option>
                        <option>Hospitality</option>
                        <option>Public Sector</option>
                        <option>Other</option>
                      </select>
                    </label>
                    <label>
                      I&apos;m interested in *
                      <select name="interest" defaultValue="" required>
                        <option value="" disabled>Choose an option</option>
                        <option>Product demonstration</option>
                        <option>Implementation</option>
                        <option>Pricing</option>
                        <option>Partnership</option>
                      </select>
                    </label>
                    <label className="work-demo-full">
                      How can we help? *
                      <textarea name="message" required placeholder="Tell us about your goals, team, and timeline" />
                    </label>
                  </div>

                  <div className="work-demo-submit">
                    <span>By submitting, you agree to Nerdvana&apos;s privacy policy.</span>
                    <button type="submit" disabled={submitting}>
                      {submitting ? "Sending..." : "Send request"}
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
