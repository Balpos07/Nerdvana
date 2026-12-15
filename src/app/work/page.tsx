import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects } from "@/lib/cms/sanityClient";

export const metadata: Metadata = {
  title: "Our Work — Portfolio & Case Studies",
  description:
    "Explore case studies from Nerdvana Technologies and Figures by Nerdvana spanning AI, cloud infrastructure, visual identities, and digital flagships.",
};

export default async function WorkPage() {
  const projects = await getAllProjects();
  return (
    <div className="work-index">
      <div className="work-index-inner">
        <header className="work-index-header">
          <div>
            <span>WORK // PRODUCT PORTFOLIO</span>
            <h1>Built for<br />real work.</h1>
          </div>
          <p>
            Platforms designed to simplify operations, unlock growth, protect
            business value, and create better experiences.
          </p>
        </header>

        <div className="work-index-grid">
          {projects.map((project, index) => (
            <Link
              href={`/work/${project.slug}`}
              className={`work-card work-card-${index % 5}`}
              key={project.id}
            >
              <div className="work-card-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <ArrowUpRight size={18} />
              </div>
              <div className="work-card-art" aria-hidden="true">
                <div className="work-card-orbit" />
                <div className="work-card-mark">{project.title.slice(0, 2)}</div>
              </div>
              <div className="work-card-meta">
                <p>{project.industry}</p>
                <h2>{project.title}</h2>
                <span>{project.summary}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
