import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-[calc(100vh-3.5rem)] pt-24 pb-16 px-4 sm:px-8 lg:px-12 bg-[var(--bg-paper)] text-[var(--ink-primary)] flex flex-col justify-between"
    >
      <div className="max-w-5xl mx-auto w-full border-t border-[var(--rule-strong)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
          <span className="text-[var(--accent-red-text)] font-semibold">
            ERR.404 {"//"} FOLIO NOT FOUND
          </span>
          <span>[UNINDEXED ROUTE]</span>
        </div>

        <p
          className="font-display text-[clamp(5rem,18vw,14rem)] leading-[0.84] tracking-[-0.04em] uppercase mb-6"
          aria-hidden="true"
        >
          404
        </p>

        <h1 className="font-grotesk font-bold text-2xl sm:text-4xl tracking-tight max-w-2xl mb-4">
          This folio doesn&apos;t exist in Volume 001.
        </h1>
        <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-xl mb-10">
          The page you requested may have moved, been renamed, or never been
          printed. Jump back to the index or open one of the published case
          studies below.
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase px-4 py-3 bg-[var(--ink-primary)] text-[var(--bg-paper)] border border-[var(--ink-primary)] hover:bg-[#D7FF3F] hover:text-[#171717] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            RETURN TO INDEX
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase px-4 py-3 border border-[var(--ink-primary)] bg-[var(--bg-paper-alt)]/60 hover:bg-[#D7FF3F] hover:text-[#171717] transition-colors"
          >
            VIEW SELECTED WORKS
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="border-t border-[var(--rule-hairline)] pt-6">
          <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--ink-secondary)] mb-4">
            PUBLISHED CASE STUDIES
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FEATURED_PROJECTS.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}/`}
                  className="group flex items-center justify-between gap-4 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] bg-[var(--bg-elevated)] px-4 py-3 transition-colors"
                >
                  <div className="min-w-0">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--ink-secondary)] block">
                      {project.number} {"//"} {project.category}
                    </span>
                    <span className="font-grotesk font-bold text-base tracking-tight block truncate">
                      {project.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
