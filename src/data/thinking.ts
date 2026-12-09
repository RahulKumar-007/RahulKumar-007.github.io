export interface ThinkingNode {
  id: string;
  label: string;
  sublabel: string;
  note: string;
}

export interface ThinkingTheme {
  number: string;
  slug: string;
  title: string;
  premise: string;
  observation: string;
  marginCode: string;
  marginNote: string;
  diagramTitle: string;
  diagramNodes: ThinkingNode[];
  principles: string[];
}

export const THINKING_SECTION = {
  folio: "04",
  heading: "BEYOND THE OUTPUT.",
  intro:
    "Code is the visible artifact. The real work lives in how boundaries are drawn, how state changes over time, and where human judgment meets automation.",
  themes: [
    {
      number: "01",
      slug: "systems",
      title: "SYSTEMS",
      premise:
        "Understanding how individual components interact to form larger systems.",
      observation:
        "Most failures don't happen inside a single function — they happen in the contracts, queues, and assumptions between two components that both thought they were right.",
      marginCode: "OBS.01",
      marginNote:
        "Whether designing a commit DAG in C++ or a Medallion lakehouse on Azure, every abstraction leaks eventually. The craft is choosing where it's safe to leak.",
      diagramTitle: "BOUNDARY & FAILURE PROPAGATION MODEL",
      diagramNodes: [
        {
          id: "ingest",
          label: "BOUNDARY",
          sublabel: "Schema & Contract",
          note: "Validate structure early before bad state propagates downstream.",
        },
        {
          id: "state",
          label: "STATE ENGINE",
          sublabel: "Atomic Transitions",
          note: "Make retries idempotent and partial failures recoverable.",
        },
        {
          id: "observe",
          label: "FEEDBACK LOOP",
          sublabel: "Telemetry & Checks",
          note: "Surface drift and latency shifts before users feel them.",
        },
      ],
      principles: [
        "Design for crash recovery before optimizing peak throughput.",
        "Separate control flow from business rules so each can evolve independently.",
        "Read the underlying storage and OS primitives — abstractions sit on top of physics.",
      ],
    },
    {
      number: "02",
      slug: "data",
      title: "DATA",
      premise:
        "Understanding the journey from raw information to reliable, meaningful intelligence.",
      observation:
        "Raw data is rarely clean, rarely arrives on time, and almost never agrees with yesterday's schema. Reliability comes from treating pipelines as production software, not one-off scripts.",
      marginCode: "OBS.02",
      marginNote:
        "A dashboard is only as honest as the semantic definition beneath it. Without governed metrics, two teams will argue over two different numbers for the same word.",
      diagramTitle: "BRONZE → SILVER → GOLD → SEMANTIC CONTRACT",
      diagramNodes: [
        {
          id: "raw",
          label: "RAW CAPTURE",
          sublabel: "Immutable Landing",
          note: "Preserve source truth first; never overwrite history before validation.",
        },
        {
          id: "curate",
          label: "CONFORMED",
          sublabel: "Drift & Quality Gates",
          note: "Resolve missing values, deduplicate keys, and enforce Delta contracts.",
        },
        {
          id: "semantic",
          label: "GOVERNED LAYER",
          sublabel: "Shared Definitions",
          note: "Turn tables into unambiguous business concepts humans and models share.",
        },
      ],
      principles: [
        "Handle schema drift and late-arriving records as normal operating conditions.",
        "Partition and Z-Order around real query patterns, not guesswork.",
        "Keep metric definitions centralized so BI and AI analysts speak one language.",
      ],
    },
    {
      number: "03",
      slug: "intelligence",
      title: "INTELLIGENCE",
      premise:
        "Exploring how AI can improve the way humans interact with software and information.",
      observation:
        "Intelligence in software is strongest when constrained by structure: grounding language models over governed semantic layers, pairing vision embeddings with deterministic matching rules, and keeping humans in the loop for high-impact actions.",
      marginCode: "OBS.03",
      marginNote:
        "An LLM generating arbitrary SQL over undocumented tables is a gamble. An LLM querying a governed semantic layer with policy guardrails is a tool you can trust.",
      diagramTitle: "GROUNDED REASONING ARCHITECTURE",
      diagramNodes: [
        {
          id: "intent",
          label: "INTENT & CONTEXT",
          sublabel: "Semantic Retrieval",
          note: "Map natural language or visual signals into structured domain context.",
        },
        {
          id: "guardrail",
          label: "POLICY & GROUNDING",
          sublabel: "Semantic / Tool Bounds",
          note: "Constrain generation to verified schemas, tools, and approval gates.",
        },
        {
          id: "action",
          label: "VERIFIED OUTPUT",
          sublabel: "Explainable Result",
          note: "Return traceable answers, SQL lineage, or deterministic actions.",
        },
      ],
      principles: [
        "Prefer grounded retrieval and structured tool schemas over unconstrained prompting.",
        "Combine learned representations (embeddings, transformers) with explicit rules.",
        "Respect privacy and local execution when data shouldn't leave the machine.",
      ],
    },
  ] satisfies ThinkingTheme[],
};
