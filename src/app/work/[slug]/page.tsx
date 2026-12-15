import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getAllProjects } from "@/lib/cms/sanityClient";
import { siteSettings } from "@/lib/cms/data";
import WorkDetail from "@/components/work/WorkDetail";

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.title} â€” Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${siteSettings.agencyName}`,
      description: project.summary,
      images: [{ url: project.heroImage }],
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyProps) {
  return <CaseStudyContent params={params} />;
}

async function CaseStudyContent({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  return <WorkDetail project={project} nextProject={nextProject} />;
}
