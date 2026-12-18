export interface DiagramNode {
  id: string;
  label: string;
  layer: string;
  detail: string;
  x: number;
  y: number;
  highlight?: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectCaseStudy {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  contextTag: string;
  period: string;
  ownershipNote: string;
  shortDescription: string;
  editorialQuote: string;
  aspectRatio: "wide" | "portrait" | "square" | "editorial";
  accentTone: "lime" | "ink" | "red";
  featured: boolean;
  /** Path to bespoke editorial cover artwork in /public */
  coverImage: string;
  coverCaption: string;
  /** Descriptive alt text for the bespoke editorial cover artwork */
  altText?: string;
  /** Concise verified proof line for homepage spreads and index cards */
  proofMetric?: string;
  /** Tighter 1-2 sentence summary distinct from full role bullets */
  cardSummary?: string;
  /** Verified public links (e.g., GitHub repo) */
  links?: Array<{ label: string; url: string }>;
  /** ISO date string (YYYY-MM-DD) for sitemap and article metadata */
  lastUpdated?: string;
  /** External repo or live URL if public; null for proprietary/internal work */
  externalUrl: string | null;
  roleAndContributions: string[];
  technologies: string[];
  technicalChallenges: string[];
  keyDecisions: Array<{
    title: string;
    rationale: string;
  }>;
  lessonsLearned: string[];
  editablePlaceholders: Array<{
    field: string;
    placeholder: string;
  }>;
  architecture: {
    title: string;
    caption: string;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  marginAnnotation: {
    code: string;
    note: string;
  };
}

export const SELECTED_WORKS_META = {
  folio: "03",
  heading: "THINGS I PUT INTO THE WORLD.",
  intro:
    "Four primary engineering case studies — followed by an index of independent systems builds. Every piece prioritizes clarity of architecture over cosmetic polish.",
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    number: "001",
    slug: "supply-view",
    title: "SUPPLY VIEW",
    subtitle: "Governed Supply Chain Analytics & AI Analyst",
    category: "Data Engineering / Analytics Platform",
    contextTag: "ENTERPRISE DATA PLATFORM // NAGARRO",
    period: "09/2026 – Present",
    ownershipNote:
      "Professional team contribution at Nagarro Software. Business metrics, deployment scale, and proprietary schemas remain redacted.",
    shortDescription:
      "An end-to-end supply chain analytics platform involving data integration, transformation pipelines, governed business metrics and an AI-assisted analytics experience.",
    editorialQuote:
      "When natural language meets enterprise data, the semantic layer is what separates trustworthy answers from plausible-sounding fiction.",
    aspectRatio: "wide",
    accentTone: "lime",
    featured: true,
    coverImage: "/images/projects/supply-view.jpg",
    coverCaption: "FIG 001 — SUPPLY CHAIN MEDALLION & SEMANTIC LAYER TOPOLOGY",
    altText:
      "Isometric architectural diagram on warm cream paper showing dark slate stepped lakehouse slabs surrounding a luminous lime geometric semantic-layer core, with fine crosshair lineage lines and a red target reticle.",
    proofMetric: "Medallion lakehouse · Governed semantic layer · NL AI analyst",
    cardSummary:
      "End-to-end supply chain analytics platform unifying multi-source ERP feeds under one governed metric contract so BI dashboards and natural-language AI queries agree on every number.",
    lastUpdated: "2026-12-01",
    externalUrl: null,
    roleAndContributions: [
      "Contributed to ETL pipeline development and data integration connectors consolidating multi-source supply chain feeds.",
      "Structured and refined transformation logic across lakehouse layers to standardize operational entities.",
      "Contributed to a governed semantic layer encapsulating canonical business metric definitions and KPIs.",
      "Participated in building the AI analyst experience allowing users to ask natural-language questions grounded over the semantic layer.",
    ],
    technologies: [
      "Python",
      "SQL",
      "PySpark",
      "Databricks",
      "Delta Lake",
      "Azure (ADF, ADLS Gen2)",
      "Semantic Layer",
      "LLMs",
    ],
    technicalChallenges: [
      "Preventing metric drift across supply chain domains where inventory, lead-time, and fulfillment definitions varied across upstream ERP and logistics connectors.",
      "Handling upstream schema drift and irregular ingestion cadences without breaking downstream analytical views.",
      "Constraining the AI analyst so natural-language questions resolved against verified business metrics rather than generating unvalidated ad-hoc table joins.",
    ],
    keyDecisions: [
      {
        title: "Governed Semantic Layer Before NL-to-Analytics",
        rationale:
          "Centralized metric formulas, dimensions, and grain rules in a single semantic contract so both BI consumers and the AI analyst read identical business definitions.",
      },
      {
        title: "Layered Medallion Transformations",
        rationale:
          "Separated raw ingestion, conformed cleansing, and curated domain marts so connector failures could be isolated and replayed without full pipeline rewrites.",
      },
      {
        title: "Schema-Constrained Query Translation",
        rationale:
          "Grounded the AI analyst over semantic metadata and approved metric entities to minimize hallucinated joins and preserve traceability.",
      },
    ],
    lessonsLearned: [
      "The hardest problem in enterprise AI analytics is rarely the language model — it is agreeing on what a metric actually means.",
      "Explicit data contracts and clear lineage make AI-assisted querying explainable to non-technical stakeholders.",
    ],
    editablePlaceholders: [],
    architecture: {
      title: "END-TO-END SUPPLY VIEW DATA & AI FLOW",
      caption: "Click or inspect any node to examine engineering boundaries.",
      nodes: [
        {
          id: "sources",
          label: "ERP & LOGISTICS FEEDS",
          layer: "01 // INGESTION",
          detail: "Upstream operational tables & files brought in via data integration connectors.",
          x: 60,
          y: 120,
        },
        {
          id: "etl",
          label: "ETL & LAKEHOUSE",
          layer: "02 // TRANSFORM",
          detail: "PySpark transformations handling schema normalization, deduplication, and quality gates.",
          x: 270,
          y: 120,
        },
        {
          id: "semantic",
          label: "GOVERNED SEMANTIC LAYER",
          layer: "03 // METRIC CONTRACT",
          detail: "Canonical business metric definitions, dimensions, and governed join paths.",
          x: 490,
          y: 120,
          highlight: true,
        },
        {
          id: "ai",
          label: "AI ANALYST",
          layer: "04 // NL INTERFACE",
          detail: "Translates natural-language questions into governed queries over verified metrics.",
          x: 710,
          y: 65,
        },
        {
          id: "bi",
          label: "ANALYTICS VIEWS",
          layer: "04 // REPORTING",
          detail: "Consistent executive & operational reporting powered by the same definitions.",
          x: 710,
          y: 185,
        },
      ],
      edges: [
        { from: "sources", to: "etl", label: "Connectors" },
        { from: "etl", to: "semantic", label: "Curated Models" },
        { from: "semantic", to: "ai", label: "Metadata Grounding" },
        { from: "semantic", to: "bi", label: "Governed KPIs" },
      ],
    },
    marginAnnotation: {
      code: "M.01",
      note: "A semantic layer is basically an API contract for numbers. Without it, two dashboards can answer the same question with two different truths.",
    },
  },
  {
    number: "002",
    slug: "snowflake-finops",
    title: "SNOWFLAKE FINOPS",
    subtitle: "Native Cloud Consumption & Anomaly Intelligence",
    category: "Cloud FinOps / Snowflake / AI",
    contextTag: "SNOWFLAKE NATIVE APP // NAGARRO",
    period: "09/2026 – Present",
    ownershipNote:
      "Developed at Nagarro Software. Specific customer credit savings and account volumes are withheld.",
    shortDescription:
      "A Snowflake-native FinOps application designed to analyze cloud consumption, identify cost anomalies and help organizations understand their spending patterns.",
    editorialQuote:
      "FinOps works best when it lives where the spend happens — inside the data cloud, without exporting telemetry to yet another external silo.",
    aspectRatio: "portrait",
    accentTone: "ink",
    featured: true,
    coverImage: "/images/projects/snowflake-finops.jpg",
    coverCaption: "FIG 002 — NATIVE IN-ACCOUNT COMPUTE, STORAGE & QUERY TELEMETRY",
    altText:
      "Dark obsidian architectural plate with stacked translucent slate layers framed by a crisp hairline cube, intersected diagonally by a glowing lime beam rising into a red wireframe prism representing anomaly spikes.",
    proofMetric: "In-account native app · Zero external telemetry egress",
    cardSummary:
      "Snowflake-native FinOps console surfacing warehouse, serverless, storage, and query-level spend directly inside the account with anomaly triage and AI-assisted optimization briefs.",
    lastUpdated: "2026-12-01",
    externalUrl: null,
    roleAndContributions: [
      "Developed a Snowflake Native FinOps application surfacing visibility into compute, storage, and query-level spend directly inside the Snowflake account.",
      "Designed account-level and organization-level analytical views to separate warehouse, serverless, and storage cost drivers.",
      "Implemented consumption analysis and cost anomaly detection routines to highlight unexpected spend spikes.",
      "Built the Streamlit-based application interface and explored AI-assisted insights for summarizing cost drivers and optimization opportunities.",
    ],
    technologies: [
      "Snowflake",
      "SQL",
      "Python",
      "Streamlit",
      "Snowflake Native Apps",
      "LLMs",
    ],
    technicalChallenges: [
      "Normalizing Snowflake ACCOUNT_USAGE and ORGANIZATION_USAGE metadata views across multi-account topologies with differing latency windows.",
      "Distinguishing genuine cost anomalies (runaway queries, un-suspended warehouses) from expected seasonal or scheduled batch spikes.",
      "Designing an intuitive Streamlit interface responsive enough for analytical drill-downs down to individual query signatures.",
    ],
    keyDecisions: [
      {
        title: "Snowflake-Native Execution Architecture",
        rationale:
          "Running the app directly inside the customer's Snowflake account avoids external data movement, simplifies security review, and keeps governance boundaries intact.",
      },
      {
        title: "Multi-Granularity Telemetry Hierarchy",
        rationale:
          "Structured drill-downs from Organization → Account → Warehouse → Query ID so finance and engineering teams share one diagnostic path.",
      },
      {
        title: "Exploratory AI Insight Layer",
        rationale:
          "Paired deterministic anomaly flags with AI-assisted natural-language explanations to accelerate root-cause triage for platform teams.",
      },
    ],
    lessonsLearned: [
      "Cost visibility alone rarely changes behavior; tying spend directly to specific warehouses, users, and query patterns makes optimization actionable.",
      "Operating within Snowflake Native App privilege boundaries forces clean, minimal permission design from day one.",
    ],
    editablePlaceholders: [],
    architecture: {
      title: "SNOWFLAKE NATIVE FINOPS ARCHITECTURE",
      caption: "In-account telemetry processing without external egress.",
      nodes: [
        {
          id: "usage",
          label: "ACCOUNT & ORG USAGE",
          layer: "01 // TELEMETRY",
          detail: "Warehouse metering, query history, storage & serverless usage views.",
          x: 65,
          y: 120,
        },
        {
          id: "model",
          label: "CONSUMPTION ENGINE",
          layer: "02 // ATTRIBUTION",
          detail: "SQL & Python aggregations attributing compute, storage, and query-level spend.",
          x: 285,
          y: 120,
          highlight: true,
        },
        {
          id: "anomaly",
          label: "ANOMALY DETECTOR",
          layer: "03 // DIAGNOSTICS",
          detail: "Baseline comparisons flagging unexpected credit spikes & idle warehouse burn.",
          x: 500,
          y: 65,
        },
        {
          id: "ai_insights",
          label: "AI INSIGHTS",
          layer: "03 // EXPLORATION",
          detail: "Summarizes cost drivers and suggests optimization vectors.",
          x: 500,
          y: 185,
        },
        {
          id: "streamlit",
          label: "STREAMLIT NATIVE UI",
          layer: "04 // INTERFACE",
          detail: "Interactive FinOps console running directly inside Snowflake.",
          x: 715,
          y: 120,
        },
      ],
      edges: [
        { from: "usage", to: "model", label: "System Views" },
        { from: "model", to: "anomaly", label: "Spend Series" },
        { from: "model", to: "ai_insights", label: "Driver Context" },
        { from: "anomaly", to: "streamlit", label: "Alerts" },
        { from: "ai_insights", to: "streamlit", label: "Briefs" },
      ],
    },
    marginAnnotation: {
      code: "M.02",
      note: "The quickest way to surprise a data team is showing them the exact query ID responsible for 40% of Tuesday's compute bill.",
    },
  },
  {
    number: "003",
    slug: "os-agent",
    title: "OS_AGENT",
    subtitle: "Privacy-First Local AI Desktop Assistant",
    category: "Applied AI / Systems Tooling",
    contextTag: "INDEPENDENT BUILD // LOCAL LLMS",
    period: "06/2026 – Present",
    ownershipNote:
      "Independent personal engineering project by Rahul Kumar — built for natural-language OS automation without cloud dependency.",
    shortDescription:
      "A privacy-first AI desktop assistant powered by local LLMs (LM Studio, Ollama, OpenAI-compatible) enabling natural-language control over the OS for file management, search, and automation without cloud dependency.",
    editorialQuote:
      "An assistant with filesystem and terminal access shouldn't send your machine to someone else's cloud — and shouldn't execute anything without policy checks.",
    aspectRatio: "square",
    accentTone: "red",
    featured: true,
    coverImage: "/images/projects/os-agent.jpg",
    coverCaption: "FIG 003 — POLICY-GATED AGENTIC EXECUTION PIPELINE",
    altText:
      "Overhead studio flat-lay on cream paper showing modular brushed aluminum plates, precision aperture irises, and knurled dials flanking a matte black core clamped by a lime anodized bracket and red lock pin.",
    proofMetric: "50+ modular OS tools · 100% local LLM execution",
    cardSummary:
      "Privacy-first desktop assistant connecting local LLMs (LM Studio, Ollama) to policy-gated filesystem, Git, OCR, semantic search, and PTY terminal workflows over FastAPI WebSockets.",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/RahulKumar-007/OS_Agent",
      },
    ],
    lastUpdated: "2026-11-15",
    externalUrl: "https://github.com/RahulKumar-007/OS_Agent",
    roleAndContributions: [
      "Built a privacy-first AI desktop assistant powered by local LLMs (LM Studio, Ollama, OpenAI-compatible) for file management, search, and OS automation without cloud dependency.",
      "Designed an agentic execution pipeline converting user requests into multi-step plans with path resolution, semantic search, tool chaining, approval workflows, and policy-based access control.",
      "Developed a FastAPI backend with WebSocket streaming and an interactive frontend featuring live system telemetry, PTY terminal, OCR-based document understanding, and Git integration.",
      "Architected a registry of 50+ modular tools exposed through structured schemas and guarded execution boundaries.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "WebSockets",
      "Local LLMs",
      "Semantic Search",
      "OCR",
      "Git",
      "TypeScript",
    ],
    technicalChallenges: [
      "Allowing multi-step OS automation across 50+ tools without risking destructive commands, unintended writes, or ambiguous path resolution.",
      "Keeping multi-step tool chaining reliable across local quantized models via LM Studio, Ollama, and OpenAI-compatible servers.",
      "Streaming real-time PTY terminal output, system telemetry, and approval state cleanly between the FastAPI WebSocket backend and desktop frontend.",
    ],
    keyDecisions: [
      {
        title: "Policy-Based Access Control & Approval Workflows",
        rationale:
          "Classified capabilities by side-effect boundary so read/search operations run fluidly while mutating OS actions pause for explicit user approval.",
      },
      {
        title: "Local-First Model Abstraction",
        rationale:
          "Targeted OpenAI-compatible local runtimes (LM Studio and Ollama) so files, OCR payloads, and terminal context never leave the user's machine.",
      },
      {
        title: "Modular 50+ Tool Registry over FastAPI + WebSockets",
        rationale:
          "Decoupled individual file, Git, OCR, semantic search, and PTY tools behind uniform execution contracts with live WebSocket telemetry.",
      },
    ],
    lessonsLearned: [
      "Deterministic path resolution, explicit tool contracts, and approval gates matter far more for local-LLM reliability than elaborate system prompts.",
      "Combining semantic search and OCR with traditional deterministic tools makes local desktop automation genuinely practical.",
    ],
    editablePlaceholders: [],
    architecture: {
      title: "OS_AGENT EXECUTION & GUARDRAIL PIPELINE",
      caption: "Local inference paired with policy-gated desktop tooling.",
      nodes: [
        {
          id: "llm",
          label: "LOCAL LLM RUNTIME",
          layer: "01 // INFERENCE",
          detail: "LM Studio / Ollama / OpenAI-compatible local model server with zero cloud calls.",
          x: 70,
          y: 120,
        },
        {
          id: "planner",
          label: "PLANNER & PATH RESOLVER",
          layer: "02 // ORCHESTRATION",
          detail: "Multi-step tool chaining, semantic search & OCR document context.",
          x: 290,
          y: 120,
        },
        {
          id: "policy",
          label: "POLICY & APPROVAL GATE",
          layer: "03 // SAFETY",
          detail: "Enforces access rules and explicit human sign-off before mutating actions.",
          x: 510,
          y: 120,
          highlight: true,
        },
        {
          id: "tools",
          label: "50+ TOOLS & PTY",
          layer: "04 // OS LAYER",
          detail: "Files, Git, OCR, telemetry & interactive PTY streamed via WebSocket.",
          x: 720,
          y: 120,
        },
      ],
      edges: [
        { from: "llm", to: "planner", label: "Intent" },
        { from: "planner", to: "policy", label: "Plan" },
        { from: "policy", to: "tools", label: "Approved Call" },
      ],
    },
    marginAnnotation: {
      code: "M.03",
      note: "Built on the principle that an AI with shell and filesystem access needs seatbelts, not just speed.",
    },
  },
  {
    number: "004",
    slug: "semantic-ad-generation",
    title: "SEMANTIC AD GENERATION",
    subtitle: "Travel Inventory Understanding & Automated Creative",
    category: "Applied AI / Product Analytics",
    contextTag: "INTERNSHIP WORK // MAKEMYTRIP (06/2025 – 07/2025)",
    period: "06/2025 – 07/2025",
    ownershipNote:
      "Completed during Product Analyst Internship at MakeMyTrip. Presented accurately as internship research and engineering contribution — not an independently owned product.",
    shortDescription:
      "An internship project involving semantic understanding and automated advertisement generation for travel inventory.",
    editorialQuote:
      "At travel scale, inventory isn't just rows of prices — it's visual cues, traveler intent, and messy catalog metadata that have to align before an ad makes sense.",
    aspectRatio: "editorial",
    accentTone: "lime",
    featured: true,
    coverImage: "/images/projects/semantic-ad.jpg",
    coverCaption: "FIG 004 — VISUAL EMBEDDINGS & SEMANTIC TRAVEL AD PIPELINE",
    altText:
      "Brutalist concrete colonnade and reflecting pool sliced into a photographic patch grid on cream paper, overlaid with circular crosshair guides, lime bounding-box brackets, and a centered red reticle.",
    proofMetric: "DINOv2 vision embeddings · PWA & SEO/SEM funnels",
    cardSummary:
      "MakeMyTrip internship work pairing funnel behavioral analytics with DINOv2 image embeddings and hybrid rule matching to deduplicate travel inventory and ground automated ad creative.",
    lastUpdated: "2025-07-31",
    externalUrl: null,
    roleAndContributions: [
      "Conducted product analytics, customer segmentation, and behavioral funnel analysis across Desktop PWA and SEO/SEM user journeys.",
      "Built analytical views tracking campaign performance, booking trends, and search anomalies to inform product experimentation.",
      "Worked on computer vision visual understanding (leveraging DINOv2 Vision Transformer image embeddings) and semantic similarity matching for travel inventory quality.",
      "Contributed to semantic ad generation experimentation connecting structured inventory attributes and visual signals to tailored ad creative.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "DINOv2",
      "OpenCV",
      "Embeddings",
      "Semantic Search",
      "SQL",
      "Product Analytics",
    ],
    technicalChallenges: [
      "Aligning noisy, duplicate, or inconsistently tagged hotel & travel imagery with reliable semantic concepts before generating ad copy.",
      "Balancing pure embedding similarity against deterministic metadata rules (location, property attributes) to avoid false matches.",
      "Connecting offline model quality checks with real funnel drop-off and campaign performance diagnostics.",
    ],
    keyDecisions: [
      {
        title: "Hybrid Vision Embeddings + Rule-Based Matching",
        rationale:
          "Combined DINOv2 visual embeddings with explicit attribute rules so visual similarity never overrode hard property boundaries.",
      },
      {
        title: "Funnel-First Experiment Framing",
        rationale:
          "Anchored creative and inventory experiments to observed PWA and SEO/SEM drop-off patterns rather than generating ads in isolation.",
      },
    ],
    lessonsLearned: [
      "In applied ML, data hygiene and deduplication upstream dictate how useful downstream generation can ever be.",
      "Product analytics and ML modeling sharpen each other: knowing where users drop off tells you what the model actually needs to solve.",
    ],
    editablePlaceholders: [],
    architecture: {
      title: "SEMANTIC INVENTORY & AD GENERATION WORKFLOW",
      caption: "Internship experimentation pipeline uniting analytics, vision embeddings, and generation.",
      nodes: [
        {
          id: "analytics",
          label: "FUNNEL ANALYTICS",
          layer: "01 // SIGNALS",
          detail: "PWA & SEO/SEM segmentation identifying drop-offs and campaign trends.",
          x: 65,
          y: 65,
        },
        {
          id: "inventory",
          label: "TRAVEL INVENTORY",
          layer: "01 // CATALOG",
          detail: "Property photos, amenities, and catalog attributes.",
          x: 65,
          y: 185,
        },
        {
          id: "vision",
          label: "DINOV2 + SEMANTIC SEARCH",
          layer: "02 // REPRESENTATION",
          detail: "Vision Transformer embeddings + similarity & rule-based matching.",
          x: 310,
          y: 125,
          highlight: true,
        },
        {
          id: "adgen",
          label: "AD GENERATION ENGINE",
          layer: "03 // SYNTHESIS",
          detail: "Generates context-aligned travel ad variants from verified inventory cues.",
          x: 540,
          y: 125,
        },
        {
          id: "exp",
          label: "EXPERIMENTATION LOOP",
          layer: "04 // EVALUATION",
          detail: "Measures campaign performance and search behavior impact.",
          x: 725,
          y: 125,
        },
      ],
      edges: [
        { from: "analytics", to: "vision", label: "Intent Cues" },
        { from: "inventory", to: "vision", label: "Images & Specs" },
        { from: "vision", to: "adgen", label: "Matched Context" },
        { from: "adgen", to: "exp", label: "A/B Variants" },
      ],
    },
    marginAnnotation: {
      code: "M.04",
      note: "Internship work taught me that half of 'AI magic' in consumer travel is making sure two photos of the same room don't pretend to be two different hotels.",
    },
  },
  // Independent systems builds from Rahul's resume — displayed in the Systems Archive index and full case studies
  {
    number: "005",
    slug: "unpackr",
    title: "UNPACKR",
    subtitle: "Low-Disk-Footprint Archive Extraction Engine in Rust",
    category: "Systems Programming / Rust",
    contextTag: "OPEN SOURCE // CRATES.IO · HOMEBREW · AUR · FLATPAK",
    period: "09/2026 – Present",
    ownershipNote:
      "Independent open-source engineering project by Rahul Kumar. Published with CI/CD across crates.io, Homebrew, AUR, and Flatpak.",
    shortDescription:
      "A high-performance archive extraction engine and native desktop app in Rust that eliminates the standard 2x disk footprint of extraction by progressively reclaiming space in-place.",
    editorialQuote:
      "Unzipping a 50 GB archive shouldn't require 100 GB of free space first. The filesystem already knows how to punch holes — you just have to respect the ZIP headers.",
    aspectRatio: "wide",
    accentTone: "lime",
    featured: false,
    coverImage: "/images/projects/unpackr.jpg",
    coverCaption: "FIG 005 — INWARD 4KB BLOCK-ALIGNED HOLE-PUNCHING STATE MACHINE",
    altText:
      "Minimalist studio shot on matte charcoal surface showing a linear row of machined metallic storage blocks bookended by lime headers and a red central directory, with hollow carved slots in the middle representing reclaimed 4KB holes.",
    proofMetric: "~48% peak disk reduction · crates.io · Homebrew · Releases",
    cardSummary:
      "Rust archive extraction engine eliminating the classic 2× disk overhead via inward 4KB fallocate hole-punching, crash-safe write-ahead manifests, and CRC-32 atomic commits.",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/RahulKumar-007/Unpackr",
      },
      {
        label: "crates.io",
        url: "https://crates.io/crates/unpackr",
      },
      {
        label: "docs.rs",
        url: "https://docs.rs/unpackr",
      },
      {
        label: "Homebrew Tap",
        url: "https://github.com/RahulKumar-007/homebrew-tap",
      },
      {
        label: "Releases",
        url: "https://github.com/RahulKumar-007/Unpackr/releases",
      },
    ],
    lastUpdated: "2026-11-20",
    externalUrl: "https://github.com/RahulKumar-007/Unpackr",
    roleAndContributions: [
      "Built the high-performance extraction engine and native desktop application in Rust.",
      "Engineered an inward 4KB block-aligned hole-punching algorithm (fallocate FALLOC_FL_PUNCH_HOLE) with header-immortality guarantees never touching Local File Headers or the Central Directory.",
      "Designed a crash-safe atomic state machine with write-ahead JSON manifests and atomic renames on CRC-32 verification.",
      "Hardened extraction against Zip Slip, symlink poisoning, and zip-bomb attacks; automated distribution to crates.io, Homebrew, AUR, and Flatpak.",
    ],
    technologies: ["Rust", "Linux syscalls (fallocate)", "CRC-32", "CI/CD", "Desktop UI"],
    technicalChallenges: [
      "Reclaiming archive space mid-extraction without corrupting ZIP structural headers if a crash or power loss interrupts the run.",
      "Aligning reclaimed extents to 4KB filesystem block boundaries while preserving adjacent unextracted compressed streams.",
      "Defending against adversarial archive payloads including Zip Slip traversal, symlink escapes, and decompression bombs.",
    ],
    keyDecisions: [
      {
        title: "Inward 4KB Block-Aligned Hole Punching",
        rationale:
          "Cut peak storage footprint by up to ~48% in benchmarks while guaranteeing Local File Headers and the Central Directory remain intact.",
      },
      {
        title: "Write-Ahead JSON Manifest + Atomic Renames",
        rationale:
          "Makes extraction crash-resumable and verifies CRC-32 integrity before committing each extracted entry.",
      },
    ],
    lessonsLearned: [
      "Filesystem semantics and byte-level archive formats reward obsessive boundary math.",
      "Packaging across crates.io, Homebrew, AUR, and Flatpak forces clean separation between core engine and platform wrappers.",
    ],
    editablePlaceholders: [],
    architecture: {
      title: "UNPACKR CRASH-SAFE EXTRACTION LOOP",
      caption: "Progressive space reclamation with header-immortality invariants.",
      nodes: [
        {
          id: "archive",
          label: "ZIP STREAM",
          layer: "01 // INPUT",
          detail: "Reads Central Directory & validates paths against Zip Slip / bombs.",
          x: 70,
          y: 120,
        },
        {
          id: "wal",
          label: "WRITE-AHEAD MANIFEST",
          layer: "02 // STATE",
          detail: "Persists extraction checkpoints for deterministic crash recovery.",
          x: 285,
          y: 120,
        },
        {
          id: "extract",
          label: "CRC-32 & ATOMIC RENAME",
          layer: "03 // VERIFY",
          detail: "Streams entry, checks CRC-32, and commits atomically.",
          x: 505,
          y: 120,
        },
        {
          id: "punch",
          label: "4KB HOLE PUNCH",
          layer: "04 // RECLAIM",
          detail: "fallocate FALLOC_FL_PUNCH_HOLE reclaims consumed payload blocks (~48% peak reduction).",
          x: 715,
          y: 120,
          highlight: true,
        },
      ],
      edges: [
        { from: "archive", to: "wal", label: "Parse Headers" },
        { from: "wal", to: "extract", label: "Checkpoint" },
        { from: "extract", to: "punch", label: "Verified" },
      ],
    },
    marginAnnotation: {
      code: "M.05",
      note: "In local benchmarks, inward 4KB hole-punching cut peak extraction disk usage by ~48% while keeping every ZIP header intact for crash recovery.",
    },
  },
  {
    number: "006",
    slug: "myvcs",
    title: "MYVCS",
    subtitle: "Custom Content-Addressed Version Control in C++17",
    category: "Systems Engineering / C++17",
    contextTag: "FROM SCRATCH // CONTENT-ADDRESSED STORAGE",
    period: "01/2026 – Present",
    ownershipNote:
      "Independent systems project by Rahul Kumar, validated with 25+ integration tests.",
    shortDescription:
      "A version control system engineered from scratch in C++17 featuring content-addressed storage via embedded SHA-256 hashing, zlib-compressed objects, and a full commit DAG.",
    editorialQuote:
      "You don't truly understand Git until you implement three-way merge, detached HEAD, and reachability garbage collection yourself.",
    aspectRatio: "square",
    accentTone: "red",
    featured: false,
    coverImage: "/images/projects/myvcs.jpg",
    coverCaption: "FIG 006 — SHA-256 OBJECT STORE & COMMIT DAG ENGINE",
    altText:
      "Overhead minimalist photograph on cream paper depicting a matte black physical commit DAG track branching from a single origin disk through cylindrical node junctions to a lime head block and a red unreachable orphan branch.",
    proofMetric: "C++17 from scratch · 25+ integration tests",
    cardSummary:
      "Content-addressed version control system built from scratch with embedded SHA-256 hashing, zlib object compression, commit DAG merges, stash, diff, and reachability garbage collection.",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/RahulKumar-007/Version_Control_System",
      },
    ],
    lastUpdated: "2026-10-15",
    externalUrl: "https://github.com/RahulKumar-007/Version_Control_System",
    roleAndContributions: [
      "Engineered content-addressed object storage from scratch in C++17 using embedded SHA-256 hashing and zlib compression.",
      "Implemented a commit DAG supporting branching, detached HEAD, fast-forward and three-way merge with conflict detection.",
      "Built diff engine, stash support, and garbage collection of unreachable objects, validated via 25+ end-to-end integration tests.",
    ],
    technologies: ["C++17", "SHA-256", "zlib", "DAG Algorithms", "Integration Testing"],
    technicalChallenges: [
      "Finding Lowest Common Ancestor (LCA) cleanly across branching DAG histories for three-way merges.",
      "Safely garbage-collecting unreferenced blobs and trees without corrupting active branches or stash refs.",
    ],
    keyDecisions: [
      {
        title: "Immutable Content-Addressed Object Store",
        rationale:
          "Blobs, trees, and commits are addressed strictly by SHA-256 digest, guaranteeing structural integrity and natural deduplication.",
      },
      {
        title: "25+ End-to-End Integration Tests",
        rationale:
          "Tested complete CLI workflows (branching, conflicts, stash, GC) rather than relying solely on isolated unit assertions.",
      },
    ],
    lessonsLearned: [
      "Git's UX feels complex until you see how remarkably simple its immutable object graph is underneath.",
    ],
    editablePlaceholders: [],
    architecture: {
      title: "MYVCS OBJECT GRAPH & MERGE ENGINE",
      caption: "SHA-256 content-addressed storage supporting DAG operations.",
      nodes: [
        {
          id: "worktree",
          label: "WORKING TREE & INDEX",
          layer: "01 // SNAPSHOT",
          detail: "Stages file states and computes SHA-256 blob digests.",
          x: 75,
          y: 120,
        },
        {
          id: "obj",
          label: "ZLIB OBJECT STORE",
          layer: "02 // STORAGE",
          detail: "Immutable compressed blobs, trees, and commits keyed by hash.",
          x: 295,
          y: 120,
          highlight: true,
        },
        {
          id: "dag",
          label: "COMMIT DAG & MERGE",
          layer: "03 // GRAPH",
          detail: "Branch refs, detached HEAD, 3-way merge & conflict markers.",
          x: 520,
          y: 120,
        },
        {
          id: "gc",
          label: "DIFF, STASH & GC",
          layer: "04 // MAINTENANCE",
          detail: "Reclaims unreachable objects after reachability traversal.",
          x: 725,
          y: 120,
        },
      ],
      edges: [
        { from: "worktree", to: "obj", label: "SHA-256 + zlib" },
        { from: "obj", to: "dag", label: "Commit Refs" },
        { from: "dag", to: "gc", label: "Mark & Sweep" },
      ],
    },
    marginAnnotation: {
      code: "M.06",
      note: "Validated with 25+ integration tests covering branching, three-way merge conflicts, stash, and garbage collection.",
    },
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featured);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
