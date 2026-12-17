"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  BrainCircuit,
  CodeXml,
  Compass,
  Palette,
  TrendingUp,
} from "lucide-react";
import { siteSettings } from "@/lib/cms/data";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      ref={containerRef}
      className="relative min-h-0 pt-20 pb-8 md:pt-24 md:pb-12 flex flex-col justify-end overflow-hidden bg-[var(--bg)]"
    >
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12">
<div className="grid grid-cols-12 gap-x-6 gap-y-6 pb-8 md:gap-y-8 md:pb-10 border-b border-[var(--line)]">
          <div className="col-span-12 lg:col-span-3 flex flex-col justify-between">
            <div>
              <span className="section-label text-[var(--fg)]">Independent studio / 01</span>
              <p className="mt-4 max-w-[14rem] text-sm leading-6 text-[var(--muted)]">
                {siteSettings.tagline}
              </p>
            </div>
            <div className="hidden lg:block mt-16 text-xs font-mono uppercase tracking-[0.16em] text-[var(--muted)]">
              Lagos
            </div>
          </div>

          <div className="col-span-12 lg:col-span-9">
            <p className="mb-5 text-xs font-mono uppercase tracking-[0.18em] text-[var(--muted)]">
              Strategy / Technology / Creative
            </p>
            <h1 className="max-w-[1100px] text-[clamp(2.5rem,8vw,8.25rem)] leading-[0.9] font-semibold tracking-[-0.065em] text-[var(--fg)]">
              We build what moves business forward.
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-6 pt-5 md:pt-7 items-center">
          <div className="col-span-12 md:col-span-5 lg:col-span-4">
            <p className="max-w-md text-base md:text-lg leading-7 text-[var(--muted)]">
              {siteSettings.coreBrandStatement} 
            </p>
            <div className="mt-5 md:mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/contacts"
                className="inline-flex items-center gap-3 border-b border-[var(--fg)] pb-1.5 text-sm font-bold text-[var(--fg)] hover:text-[var(--accent-hover)] hover:border-[var(--accent-hover)] transition-colors"
                data-cursor-text="START"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              {/* TODO: Re-enable "Selected work" after verified portfolio projects exist.
              <Link
                href="#work"
                className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
              >
                Selected work
              </Link> */}
            </div>
          </div>

          <div
            className="relative col-span-12 h-[330px] overflow-visible sm:col-span-12 md:col-span-7 lg:col-start-5 lg:col-end-13 lg:h-[420px]"
            aria-label="Nerdvana multidisciplinary team orbit"
          >
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(10,10,10,.16) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
                maskImage:
                  "radial-gradient(circle at center, black 20%, transparent 72%)",
              }}
            />

            <motion.div
              className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[300px] md:w-[300px] lg:left-[68%] lg:h-[320px] lg:w-[320px]"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 320 320"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="160" cy="160" r="159" stroke="rgba(10,10,10,.14)" strokeWidth="4" />
                <circle cx="160" cy="160" r="121" stroke="rgba(10,10,10,.12)" strokeWidth="2" strokeDasharray="3 10" />
                <circle cx="160" cy="160" r="92" stroke="rgba(10,10,10,.16)" strokeWidth="3" />
                <path d="M160 1 A159 159 0 0 1 271 47" stroke="#B8FF00" strokeWidth="5" />
                <path d="M271 273 A159 159 0 0 1 160 319" stroke="rgba(10,10,10,.42)" strokeWidth="3" />
                <path d="M160 151V169M151 160H169" stroke="rgba(10,10,10,.28)" />
              </svg>

              {[
                { label: "STRATEGY", icon: Compass, angle: -90, color: "bg-[#B8FF00]" },
                { label: "DESIGN", icon: Palette, angle: -18, color: "bg-white" },
                { label: "CLOUD & AI", icon: BrainCircuit, angle: 54, color: "bg-white" },
                { label: "GROWTH", icon: TrendingUp, angle: 126, color: "bg-[#B8FF00]" },
                { label: "ENGINEERING", icon: CodeXml, angle: 198, color: "bg-black text-white" },
              ].map((avatar) => {
                const angle = (avatar.angle * Math.PI) / 180;
                const position = {
                  left: `${50 + Math.cos(angle) * 49.7}%`,
                  top: `${50 + Math.sin(angle) * 49.7}%`,
                };

                return (
                  <div
                    key={avatar.label}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={position}
                  >
                    <motion.div
                      className="flex flex-col items-center"
                      animate={reduceMotion ? undefined : { rotate: -360 }}
                      transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                    >
                      <div
                        className={`grid h-[72px] w-[72px] place-items-center rounded-full border border-black/20 ${avatar.color} text-sm font-black shadow-[0_12px_30px_rgba(10,10,10,.12)]`}
                      >
                        <avatar.icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <div className="-mt-1 rounded-full border border-black/10 bg-[var(--bg)] px-2 py-1 font-mono text-[6px] font-bold tracking-[0.12em] text-black/55">
                        {avatar.label}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            <motion.div
              className="absolute left-1/2 top-1/2 h-[158px] w-[158px] -translate-x-1/2 -translate-y-1/2 rounded-full lg:left-[68%]"
              animate={reduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            >
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 158 158"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="79" cy="79" r="77" stroke="rgba(10,10,10,.18)" strokeDasharray="3 7" />
                <circle cx="79" cy="79" r="68" stroke="rgba(10,10,10,.10)" />
                <path d="M79 2A77 77 0 0 1 156 79" stroke="#B8FF00" strokeWidth="2" />
              </svg>
              <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B8FF00] shadow-[0_18px_50px_rgba(184,255,0,.28)]" />
              <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black text-center">
                <span className="text-[10px] font-mono font-bold uppercase leading-4 tracking-[0.14em] text-white">
                  Nerdvana
                </span>
              </div>
              <div className="absolute left-1/2 top-[-7px] h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[var(--bg)] bg-black" />
            </motion.div>

            <div className="absolute bottom-[-18px] left-1/2 z-20 flex -translate-x-1/2 whitespace-nowrap items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-black/45 lg:bottom-[-42px] lg:left-[68%]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF00]" />
              Connected disciplines
            </div>
          </div>

{/* TODO: Portfolio thumbnails are commented until verified project assets are available.
<div className="hidden md:grid col-span-7 lg:col-start-6 col-end-13 grid-cols-4 gap-3 lg:gap-4">
            {heroProjects.map((project, idx) => (
              <Link
                key={project.id}
                href={`/work/${project.slug}`}
                className={`group relative aspect-[4/5] overflow-hidden bg-[var(--surface-raised)] ${idx % 2 ? "mt-8" : ""}`}
                data-cursor-text="VIEW"
              >
<Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 25vw, 18vw"
                  className="object-cover grayscale-[15%] transition-transform duration-500 group-hover:scale-[1.03]"
                  priority={idx < 2}
                />
                <div className="absolute inset-x-0 bottom-0 p-3 pt-12 bg-gradient-to-t from-black/75 to-transparent text-white">
                  <p className="text-[9px] font-mono uppercase tracking-[0.12em] text-white/65">
                    {project.division}
                  </p>
                  <h2 className="mt-1 text-xs font-semibold tracking-tight">
                    {project.title}
                  </h2>
                </div>
              </Link>
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
}
