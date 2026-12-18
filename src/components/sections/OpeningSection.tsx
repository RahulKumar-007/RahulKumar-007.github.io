"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { usePortfolio } from "@/components/PortfolioContext";
import { MarginNote } from "@/components/MarginNote";

gsap.registerPlugin(ScrollTrigger);

type ExtendedProfile = typeof PROFILE & {
  statusLine?: string;
  proofHighlights?: { value: string; label: string; href?: string }[];
  engagementLine?: string;
};

export function OpeningSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const line3Ref = useRef<HTMLSpanElement | null>(null);
  const { reducedMotion, specimenMode, toggleSpecimenMode } = usePortfolio();

  const extProfile = PROFILE as ExtendedProfile;
  const projectCount = String(PROJECTS.length).padStart(2, "0");

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle y-only mount entrance on separate wrapper nodes so there is no
      // post-hydration opacity flash and clearProps never touches ScrollTrigger.
      gsap.from(".hero-entrance", {
        y: 14,
        duration: 0.55,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Single ScrollTrigger timeline keeping all 3 parallax lines in lockstep
      if (line1Ref.current && line2Ref.current && line3Ref.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        tl.to(line1Ref.current, { xPercent: -2.5, ease: "none" }, 0)
          .to(line2Ref.current, { xPercent: 3.5, ease: "none" }, 0)
          .to(line3Ref.current, { xPercent: -1.5, ease: "none" }, 0);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="opening"
      ref={sectionRef}
      aria-labelledby="opening-headline"
      className="scroll-mt-14 relative min-h-[calc(100svh-3.5rem)] flex flex-col justify-between border-b border-[var(--rule-strong)] overflow-x-clip"
    >
      {/* Top Editorial Folio Metadata Strip — Elevated Identity & Status */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-5">
        <div className="hero-entrance flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[var(--rule-hairline)] pb-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-grotesk font-bold text-sm sm:text-base tracking-tight text-[var(--ink-primary)]">
              {PROFILE.engineerName}
            </span>
            <span
              className="hidden sm:inline text-[var(--ink-muted)]"
              aria-hidden="true"
            >
              /
            </span>
            <p className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
              {PROFILE.metadataLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {extProfile.statusLine && (
              <span className="inline-flex items-start sm:items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-primary)]">
                <span
                  className="w-1.5 h-1.5 mt-[5px] sm:mt-0 rounded-full bg-[var(--accent-lime)] border border-[#171717] shrink-0"
                  aria-hidden="true"
                />
                <span>{extProfile.statusLine}</span>
              </span>
            )}
            <button
              type="button"
              onClick={toggleSpecimenMode}
              data-cursor={specimenMode ? "PAPER" : "SPECIMEN"}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              <span
                className="w-1.5 h-1.5 bg-[var(--accent-lime)] border border-[#171717]"
                aria-hidden="true"
              />
              <span>{specimenMode ? "PAPER" : "SPECIMEN"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Centerpiece Kinetic Typography */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-6">
        <div className="relative">
          {/* Decorative Editorial Margin Annotation Stamp */}
          <div className="hidden lg:flex items-center gap-2 absolute right-0 top-3 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[var(--ink-secondary)]">
            <span className="w-8 h-[1px] bg-[var(--ink-primary)]" />
            <span>SEC. 01 // OPENING</span>
          </div>

          <h1
            id="opening-headline"
            className="font-display uppercase leading-[0.86] tracking-[-0.04em]"
          >
            <span className="hero-entrance block">
              <span
                ref={line1Ref}
                className="block text-[clamp(3.35rem,11.2vw,9.25rem)]"
              >
                {PROFILE.hero.headlineLines[0]}
              </span>
            </span>

            <span className="hero-entrance block">
              <span
                ref={line2Ref}
                className="block text-[clamp(3.35rem,11.2vw,9.25rem)] pl-[6vw] sm:pl-[11vw] relative"
              >
                <span className="relative inline-block isolate">
                  <span
                    aria-hidden="true"
                    className={`absolute -inset-x-2 z-0 bg-[var(--accent-lime)] ${
                      specimenMode
                        ? "-bottom-[0.04em] h-[0.12em]"
                        : "bottom-[0.06em] h-[0.24em]"
                    }`}
                  />
                  <span className="relative z-10">
                    {PROFILE.hero.headlineLines[1]}
                  </span>
                </span>
                <span className="hidden md:inline-block ml-5 align-middle font-serif-editorial italic font-normal text-[clamp(1.25rem,2.2vw,2rem)] tracking-normal lowercase text-[var(--ink-secondary)]">
                  (in perpetual beta)
                </span>
              </span>
            </span>

            <span className="hero-entrance block">
              <span
                ref={line3Ref}
                className="flex items-baseline justify-between gap-4 text-[clamp(3.35rem,11.2vw,9.25rem)]"
              >
                <span>{PROFILE.hero.headlineLines[2]}</span>
                <span className="hidden sm:inline-block font-mono-tech text-xs tracking-[0.2em] text-[var(--accent-red-text,var(--accent-red))] font-normal shrink-0">
                  [001/007]
                </span>
              </span>
            </span>
          </h1>
        </div>

        {/* Subhead + Asymmetric Introduction Grid */}
        <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[var(--rule-hairline)] grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          <div className="hero-entrance lg:col-span-5 space-y-2.5">
            <p className="font-grotesk font-bold text-lg sm:text-xl tracking-tight">
              {PROFILE.hero.subhead}
            </p>
            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[var(--ink-secondary)] leading-snug">
              &ldquo;{PROFILE.centralPhilosophy}&rdquo;
            </p>
          </div>

          <div className="hero-entrance lg:col-span-5 lg:col-start-7 space-y-3">
            <p className="font-sans text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]/90 max-w-xl">
              {PROFILE.hero.intro}{" "}
              <MarginNote
                code="N.01"
                align="left"
                note="The title 'THE UNFINISHED' reflects how real systems work: shipped, observed in production, broken by new edge cases, and iterated."
              >
                Always shipping, always inspecting.
              </MarginNote>
            </p>

            {/* Compact Trust / Context Strip */}
            <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
              BUILT AT{" "}
              <span className="text-[var(--ink-primary)] font-semibold">
                NAGARRO
              </span>{" "}
              ·{" "}
              <span className="text-[var(--ink-primary)] font-semibold">
                MAKEMYTRIP
              </span>{" "}
              ·{" "}
              <span className="text-[var(--ink-primary)] font-semibold">
                PLAKSHA
              </span>
            </p>
          </div>
        </div>

        {/* Optional Compact Proof Highlights Row */}
        {Array.isArray(extProfile.proofHighlights) &&
          extProfile.proofHighlights.length > 0 && (
            <div className="hero-entrance mt-4 sm:mt-5 pt-4 border-t border-[var(--rule-hairline)] grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {extProfile.proofHighlights.map((item) => {
                const body = (
                  <div className="flex flex-col gap-0.5 px-3 py-2 border border-[var(--rule-hairline)] bg-[var(--bg-paper-alt)]/45 hover:border-[var(--ink-primary)] transition-colors h-full">
                    <span className="font-display text-lg sm:text-xl tracking-tight text-[var(--ink-primary)]">
                      {item.value}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                      {item.label}
                    </span>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block"
                  >
                    {body}
                  </a>
                ) : (
                  <div key={item.label}>{body}</div>
                );
              })}
            </div>
          )}
      </div>

      {/* Bottom Scroll Indicator & Quick Recruiter Actions */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-4 sm:pb-5">
        <div className="hero-entrance flex flex-wrap items-center justify-between gap-4 pt-3.5 border-t border-[var(--rule-hairline)]">
          <a
            href="#manifesto"
            className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-primary)] group"
            data-cursor="SCROLL"
          >
            <span className="w-6 h-6 border border-[var(--ink-primary)] flex items-center justify-center group-hover:bg-[var(--accent-lime)] group-hover:text-[#171717] transition-colors">
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span>{PROFILE.hero.scrollPrompt}</span>
          </a>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono-tech text-[11px] tracking-[0.14em] uppercase">
            <a
              href="#work"
              className="editorial-link text-[var(--ink-primary)]"
              data-cursor="WORKS ↓"
            >
              <span>SELECTED WORKS ({projectCount})</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              data-cursor="RESUME ↗"
              data-cursor-tone="accent"
            >
              <span>RESUME PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
