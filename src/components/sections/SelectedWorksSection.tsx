"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  ProjectCaseStudy,
  SELECTED_WORKS_META,
} from "@/data/projects";
import { usePortfolio } from "@/components/PortfolioContext";
import { MarginNote } from "@/components/MarginNote";

gsap.registerPlugin(ScrollTrigger);

function FeaturedSpread({
  project,
  index,
}: {
  project: ProjectCaseStudy;
  index: number;
}) {
  const { navigateWithEditorialTransition } = usePortfolio();
  const isReversed = index % 2 === 1;

  const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateWithEditorialTransition(
      `/work/${project.slug}`,
      `CASE ${project.number} // ${project.title}`
    );
  };

  const accentBadgeClass =
    project.accentTone === "lime"
      ? "bg-[#D7FF3F] text-[#171717] border-[#171717]"
      : project.accentTone === "red"
      ? "bg-[#E34234] text-[#F4F1E9] border-[#171717]"
      : "bg-[#171717] text-[#F4F1E9] border-[#171717]";

  return (
    <article
      className="work-spread py-12 sm:py-16 lg:py-20 border-b border-[var(--rule-hairline)] last:border-b-0"
      aria-labelledby={`project-title-${project.slug}`}
    >
      {/* Project Spread Top Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`font-mono-tech text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 border ${accentBadgeClass}`}
          >
            PROJECT {project.number}
          </span>
          <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
            {project.category}
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
          {project.contextTag}
        </span>
      </div>

      {/* Alternating Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Visual Asset Column */}
        <div
          className={`${
            project.aspectRatio === "portrait"
              ? "lg:col-span-6"
              : project.aspectRatio === "square"
              ? "lg:col-span-6"
              : "lg:col-span-7"
          } ${isReversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <Link
            href={`/work/${project.slug}`}
            onClick={handleOpen}
            data-cursor="OPEN CASE ↗"
            data-cursor-tone="accent"
            className="block group border border-[var(--ink-primary)] bg-[var(--bg-paper-alt)] overflow-hidden"
          >
            <div
              className={`relative overflow-hidden ${
                project.aspectRatio === "portrait"
                  ? "aspect-[3/4] max-h-[640px] mx-auto bg-[#171717]"
                  : project.aspectRatio === "square"
                  ? "aspect-square bg-[#F4F1E9]"
                  : "aspect-[3/2] bg-[#F4F1E9]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.coverImage}
                alt={`${project.title} editorial artwork`}
                loading="lazy"
                className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute top-3 right-3 bg-[#171717] text-[#F4F1E9] px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.15em] uppercase flex items-center gap-1 opacity-90 group-hover:bg-[#D7FF3F] group-hover:text-[#171717] transition-colors">
                <span>CASE STUDY</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </div>
            </div>
            <div className="px-4 py-2.5 border-t border-[var(--ink-primary)] flex items-center justify-between gap-4 bg-[var(--bg-paper)]">
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-secondary)] truncate">
                {project.coverCaption}
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase shrink-0">
                {project.period}
              </span>
            </div>
          </Link>
        </div>

        {/* Typography & Engineering Narrative Column */}
        <div
          className={`${
            project.aspectRatio === "portrait"
              ? "lg:col-span-6"
              : project.aspectRatio === "square"
              ? "lg:col-span-6"
              : "lg:col-span-5"
          } ${
            isReversed ? "lg:order-1" : "lg:order-2"
          } flex flex-col justify-between space-y-6`}
        >
          <div>
            <div className="flex items-baseline gap-4 mb-3">
              <span
                aria-hidden="true"
                className="font-display text-5xl sm:text-6xl text-[var(--ink-muted)]/45 leading-none select-none"
              >
                {project.number}
              </span>
              <h3
                id={`project-title-${project.slug}`}
                className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[0.95] uppercase"
              >
                <Link
                  href={`/work/${project.slug}`}
                  onClick={handleOpen}
                  data-cursor="READ DOSSIER"
                  className="hover:underline decoration-2 underline-offset-4"
                >
                  {project.title}
                </Link>
              </h3>
            </div>

            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[var(--ink-secondary)] mb-4">
              {project.subtitle}
            </p>

            <p className="font-sans text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]/90">
              {project.shortDescription}
            </p>
          </div>

          {/* Ownership / Scope accuracy callout (vital for internship / team work) */}
          <div className="border-l-2 border-[var(--ink-primary)] pl-3.5 py-0.5 text-xs font-sans text-[var(--ink-secondary)]">
            {project.ownershipNote}
          </div>

          {/* Highlighted Contributions */}
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)] mb-2.5">
              KEY CONTRIBUTIONS
            </p>
            <ul className="space-y-1.5">
              {project.roleAndContributions.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="font-sans text-xs sm:text-sm leading-snug flex items-start gap-2"
                >
                  <span className="font-mono-tech text-[10px] text-[#E34234] mt-1">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack + Margin Note */}
          <div className="space-y-4 pt-2 border-t border-[var(--rule-hairline)]">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech text-[10px] tracking-[0.08em] uppercase px-2 py-1 border border-[var(--rule-hairline)] bg-[var(--bg-paper-alt)]/50"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Link
                href={`/work/${project.slug}`}
                onClick={handleOpen}
                data-cursor="OPEN CASE ↗"
                data-cursor-tone="accent"
                className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase px-4 py-2.5 bg-[#171717] text-[#F4F1E9] hover:bg-[#D7FF3F] hover:text-[#171717] border border-[#171717] transition-colors"
              >
                <span>READ CASE STUDY</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <span className="text-xs font-sans">
                <MarginNote
                  code={project.marginAnnotation.code}
                  note={project.marginAnnotation.note}
                  align={isReversed ? "right" : "left"}
                >
                  Field note
                </MarginNote>
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function SelectedWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, navigateWithEditorialTransition } = usePortfolio();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-spread").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="border-b border-[var(--rule-strong)] py-16 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[var(--rule-strong)]">
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              {`SEC. ${SELECTED_WORKS_META.folio} // SELECTED WORKS`}
            </span>
          </div>
          <div className="lg:col-span-9 space-y-4">
            <h2
              id="work-heading"
              className="font-display text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[0.95] tracking-tight uppercase"
            >
              {SELECTED_WORKS_META.heading}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] max-w-2xl">
              {SELECTED_WORKS_META.intro}
            </p>
          </div>
        </div>

        {/* 4 Alternating Editorial Case Study Spreads */}
        <div>
          {FEATURED_PROJECTS.map((project, index) => (
            <FeaturedSpread
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Independent Systems & Open Source Index (005 - 006 from Resume) */}
        <div className="mt-14 pt-10 border-t border-[var(--rule-strong)]">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E34234] block mb-1">
                APPENDIX // INDEPENDENT SYSTEMS BUILDS
              </span>
              <h3 className="font-grotesk font-bold text-xl sm:text-2xl tracking-tight">
                OPEN-SOURCE &amp; LOW-LEVEL SYSTEMS ARCHIVE
              </h3>
            </div>
            <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--ink-secondary)]">
              RUST · C++17
            </span>
          </div>

          <div className="divide-y divide-[var(--rule-hairline)] border-y border-[var(--rule-hairline)]">
            {ARCHIVE_PROJECTS.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                    return;
                  }
                  e.preventDefault();
                  navigateWithEditorialTransition(
                    `/work/${item.slug}`,
                    `CASE ${item.number} // ${item.title}`
                  );
                }}
                data-cursor="OPEN ARCHIVE ↗"
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-5 px-2 hover:bg-[var(--bg-paper-alt)]/80 transition-colors items-center"
              >
                <div className="md:col-span-4 flex items-center gap-4">
                  <span className="font-mono-tech text-xs text-[var(--ink-secondary)] shrink-0">
                    {item.number}
                  </span>
                  <div className="w-16 h-12 shrink-0 border border-[var(--ink-primary)] overflow-hidden bg-[#171717]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.coverImage}
                      alt={`${item.title} plate thumbnail`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="font-grotesk font-bold text-lg sm:text-xl tracking-tight group-hover:translate-x-1 transition-transform">
                    {item.title}
                  </span>
                </div>
                <span className="md:col-span-5 font-sans text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {item.subtitle}
                </span>
                <span className="md:col-span-2 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                  {item.technologies.slice(0, 2).join(" / ")}
                </span>
                <span className="md:col-span-1 flex md:justify-end">
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.14em] uppercase group-hover:bg-[#D7FF3F] group-hover:text-[#171717] px-1.5 py-0.5">
                    <span>VIEW</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
