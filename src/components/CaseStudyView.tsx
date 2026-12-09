"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectCaseStudy } from "@/data/projects";
import { usePortfolio } from "./PortfolioContext";
import { InteractiveArchitectureDiagram } from "./InteractiveArchitectureDiagram";
import { MarginNote } from "./MarginNote";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  prevProject: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
}: CaseStudyViewProps) {
  const { navigateWithEditorialTransition } = usePortfolio();

  const handleTransitionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateWithEditorialTransition(href, label);
  };

  return (
    <article className="pb-20">
      {/* Top Case Study Folio Bar */}
      <div className="border-b border-[var(--rule-strong)] bg-[var(--bg-paper-alt)]/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            onClick={(e) => handleTransitionLink(e, "/#work", "RETURNING TO INDEX")}
            data-cursor="BACK"
            className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase hover:bg-[#D7FF3F] hover:text-[#171717] px-2 py-1 border border-transparent hover:border-[#171717] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>BACK TO SELECTED WORKS</span>
          </Link>

          <div className="flex items-center gap-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
            <span>CASE DOSSIER // {project.number}</span>
            <span className="hidden sm:inline">{project.period}</span>
          </div>
        </div>
      </div>

      {/* Hero Spread */}
      <header className="border-b border-[var(--rule-strong)] py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 bg-[#D7FF3F] text-[#171717] border border-[#171717]">
              PROJECT {project.number}
            </span>
            <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
              {project.category}
            </span>
            <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#E34234]">
              {project.contextTag}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.9] tracking-[-0.03em] uppercase mb-5">
            {project.title}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-4 border-t border-[var(--rule-hairline)]">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[var(--ink-secondary)] leading-snug">
                {project.subtitle}
              </p>
              <p className="font-sans text-base sm:text-lg leading-relaxed max-w-2xl">
                {project.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 border-l-0 lg:border-l border-[var(--rule-hairline)] lg:pl-8">
              <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
                OWNERSHIP &amp; SCOPE ACCURACY
              </p>
              <p className="font-sans text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.ownershipNote}
              </p>
              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="EXTERNAL ↗"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs tracking-[0.14em] uppercase px-3.5 py-2 border border-[var(--ink-primary)] bg-[#171717] text-[#F4F1E9] hover:bg-[#D7FF3F] hover:text-[#171717] self-start mt-1 transition-colors"
                >
                  <span>INSPECT REPOSITORY PROFILE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Visual Blueprint Figure */}
      <section className="border-b border-[var(--rule-hairline)] py-10 sm:py-14 bg-[var(--bg-paper-alt)]/35">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <figure className="border border-[var(--ink-primary)] bg-[var(--bg-paper)] overflow-hidden">
            <div
              className={`flex items-center justify-center ${
                project.slug === "snowflake-finops" || project.slug === "unpackr"
                  ? "bg-[#171717]"
                  : "bg-[#F4F1E9]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.coverImage}
                alt={`${project.title} editorial artwork`}
                className="w-full max-h-[620px] object-contain mx-auto block"
              />
            </div>
            <figcaption className="px-4 sm:px-6 py-3 border-t border-[var(--ink-primary)] flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[var(--ink-secondary)]">
                {project.coverCaption}
              </span>
              <span className="text-xs">
                <MarginNote
                  code={project.marginAnnotation.code}
                  note={project.marginAnnotation.note}
                  align="left"
                >
                  Author&apos;s margin note
                </MarginNote>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Editorial Quote + Contributions & Stack */}
      <section className="border-b border-[var(--rule-hairline)] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E34234] block">
              THESIS
            </span>
            <blockquote className="font-serif-editorial text-2xl sm:text-3xl leading-[1.2] tracking-tight">
              &ldquo;{project.editorialQuote}&rdquo;
            </blockquote>

            <div className="pt-4 border-t border-[var(--rule-hairline)]">
              <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--ink-secondary)] mb-3">
                TECHNOLOGIES &amp; SURFACE AREA
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-xs uppercase px-2.5 py-1 border border-[var(--ink-primary)] bg-[var(--bg-paper-alt)]/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)] mb-4">
                01 // ROLE &amp; ENGINEERING CONTRIBUTIONS
              </h2>
              <ul className="space-y-3 border-l-2 border-[#D7FF3F] pl-4 sm:pl-6">
                {project.roleAndContributions.map((item) => (
                  <li
                    key={item}
                    className="font-sans text-sm sm:text-base leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)] mb-4">
                02 // TECHNICAL CHALLENGES
              </h2>
              <ul className="space-y-3">
                {project.technicalChallenges.map((item, i) => (
                  <li
                    key={item}
                    className="font-sans text-sm sm:text-base leading-relaxed flex items-start gap-3"
                  >
                    <span className="font-mono-tech text-xs text-[#E34234] mt-1">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Architecture Visualization */}
      <section className="border-b border-[var(--rule-hairline)] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              03 // ARCHITECTURE &amp; COMPONENT BOUNDARIES
            </h2>
            <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ink-secondary)]">
              INTERACTIVE DIAGRAM
            </span>
          </div>

          <InteractiveArchitectureDiagram
            title={project.architecture.title}
            caption={project.architecture.caption}
            nodes={project.architecture.nodes}
            edges={project.architecture.edges}
          />
        </div>
      </section>

      {/* Key Engineering Decisions & Lessons Learned */}
      <section className="border-b border-[var(--rule-strong)] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              04 // KEY ENGINEERING DECISIONS
            </h2>
            <div className="space-y-4">
              {project.keyDecisions.map((dec) => (
                <div
                  key={dec.title}
                  className="border border-[var(--rule-hairline)] bg-[var(--bg-paper-alt)]/35 p-5"
                >
                  <h3 className="font-grotesk font-bold text-lg mb-2">
                    {dec.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {dec.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)] mb-4">
                05 // LESSONS LEARNED
              </h2>
              <ul className="space-y-3">
                {project.lessonsLearned.map((lesson) => (
                  <li
                    key={lesson}
                    className="font-serif-editorial italic text-xl sm:text-2xl leading-snug border-b border-[var(--rule-hairline)] pb-3"
                  >
                    {lesson}
                  </li>
                ))}
              </ul>
            </div>

            {/* Editable Placeholders Block */}
            {project.editablePlaceholders.length > 0 && (
              <div className="border border-dashed border-[var(--ink-primary)] p-5 bg-[var(--bg-paper-alt)]/40 space-y-3">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E34234] block">
                  CONFIGURABLE METADATA (SRC/DATA/PROJECTS.TS)
                </span>
                {project.editablePlaceholders.map((ph) => (
                  <div key={ph.field} className="space-y-0.5">
                    <p className="font-mono-tech text-[10px] uppercase text-[var(--ink-primary)] font-semibold">
                      {ph.field}
                    </p>
                    <p className="font-sans text-xs text-[var(--ink-secondary)]">
                      {ph.placeholder}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Prev / Next Editorial Case Navigation */}
      <nav
        aria-label="Case study pagination"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href={`/work/${prevProject.slug}`}
            onClick={(e) =>
              handleTransitionLink(
                e,
                `/work/${prevProject.slug}`,
                `CASE ${prevProject.number} // ${prevProject.title}`
              )
            }
            data-cursor="PREVIOUS ←"
            className="group border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] p-6 flex flex-col justify-between gap-3 transition-colors"
          >
            <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PREVIOUS CASE // {prevProject.number}</span>
            </span>
            <span className="font-display text-2xl sm:text-3xl tracking-tight group-hover:-translate-x-1 transition-transform">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            onClick={(e) =>
              handleTransitionLink(
                e,
                `/work/${nextProject.slug}`,
                `CASE ${nextProject.number} // ${nextProject.title}`
              )
            }
            data-cursor="NEXT →"
            data-cursor-tone="accent"
            className="group border border-[var(--ink-primary)] bg-[#171717] text-[#F4F1E9] hover:bg-[#D7FF3F] hover:text-[#171717] p-6 flex flex-col justify-between gap-3 text-right transition-colors"
          >
            <span className="inline-flex items-center justify-end gap-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase opacity-75">
              <span>NEXT CASE // {nextProject.number}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl sm:text-3xl tracking-tight group-hover:translate-x-1 transition-transform">
              {nextProject.title}
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
