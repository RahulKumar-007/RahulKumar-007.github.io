"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/profile";
import { MarginNote } from "@/components/MarginNote";
import { usePortfolio } from "@/components/PortfolioContext";

gsap.registerPlugin(ScrollTrigger);

export function ManifestoSection() {
  const { manifesto } = PROFILE;
  const { reducedMotion } = usePortfolio();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".manifesto-reveal").forEach((el) => {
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
      id="manifesto"
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="scroll-mt-14 border-b border-[var(--rule-strong)] py-16 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Folio Header */}
        <div className="manifesto-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[var(--rule-hairline)]">
          <div className="lg:col-span-3 flex items-center justify-between lg:block">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              SEC. 02 // THE MANIFESTO
            </span>
            <span className="lg:hidden font-mono-tech text-[11px] text-[var(--accent-red-text,var(--accent-red))]">
              SPREAD 01
            </span>
          </div>

          <div className="lg:col-span-9">
            <h2
              id="manifesto-heading"
              className="font-display text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[0.95] tracking-tight uppercase"
            >
              {manifesto.heading}
            </h2>
          </div>
        </div>

        {/* Magazine Spread Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 sm:pt-14">
          {/* Left Pull-Quote / Editorial Anchor — distinct from Hero centralPhilosophy */}
          <div className="manifesto-reveal lg:col-span-4 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-[var(--rule-hairline)] pb-8 lg:pb-0 lg:pr-10">
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--accent-red-text,var(--accent-red))] mb-3">
                OPERATING PRINCIPLE
              </p>
              <blockquote className="font-serif-editorial text-3xl sm:text-4xl leading-[1.12] tracking-tight">
                &ldquo;Ship the pipeline. Read the query plan. Question the abstraction before the dashboard trusts it.&rdquo;
              </blockquote>
            </div>

            <div className="bg-[var(--bg-paper-alt)] border border-[var(--rule-hairline)] p-4">
              <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)] mb-1">
                CURRENT FOCUS
              </p>
              <p className="font-sans text-xs sm:text-sm leading-relaxed">
                Associate Engineer at Nagarro Software working across data pipelines, semantic layers, AI analysts, and Snowflake FinOps — alongside open-source systems tooling in Rust &amp; C++.
              </p>
            </div>
          </div>

          {/* Right Typographic Essay */}
          <div className="manifesto-reveal lg:col-span-8 space-y-8">
            <p className="font-grotesk text-2xl sm:text-3xl lg:text-4xl font-medium leading-[1.2] tracking-tight">
              {manifesto.leadParagraph}
            </p>

            <div className="space-y-3 pl-4 sm:pl-8 border-l-2 border-[var(--accent-lime)]">
              {manifesto.stanzas.map((line, i) => (
                <p
                  key={line}
                  className="font-serif-editorial italic text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.2] text-[var(--ink-primary)]"
                >
                  <span className="font-mono-tech not-italic text-[11px] text-[var(--ink-secondary)] mr-3">
                    0{i + 1}
                  </span>
                  {line}
                </p>
              ))}
            </div>

            <p className="font-sans text-base sm:text-lg leading-relaxed text-[var(--ink-primary)]/90 max-w-2xl">
              {manifesto.closingLine}{" "}
              <MarginNote
                code="N.02"
                note="Debugging a subtle schema drift or race condition usually teaches more about a system than ten clean green builds."
              >
                Breaking assumptions early
              </MarginNote>{" "}
              keeps the architecture honest.
            </p>

            <p className="inline-block bg-[var(--accent-lime)] text-[#171717] border border-[#171717] px-3.5 py-1.5 font-grotesk font-bold text-lg sm:text-xl tracking-tight">
              {manifesto.punchline}
            </p>
          </div>
        </div>

        {/* Compact Identity Strip */}
        <div className="manifesto-reveal mt-14 pt-6 border-t border-[var(--rule-hairline)]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {manifesto.identityStrip.map((label, idx) => (
              <div
                key={label}
                className="flex items-center justify-between border border-[var(--rule-hairline)] bg-[var(--bg-paper-alt)]/50 px-3.5 py-2.5"
              >
                <span className="font-grotesk font-medium text-xs sm:text-sm">
                  {label}
                </span>
                <span className="font-mono-tech text-[10px] text-[var(--ink-secondary)]">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
