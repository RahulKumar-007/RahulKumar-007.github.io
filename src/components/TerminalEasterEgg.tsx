"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { usePortfolio } from "./PortfolioContext";

interface LogLine {
  id: string;
  kind: "input" | "output" | "accent";
  text: string;
}

const INITIAL_LOGS: LogLine[] = [
  {
    id: "boot-1",
    kind: "accent",
    text: "UNFINISHED.SH — EDITORIAL SHELL // VOL. 001 (PERPETUAL BETA)",
  },
  {
    id: "boot-2",
    kind: "output",
    text: "Type 'help' for available commands, or 'secret' for the colophon note.",
  },
];

export function TerminalEasterEgg() {
  const {
    terminalOpen,
    setTerminalOpen,
    specimenMode,
    toggleSpecimenMode,
    gridOverlay,
    toggleGridOverlay,
    setSecretNoteOpen,
    navigateWithEditorialTransition,
  } = usePortfolio();

  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogLine[]>(INITIAL_LOGS);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [terminalOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  if (!terminalOpen) return null;

  const pushLog = (items: Array<Omit<LogLine, "id">>) => {
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setLogs((prev) => [
      ...prev,
      ...items.map((item, idx) => ({ ...item, id: `${stamp}-${idx}` })),
    ]);
  };

  const handleCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    const parts = lower.split(/\s+/);
    const base = parts[0];
    const arg = parts.slice(1).join(" ");

    pushLog([{ kind: "input", text: `$ ${cmd}` }]);

    switch (base) {
      case "help":
        pushLog([
          {
            kind: "output",
            text: [
              "COMMANDS:",
              "  whoami           — engineer identity & philosophy",
              "  ls               — list all works & systems slugs",
              "  open <slug>      — open project dossier (e.g. open supply-view)",
              "  cat manifesto    — print core thesis",
              "  mode specimen    — toggle experimental darkroom + serif mode (Shift+T)",
              "  mode grid        — toggle 12-col Swiss layout grid (Shift+G)",
              "  secret           — unlock hidden publication note",
              "  clear            — clear terminal buffer",
              "  exit             — close shell",
            ].join("\n"),
          },
        ]);
        break;
      case "whoami":
        pushLog([
          {
            kind: "accent",
            text: `${PROFILE.engineerName} — ${PROFILE.tagline}`,
          },
          {
            kind: "output",
            text: `${PROFILE.metadataLine}\nEmail: ${PROFILE.contact.email}\nGitHub: ${PROFILE.contact.githubUrl}`,
          },
        ]);
        break;
      case "ls":
        pushLog([
          {
            kind: "output",
            text: PROJECTS.map(
              (p) => `${p.number}  ${p.slug.padEnd(24, " ")} [${p.category}]`
            ).join("\n"),
          },
        ]);
        break;
      case "open": {
        const match = PROJECTS.find(
          (p) => p.slug === arg || p.number === arg
        );
        if (!match) {
          pushLog([
            {
              kind: "output",
              text: `Project '${arg}' not found. Run 'ls' to inspect slugs.`,
            },
          ]);
        } else {
          pushLog([
            { kind: "accent", text: `Opening dossier ${match.number} // ${match.title}...` },
          ]);
          setTerminalOpen(false);
          navigateWithEditorialTransition(`/work/${match.slug}`, `CASE ${match.number} // ${match.title}`);
        }
        break;
      }
      case "cat":
        if (arg === "manifesto") {
          pushLog([
            {
              kind: "accent",
              text: `"${PROFILE.centralPhilosophy}"`,
            },
            {
              kind: "output",
              text: `${PROFILE.manifesto.leadParagraph}\n${PROFILE.manifesto.stanzas.join("\n")}\n\n${PROFILE.manifesto.punchline}`,
            },
          ]);
        } else {
          pushLog([{ kind: "output", text: "Try: cat manifesto" }]);
        }
        break;
      case "mode":
        if (arg === "specimen") {
          toggleSpecimenMode();
          pushLog([
            {
              kind: "accent",
              text: `Specimen mode ${!specimenMode ? "ENABLED" : "DISABLED"}.`,
            },
          ]);
        } else if (arg === "grid") {
          toggleGridOverlay();
          pushLog([
            {
              kind: "accent",
              text: `Swiss 12-col grid overlay ${!gridOverlay ? "ENABLED" : "DISABLED"}.`,
            },
          ]);
        } else {
          pushLog([{ kind: "output", text: "Usage: mode specimen | mode grid" }]);
        }
        break;
      case "secret":
        setSecretNoteOpen(true);
        pushLog([
          {
            kind: "accent",
            text: "Colophon Note 001 unlocked on screen.",
          },
        ]);
        break;
      case "clear":
        setLogs(INITIAL_LOGS);
        break;
      case "exit":
      case "quit":
        setTerminalOpen(false);
        break;
      default:
        pushLog([
          {
            kind: "output",
            text: `Unknown command: '${cmd}'. Type 'help' for commands.`,
          },
        ]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171717]/65 flex items-end sm:items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
      onClick={() => setTerminalOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#141413] text-[#F4F1E9] border border-[#D7FF3F] shadow-[8px_8px_0px_#171717] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#F4F1E9]/20 bg-[#1E1E1C]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-[#D7FF3F]" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase">
              UNFINISHED.SH // INTERACTIVE INDEX
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleSpecimenMode}
              className="font-mono-tech text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 border border-[#F4F1E9]/30 hover:border-[#D7FF3F] hover:text-[#D7FF3F]"
            >
              {specimenMode ? "PAPER" : "SPECIMEN"}
            </button>
            <button
              type="button"
              onClick={toggleGridOverlay}
              className="font-mono-tech text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 border border-[#F4F1E9]/30 hover:border-[#D7FF3F] hover:text-[#D7FF3F]"
            >
              GRID {gridOverlay ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setTerminalOpen(false)}
              aria-label="Close terminal"
              className="text-[#F4F1E9]/70 hover:text-[#D7FF3F]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="h-72 overflow-y-auto p-4 space-y-2.5 font-mono-tech text-xs leading-relaxed"
        >
          {logs.map((entry) => (
            <pre
              key={entry.id}
              className={`whitespace-pre-wrap break-words font-mono-tech ${
                entry.kind === "input"
                  ? "text-[#D7FF3F]"
                  : entry.kind === "accent"
                  ? "text-[#F4F1E9] bg-[#D7FF3F]/10 border-l-2 border-[#D7FF3F] pl-2.5 py-1"
                  : "text-[#B4B0A6]"
              }`}
            >
              {entry.text}
            </pre>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2 px-4 py-3 border-t border-[#F4F1E9]/20 bg-[#1A1A18]"
        >
          <span className="font-mono-tech text-xs text-[#D7FF3F]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help, ls, open supply-view, mode grid..."
            aria-label="Terminal command input"
            className="w-full bg-transparent text-[#F4F1E9] placeholder:text-[#858585] font-mono-tech text-xs focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
