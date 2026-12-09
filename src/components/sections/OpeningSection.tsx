"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePortfolio } from "@/components/PortfolioContext";
import { MarginNote } from "@/components/MarginNote";

gsap.registerPlugin(ScrollTrigger);

export function OpeningSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const line1Ref = useRef<HTMLDivElement | null>(null);
  const line2Ref = useRef<HTMLDivElement | null>(null);
  const line3Ref = useRef<HTMLDivElement | null>(null);
  const { reducedMotion, specimenMode, toggleSpecimenMode } = usePortfolio();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle entrance stagger without hiding initial content for long
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Subtle kinetic typography response on scroll
      if (line1Ref.current && line2Ref.current && line3Ref.current) {
        gsap.to(line1Ref.current, {
          xPercent: -2.5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(line2Ref.current, {
          xPercent: 3.5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(line3Ref.current, {
          xPercent: -1.5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="opening"
      ref={sectionRef}
      aria-labelledby="opening-headline"
      className="relative min-h-[calc(100svh-3.5rem)] flex flex-col justify-between border-b border-[var(--rule-strong)] overflow-hidden"
    >
      {/* Top Editorial Folio Metadata Strip */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-5 sm:pt-8">
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule-hairline)] pb-3.5">
          <p className="font-mono-tech text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
            {PROFILE.metadataLine}
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
              {PROFILE.engineerName} — {PROFILE.tagline}
            </span>
            <button
              type="button"
              onClick={toggleSpecimenMode}
              data-cursor={specimenMode ? "PAPER" : "SPECIMEN"}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] transition-colors"
            >
              <span
                className="w-1.5 h-1.5 bg-[#D7FF3F] border border-[#171717]"
                aria-hidden="true"
              />
              <span>{specimenMode ? "PAPER" : "SPECIMEN"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Centerpiece Kinetic Typography */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-14">
        <div className="relative">
          {/* Decorative Editorial Margin Annotation Stamp */}
          <div className="hidden lg:flex items-center gap-2 absolute right-0 top-3 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[var(--ink-secondary)]">
            <span className="w-8 h-[1px] bg-[var(--ink-primary)]" />
            <span>SEC. 01 // OPENING</span>
          </div>

          <h1
            id="opening-headline"
            className="font-display uppercase leading-[0.86] tracking-[-0.04em] select-none"
          >
            <span
              ref={line1Ref}
              className="hero-stagger block text-[clamp(3.75rem,13.2vw,11.75rem)]"
            >
              {PROFILE.hero.headlineLines[0]}
            </span>

            <span
              ref={line2Ref}
              className="hero-stagger block text-[clamp(3.75rem,13.2vw,11.75rem)] pl-[6vw] sm:pl-[11vw] relative"
            >
              <span className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="absolute -inset-x-2 bottom-[0.06em] h-[0.24em] bg-[#D7FF3F] -z-10"
                />
                {PROFILE.hero.headlineLines[1]}
              </span>
              <span className="hidden md:inline-block ml-5 align-middle font-serif-editorial italic font-normal text-[clamp(1.25rem,2.4vw,2.2rem)] tracking-normal lowercase text-[var(--ink-secondary)]">
                (in perpetual beta)
              </span>
            </span>

            <span
              ref={line3Ref}
              className="hero-stagger block text-[clamp(3.75rem,13.2vw,11.75rem)] flex items-baseline justify-between gap-4"
            >
              <span>{PROFILE.hero.headlineLines[2]}</span>
              <span className="hidden sm:inline-block font-mono-tech text-xs tracking-[0.2em] text-[#E34234] font-normal">
                [001/007]
              </span>
            </span>
          </h1>
        </div>

        {/* Subhead + Asymmetric Introduction Grid */}
        <div className="mt-8 sm:mt-12 pt-6 border-t border-[var(--rule-hairline)] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="hero-stagger lg:col-span-5 space-y-2">
            <p className="font-grotesk font-bold text-lg sm:text-xl tracking-tight">
              {PROFILE.hero.subhead}
            </p>
            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[var(--ink-secondary)] leading-snug">
              &ldquo;{PROFILE.centralPhilosophy}&rdquo;
            </p>
          </div>

          <div className="hero-stagger lg:col-span-5 lg:col-start-7">
            <p className="font-sans text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]/90 max-w-xl">
              {PROFILE.hero.intro}{" "}
              <MarginNote
                code="N.01"
                note="The title 'THE UNFINISHED' reflects how real systems work: shipped, observed in production, broken by new edge cases, and iterated."
              >
                Always shipping, always inspecting.
              </MarginNote>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Quick Recruiter Actions */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-6 sm:pb-8">
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--rule-hairline)]">
          <a
            href="#manifesto"
            className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-primary)] group"
            data-cursor="SCROLL"
          >
            <span className="w-6 h-6 border border-[var(--ink-primary)] flex items-center justify-center group-hover:bg-[#D7FF3F] group-hover:text-[#171717] transition-colors">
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
              <span>SELECTED WORKS (04)</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.contact.resumePath}
              download={PROFILE.contact.resumeFilename}
              className="editorial-link text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              data-cursor="RESUME PDF"
              data-cursor-tone="accent"
            >
              <span>RESUME PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
