export interface ToolboxCluster {
  code: string;
  title: string;
  annotation: string;
  items: Array<{
    name: string;
    context: string;
  }>;
}

export const TOOLBOX_SECTION = {
  folio: "06",
  heading: "TOOLS ARE JUST EXTENSIONS.",
  subtitle:
    "No progress bars. No arbitrary percentages. Just the languages, engines, and platforms actively used to ship and investigate systems.",
  clusters: [
    {
      code: "01 / LANG",
      title: "LANGUAGES",
      annotation: "From high-level data orchestration to low-level systems primitives.",
      items: [
        { name: "Python", context: "ETL, FastAPI backends, ML & AI workflows" },
        { name: "SQL", context: "Analytical modeling, FinOps queries, semantic views" },
        { name: "JavaScript", context: "Web interfaces & interactive tooling" },
        { name: "TypeScript", context: "Type-safe frontend & Next.js systems" },
        { name: "C++", context: "Custom VCS engine (C++17), SHA-256 & DAG internals" },
        { name: "Rust", context: "Systems & archive extraction tooling (Unpackr)" },
      ],
    },
    {
      code: "02 / DATA",
      title: "DATA ENGINEERING",
      annotation: "Medallion lakehouses, schema drift resilience, and governed metrics.",
      items: [
        { name: "PySpark", context: "Distributed ETL, joins, partitioning & Z-Ordering" },
        { name: "Databricks", context: "Lakehouse compute & pipeline orchestration" },
        { name: "Apache Spark", context: "Large-scale workload tuning & caching" },
        { name: "Delta Lake", context: "ACID storage & Bronze-Silver-Gold layers" },
        { name: "ETL", context: "Ingestion, transformation & data quality gates" },
        { name: "Data Pipelines", context: "Automated, observable end-to-end flows" },
        { name: "Tableau", context: "Executive dashboards & KPI anomaly tracking" },
        { name: "Power BI", context: "Operational BI reporting & semantic datasets" },
      ],
    },
    {
      code: "03 / CLOUD",
      title: "CLOUD & PLATFORMS",
      annotation: "Enterprise data estates and native warehouse applications.",
      items: [
        { name: "Azure", context: "ADF & ADLS Gen2 cloud data platforms" },
        { name: "AWS", context: "SageMaker & Bedrock ecosystem" },
        { name: "Snowflake", context: "Native Apps, usage analytics & FinOps" },
      ],
    },
    {
      code: "04 / AI+ML",
      title: "AI & ML",
      annotation: "Grounded reasoning, retrieval, and computer vision representations.",
      items: [
        { name: "LLMs", context: "Local & cloud model orchestration, NL-to-analytics" },
        { name: "RAG", context: "Context-grounded retrieval & ChromaDB" },
        { name: "Embeddings", context: "Text & DINOv2 Vision Transformer vectors" },
        { name: "Computer Vision", context: "OpenCV & DINOv2 deduplication pipelines" },
        { name: "Semantic Search", context: "Similarity matching & hybrid rules" },
        { name: "PyTorch / TensorFlow", context: "Model experimentation & inference" },
        { name: "Scikit-Learn", context: "Classical ML, clustering & evaluation pipelines" },
        { name: "LangChain", context: "Structured chains, tool calling & retrieval flows" },
      ],
    },
    {
      code: "05 / DEV",
      title: "DEVELOPMENT",
      annotation: "Interfaces, APIs, containers, and reproducible delivery.",
      items: [
        { name: "FastAPI", context: "Async APIs & WebSocket backends" },
        { name: "REST APIs", context: "Typed service contracts & integration endpoints" },
        { name: "PostgreSQL", context: "Relational modeling, indexing & analytical SQL" },
        { name: "MongoDB", context: "Document storage for flexible application schemas" },
        { name: "Streamlit", context: "Snowflake-native & analytical interfaces" },
        { name: "React / Next.js", context: "Interactive web applications" },
        { name: "Docker", context: "Containerized services & local parity" },
        { name: "Git", context: "Version control & branching workflows" },
        { name: "CI/CD & Linux", context: "Automated builds, CLI & OS tooling" },
      ],
    },
  ] satisfies ToolboxCluster[],
};
