/**
 * Centralized identity, editorial copy, and contact configuration.
 */
export interface ProfileConfig {
  publicationTitle: string;
  tagline: string;
  centralPhilosophy: string;
  engineerName: string;
  metadataLine: string;
  statusLine?: string;
  proofHighlights?: Array<{
    value: string;
    label: string;
    href?: string;
  }>;
  engagementLine?: string;
  edition: {
    volume: string;
    year: string;
    location: string;
    status: string;
  };
  hero: {
    headlineLines: string[];
    subhead: string;
    intro: string;
    scrollPrompt: string;
  };
  manifesto: {
    heading: string;
    leadParagraph: string;
    stanzas: string[];
    closingLine: string;
    punchline: string;
    identityStrip: string[];
  };
  ending: {
    statementLines: string[];
    promptCopy: string;
    colophonNote: string;
  };
  contact: {
    email: string;
    /** Optional phone number from resume; set null to hide */
    phone: string | null;
    githubUrl: string;
    linkedinUrl: string;
    /** Place resume PDF in /public and update path here */
    resumePath: string;
    resumeFilename: string;
  };
  navItems: Array<{
    id: string;
    folio: string;
    label: string;
    href: string;
  }>;
}

export const PROFILE: ProfileConfig = {
  publicationTitle: "THE UNFINISHED",
  tagline: "An engineer in perpetual beta.",
  centralPhilosophy:
    "I'm not a collection of skills. I'm a collection of things I've figured out how to build.",
  engineerName: "Rahul Kumar",
  metadataLine: "ASSOCIATE ENGINEER @ NAGARRO / INDIA (IST) / VOL. 001 / 2026",
  statusLine:
    "Building governed data platforms & Snowflake FinOps — open to data, AI, and systems conversations.",
  proofHighlights: [
    {
      value: "~48%",
      label: "Peak disk reduction in Unpackr benchmarks",
      href: "/work/unpackr/",
    },
    {
      value: "50+",
      label: "Modular desktop tools in OS_Agent",
      href: "/work/os-agent/",
    },
    {
      value: "25+",
      label: "Integration tests validating myvcs",
      href: "/work/myvcs/",
    },
  ],
  engagementLine:
    "Open to full-time data & AI systems roles, architecture reviews, and select engineering builds.",
  edition: {
    volume: "VOL. 001",
    year: "2026",
    location: "INDIA",
    status: "PERPETUAL BETA",
  },
  hero: {
    headlineLines: ["I MAKE", "THINGS", "WORK."],
    subhead: "Data. Systems. Intelligence. Software.",
    intro:
      "I'm an engineer interested in the systems behind things: how data moves, how software scales, how intelligence emerges, and how seemingly disconnected pieces become something useful.",
    scrollPrompt: "SCROLL TO READ ISSUE 001",
  },
  manifesto: {
    heading: "NOT BUILT TO STAND STILL.",
    leadParagraph: "I like understanding what happens underneath the interface.",
    stanzas: [
      "The pipeline behind the dashboard.",
      "The architecture behind the application.",
      "The decisions behind the abstraction.",
    ],
    closingLine:
      "I build, investigate, experiment, break things, fix them and occasionally discover that the original assumption was wrong.",
    punchline: "That's the interesting part.",
    identityStrip: [
      "Software Engineer",
      "Data Engineering",
      "Artificial Intelligence",
      "Systems Thinking",
    ],
  },
  ending: {
    statementLines: ["STILL FIGURING", "THINGS OUT.", "BUILDING ANYWAY."],
    promptCopy: "Have something interesting in mind? Let's make it work.",
    colophonNote:
      "Typeset in Archivo Black, Space Grotesk, Instrument Serif & JetBrains Mono. Built as a living engineering notebook by Rahul Kumar.",
  },
  contact: {
    email: "chhonkarrahul1362@gmail.com",
    phone: "+91 6397482383",
    githubUrl: "https://github.com/RahulKumar-007",
    linkedinUrl: "https://www.linkedin.com/in/rahul-kumar-5639421b1/",
    resumePath: "/Rahul_Kumar_Resume.pdf",
    resumeFilename: "Rahul_Kumar_Resume.pdf",
  },
  navItems: [
    { id: "opening", folio: "01", label: "INDEX", href: "#opening" },
    { id: "work", folio: "03", label: "WORK", href: "#work" },
    { id: "thinking", folio: "04", label: "THINKING", href: "#thinking" },
    { id: "journey", folio: "05", label: "JOURNEY", href: "#journey" },
    { id: "contact", folio: "07", label: "CONTACT", href: "#contact" },
  ],
};
