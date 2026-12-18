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

type ExtendedProject = ProjectCaseStudy & {
  altText?: string;
  proofMetric?: string;
  cardSummary?: string;
  links?: { label: string; url: string }[];
  lastUpdated?: string;
};

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "supply-view": { width: 1248, height: 832 },
  "snowflake-finops": { width: 864, height: 1152 },
  "os-agent": { width: 1024, height: 1024 },
  "semantic-ad-generation": { width: 1248, height: 832 },
  unpackr: { width: 1248, height: 832 },
  myvcs: { width: 1024, height: 1024 },
};

function getDimensions(project: ProjectCaseStudy) {
  if (IMAGE_DIMENSIONS[project.slug]) return IMAGE_DIMENSIONS[project.slug];
  if (project.aspectRatio === "portrait") return { width: 864, height: 1152 };
  if (project.aspectRatio === "square") return { width: 1024, height: 1024 };
  return { width: 1248, height: 832 };
}

function getSourceLink(project: ExtendedProject): string | null {
  if (project.externalUrl) return project.externalUrl;
  if (Array.isArray(project.links) && project.links.length > 0) {
    return project.links[0].url;
  }
  return null;
}

function FeaturedSpread({
  project,
  index,
}: {
  project: ProjectCaseStudy;
  index: number;
}) {
  const { navigateWithEditorialTransition } = usePortfolio();
  const isReversed = index % 2 === 1;
  const ext = project as ExtendedProject;
  const dims = getDimensions(project);
  const altText = ext.altText ?? `${project.title} — ${project.coverCaption}`;
  const cardCopy = ext.cardSummary ?? project.shortDescription;
  const sourceUrl = getSourceLink(ext);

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
      ? "bg-[var(--accent-lime)] text-[#171717] border-[#171717]"
      : project.accentTone === "red"
      ? "bg-[var(--accent-red)] text-[#F4F1E9] border-[#171717]"
      : "bg-[var(--ink-primary)] text-[var(--bg-paper)] border-[var(--ink-primary)]";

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
            className={`block group border border-[var(--ink-primary)] bg-[var(--bg-paper-alt)] overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-0.5 ${
              project.aspectRatio === "portrait" ? "max-w-[480px] mx-auto" : ""
            }`}
          >
            <div
              className={`relative overflow-hidden ${
                project.aspectRatio === "portrait"
                  ? "aspect-[3/4] bg-[#171717]"
                  : project.aspectRatio === "square"
                  ? "aspect-square bg-[#F4F1E9]"
                  : "aspect-[3/2] bg-[#F4F1E9]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.coverImage}
                alt={altText}
                width={dims.width}
                height={dims.height}
                loading="lazy"
                className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03] will-change-transform"
              />
              <div className="absolute top-3 right-3 bg-[#171717] text-[#F4F1E9] px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.15em] uppercase flex items-center gap-1 opacity-90 group-hover:bg-[var(--accent-lime)] group-hover:text-[#171717] transition-colors">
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

        {/* Typography & Tightened Engineering Summary Column */}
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
                className="font-display text-5xl sm:text-6xl text-[var(--ink-muted)]/55 leading-none select-none"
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

            {ext.proofMetric && (
              <div className="mb-4">
                <span className="inline-flex items-center font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[var(--ink-primary)] bg-[var(--bg-paper-alt)]">
                  {ext.proofMetric}
                </span>
              </div>
            )}

            <p className="font-sans text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]/90">
              {cardCopy}
            </p>
          </div>

          {/* Ownership / Scope accuracy callout */}
          <div className="border-l-2 border-[var(--ink-primary)] pl-3.5 py-0.5 text-xs font-sans text-[var(--ink-secondary)]">
            {project.ownershipNote}
          </div>

          {/* Stack + Actions + Margin Note */}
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
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/work/${project.slug}`}
                  onClick={handleOpen}
                  data-cursor="OPEN CASE ↗"
                  data-cursor-tone="accent"
                  className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase px-4 py-2.5 bg-[var(--ink-primary)] text-[var(--bg-paper)] hover:bg-[var(--accent-lime)] hover:text-[#171717] border border-[var(--ink-primary)] hover:border-[#171717] transition-colors"
                >
                  <span>READ CASE STUDY</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                {sourceUrl && (
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="GITHUB ↗"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs tracking-[0.14em] uppercase px-3 py-2.5 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] transition-colors"
                  >
                    <span>GITHUB</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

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

    const section = sectionRef.current;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-spread").forEach((el) => {
        // Guard against briefly blinking already-visible spreads on /#work direct load
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;

        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, section);

    // Refresh ScrollTrigger once lazy/initial images finish settling height
    const imgs = Array.from(section.querySelectorAll("img"));
    const onLoad = () => ScrollTrigger.refresh();
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", onLoad, { once: true });
      }
    });
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshTimer);
      imgs.forEach((img) => img.removeEventListener("load", onLoad));
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="scroll-mt-14 border-b border-[var(--rule-strong)] py-16 sm:py-24 lg:py-28"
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

        {/* Alternating Editorial Case Study Spreads */}
        <div>
          {FEATURED_PROJECTS.map((project, index) => (
            <FeaturedSpread
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Independent Systems & Open Source Index */}
        <div className="mt-14 pt-10 border-t border-[var(--rule-strong)]">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--accent-red-text,var(--accent-red))] block mb-1">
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
            {ARCHIVE_PROJECTS.map((item) => {
              const ext = item as ExtendedProject;
              const dims = getDimensions(item);
              const altText =
                ext.altText ?? `${item.title} — ${item.coverCaption}`;
              const sourceUrl = getSourceLink(ext);

              const handleArchiveOpen = (
                e: React.MouseEvent<HTMLAnchorElement>
              ) => {
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                ) {
                  return;
                }
                e.preventDefault();
                navigateWithEditorialTransition(
                  `/work/${item.slug}`,
                  `CASE ${item.number} // ${item.title}`
                );
              };

              return (
                <div
                  key={item.slug}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 py-5 px-2 hover:bg-[var(--bg-paper-alt)]/80 transition-colors items-center"
                >
                  <Link
                    href={`/work/${item.slug}`}
                    onClick={handleArchiveOpen}
                    data-cursor="OPEN ARCHIVE ↗"
                    className="md:col-span-4 flex items-center gap-4"
                  >
                    <span className="font-mono-tech text-xs text-[var(--ink-secondary)] shrink-0">
                      {item.number}
                    </span>
                    <div className="w-16 h-12 shrink-0 border border-[var(--ink-primary)] overflow-hidden bg-[#171717]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.coverImage}
                        alt={altText}
                        width={dims.width}
                        height={dims.height}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 will-change-transform"
                      />
                    </div>
                    <span className="font-grotesk font-bold text-lg sm:text-xl tracking-tight group-hover:translate-x-1 transition-transform">
                      {item.title}
                    </span>
                  </Link>

                  <Link
                    href={`/work/${item.slug}`}
                    onClick={handleArchiveOpen}
                    className="md:col-span-4 font-sans text-xs sm:text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span>{item.subtitle}</span>
                    {ext.proofMetric && (
                      <span className="block font-mono-tech text-[10px] tracking-[0.1em] uppercase text-[var(--accent-red-text,var(--accent-red))] mt-1">
                        {ext.proofMetric}
                      </span>
                    )}
                  </Link>

                  <span className="md:col-span-2 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                    {item.technologies.slice(0, 2).join(" / ")}
                  </span>

                  <div className="md:col-span-2 flex flex-wrap md:justify-end items-center gap-2">
                    {sourceUrl && (
                      <a
                        href={sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="GITHUB ↗"
                        className="inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] transition-colors"
                      >
                        <span>SRC</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    <Link
                      href={`/work/${item.slug}`}
                      onClick={handleArchiveOpen}
                      data-cursor="OPEN CASE ↗"
                      className="inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 bg-transparent group-hover:bg-[var(--accent-lime)] group-hover:text-[#171717] transition-colors"
                    >
                      <span>VIEW</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
