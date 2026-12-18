"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_SECTION } from "@/data/journey";
import { usePortfolio } from "@/components/PortfolioContext";

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const { reducedMotion } = usePortfolio();
  const sectionRef = useRef<HTMLElement | null>(null);
  const isDev = process.env.NODE_ENV !== "production";

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".journey-reveal").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return;
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="scroll-mt-14 border-b border-[var(--rule-strong)] py-16 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="journey-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[var(--rule-strong)]">
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              {`SEC. ${JOURNEY_SECTION.folio} // THE JOURNEY`}
            </span>
          </div>
          <div className="lg:col-span-9 space-y-4">
            <h2
              id="journey-heading"
              className="font-display text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[0.95] tracking-tight uppercase"
            >
              {JOURNEY_SECTION.heading}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] max-w-2xl">
              {JOURNEY_SECTION.subtitle}
            </p>
          </div>
        </div>

        {/* Unconventional Editorial Iteration Timeline */}
        <div className="divide-y divide-[var(--rule-hairline)]">
          {JOURNEY_SECTION.milestones.map((item) => (
            <article
              key={item.id}
              className={`journey-reveal py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start ${
                isDev && item.isPlaceholder
                  ? "bg-[var(--bg-paper-alt)]/35 px-3 sm:px-5 -mx-3 sm:-mx-5"
                  : ""
              }`}
            >
              {/* Left Index & Period */}
              <div className="lg:col-span-3 flex flex-row lg:flex-col justify-between lg:justify-start gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl sm:text-3xl tracking-tight text-[var(--ink-muted)]">
                    {item.index}
                  </span>
                  <span
                    className={`font-mono-tech text-[9px] tracking-[0.16em] uppercase px-2 py-0.5 border ${
                      item.kind === "FULL-TIME"
                        ? "bg-[var(--accent-lime)] text-[#171717] border-[#171717]"
                        : item.kind === "INTERNSHIP"
                        ? "bg-[var(--ink-primary)] text-[var(--bg-paper)] border-[var(--ink-primary)]"
                        : "bg-[var(--bg-paper-alt)] text-[var(--ink-primary)] border-[var(--rule-hairline)]"
                    }`}
                  >
                    {item.kind}
                  </span>
                </div>

                <div className="lg:mt-3 font-mono-tech text-xs tracking-[0.08em] text-[var(--ink-secondary)]">
                  <div>{item.period}</div>
                  <div className="text-[10px] opacity-80 mt-0.5">
                    {item.location}
                  </div>
                </div>
              </div>

              {/* Center Organization & Role */}
              <div className="lg:col-span-4 space-y-2">
                <h3 className="font-grotesk font-bold text-2xl sm:text-3xl tracking-tight">
                  {item.organization}
                </h3>
                <p className="font-serif-editorial italic text-xl sm:text-2xl text-[var(--ink-secondary)] leading-snug">
                  {item.role}
                </p>

                {isDev && item.isPlaceholder && (
                  <p className="inline-block font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 border border-[var(--accent-red)] text-[var(--accent-red-text,var(--accent-red))]">
                    EDITABLE PLACEHOLDER — UPDATE IN SRC/DATA/JOURNEY.TS
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border border-[var(--rule-hairline)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Narrative & Highlights */}
              <div className="lg:col-span-5 space-y-3">
                <p className="font-sans text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]/90">
                  {item.summary}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="font-sans text-xs sm:text-sm leading-snug flex items-start gap-2 text-[var(--ink-secondary)]"
                    >
                      <span className="font-mono-tech text-[10px] text-[var(--accent-red-text,var(--accent-red))] mt-0.5">
                        /
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
