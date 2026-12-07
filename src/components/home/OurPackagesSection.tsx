"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowUpRight, ChevronDown } from "lucide-react";
import { packages } from "@/lib/cms/data";

export default function OurPackagesSection() {
  const [selectedCategory, setSelectedCategory] = useState("Technology");
  const [expandedPackage, setExpandedPackage] = useState<string | null>(null);

  const categoryTabs = [
    { label: "All-in-One", value: "All-in-One" },
    { label: "Technologies", value: "Technology" },
    { label: "Figures", value: "Branding & Creative" },
  ];

  const categoryTitles: Record<string, string> = {
    "All-in-One": "Nerdvana",
    Technology: "Nerdvana Technologies",
    "Branding & Creative": "Figures by Nerdvana",
  };

  const filteredPackages = packages.filter(
    (pkg) => pkg.category === selectedCategory,
  );

  const selectCategory = (category: string) => {
    setSelectedCategory(category);
    setExpandedPackage(null);
  };

  return (
    <section id="packages" className="py-12 md:py-20 bg-[#0A0A0A] border-b border-[var(--line)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="border-b border-[var(--line)] pb-6 mb-6 md:pb-8 md:mb-8">
          <span className="section-label block mb-3 text-[var(--accent)]">
            04 // PACKAGED OFFERINGS
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[var(--fg)]">
            Find Your Next Move
          </h2>
          <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl mt-3">
            Choose the capabilities your business needs. We&apos;ll help you take it from there.
          </p>
        </div>

        {/* Capability Toggle */}
        <div className="grid grid-cols-3 gap-2 mb-8 p-1.5 rounded-xs bg-[var(--surface)] border border-[var(--line)]">
          {categoryTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => selectCategory(tab.value)}
              className={`px-3 py-3 sm:py-4 rounded-xs text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === tab.value
                  ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
              aria-pressed={selectedCategory === tab.value}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Expandable Package Rows */}
        <h3 className="text-xl sm:text-2xl font-bold text-[var(--fg)] mb-4">
          {categoryTitles[selectedCategory]}
        </h3>
        <div className="space-y-3">
          {filteredPackages.map((pkg) => {
            const isExpanded = expandedPackage === pkg.id;

            return (
              <article
                key={pkg.id}
                className="border border-[var(--line)] bg-[var(--surface)] rounded-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedPackage(isExpanded ? null : pkg.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-6"
                  aria-expanded={isExpanded}
                >
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-[var(--fg)]">
                      {pkg.name}
                    </h4>
                    <p className="text-sm text-[var(--muted)] mt-1">
                      {pkg.shortDescription}
                    </p>
                    {!isExpanded && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--accent)] mt-3">
                        Explore package <ArrowUpRight className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[var(--fg)] transition-transform ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[var(--line)]">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-5">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
                          Starting from
                        </span>
                        <div className="text-2xl sm:text-3xl font-mono font-black text-[var(--fg)] mt-1">
                          {pkg.startingPrice}
                        </div>
                        <div className="mt-2 text-xs font-mono text-[var(--muted)]">
                          <span className="text-[var(--fg)]">Setup:</span> {pkg.setupFee} · {pkg.minimumTerm}
                        </div>
                        <p className="text-xs text-[var(--muted)] mt-4">
                          <strong className="text-[var(--fg)]">Ideal for:</strong> {pkg.idealFor}
                        </p>
                      </div>

                      <div>
                        <span className="section-label block mb-3 text-[var(--accent)]">
                          What&apos;s included
                        </span>
                        <ul className="space-y-2">
                          {pkg.whatsIncluded.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-[var(--fg)]">
                              <Check className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {pkg.optionalAddons.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-[var(--line)]">
                        <span className="text-[10px] font-mono uppercase text-[var(--muted)]">
                          Optional add-ons
                        </span>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {pkg.optionalAddons.map((addon) => (
                            <span
                              key={addon}
                              className="text-[10px] px-2 py-1 border border-[var(--line)] rounded-xs text-[var(--muted)]"
                            >
                              + {addon}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <Link
                      href={`/contacts?package=${encodeURIComponent(pkg.name)}`}
                      className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-bold uppercase tracking-wider"
                    >
                      <span>{pkg.ctaText || `Select ${pkg.name}`}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Custom Solution Callout */}
        <div className="mt-16 p-8 border border-[var(--line)] bg-[var(--surface)] rounded-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-bold uppercase tracking-tight text-[var(--fg)]">
              Need something more specific?
            </h4>
            <p className="text-xs md:text-sm text-[var(--muted)] mt-1">
              If your needs fall outside these packages or you have a different budget in mind, tell us your goals, current challenges, required capabilities, timeline and indicative budget. We&apos;ll recommend a scoped engagement tailored to you.
            </p>
            <p className="text-xs md:text-sm text-[var(--muted)] mt-3">
              Or email us at{" "}
              <a
                href="mailto:partner@nerdavana"
                className="font-bold text-[var(--accent)] hover:underline"
              >
                partner@nerdavana
              </a>
              .
            </p>
          </div>
          <Link
            href="/contacts"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--fg)] text-xs font-mono font-bold uppercase tracking-wider text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0A0A0A] transition-all shrink-0"
          >
            <span>Request Custom Solution</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="mt-8 border-l-2 border-[var(--accent)] bg-[var(--surface)] px-5 py-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
            Recommended brand promise
          </span>
          <p className="text-sm md:text-base text-[var(--fg)] mt-1">
            One partner. Three capabilities. Everything your business needs to
            build, launch and scale.
          </p>
        </div>
      </div>
    </section>
  );
}
