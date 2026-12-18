export interface JourneyMilestone {
  id: string;
  index: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  kind: "EDUCATION" | "INTERNSHIP" | "FULL-TIME";
  isPlaceholder?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const JOURNEY_SECTION: {
  folio: string;
  heading: string;
  subtitle: string;
  milestones: JourneyMilestone[];
} = {
  folio: "05",
  heading: "A SERIES OF ITERATIONS.",
  subtitle:
    "Academic foundations, product experimentation, and production engineering — ordered as a progression of questions that kept getting more interesting.",
  milestones: [
    {
      id: "plaksha",
      index: "ITR.01",
      organization: "Plaksha University",
      role: "B.Tech — Computer Science & Artificial Intelligence",
      period: "2022 – 05/2026",
      location: "Mohali, India",
      kind: "EDUCATION",
      isPlaceholder: false,
      summary:
        "Undergraduate studies in computer science, machine learning, and systems engineering — building the mathematical and software foundation behind later data and AI work.",
      highlights: [
        "CGPA: 8.47 / 10 (Class of 05/2026).",
        "Built systems-level and AI projects spanning custom version control (C++17), local LLM desktop tooling, and storage engines (Rust).",
      ],
      tags: ["CS & AI", "Systems", "Machine Learning", "Algorithms"],
    },
    {
      id: "makemytrip",
      index: "ITR.02",
      organization: "MakeMyTrip",
      role: "Product Analyst Intern",
      period: "06/2025 – 07/2025",
      location: "India",
      kind: "INTERNSHIP",
      isPlaceholder: false,
      summary:
        "Investigated user behavior across Desktop PWA and SEO/SEM funnels while applying computer vision embeddings to travel inventory quality and ad-tech workflows.",
      highlights: [
        "Performed customer segmentation, root cause analysis, and behavioral analytics to spot conversion bottlenecks and drop-off patterns.",
        "Built dashboards tracking campaign performance, booking trends, and search anomalies.",
        "Developed a computer vision hotel deduplication pipeline using DINOv2 Vision Transformer embeddings, semantic similarity search, and rule-based matching.",
      ],
      tags: ["Product Analytics", "DINOv2", "Computer Vision", "SQL"],
    },
    {
      id: "nagarro-trainee",
      index: "ITR.03",
      organization: "Nagarro Software",
      role: "Associate Engineer Trainee — Data Engineering",
      period: "01/2026 – 08/2026",
      location: "India",
      kind: "FULL-TIME",
      isPlaceholder: false,
      summary:
        "Built and deployed an end-to-end cloud data platform on Azure using Medallion Architecture (Bronze-Silver-Gold) with PySpark, Databricks, and Delta Lake.",
      highlights: [
        "Integrated Azure Data Factory (ADF), ADLS Gen2, Databricks, and Delta Lake for scalable analytics workloads.",
        "Developed PySpark ETL and feature engineering pipelines handling schema drift, missing data scenarios, and automated ingestion.",
        "Optimized Spark workloads via partitioning, caching, broadcast joins, and Z-Ordering with monitoring, logging, and data quality checks.",
      ],
      tags: ["Azure", "Databricks", "PySpark", "Delta Lake"],
    },
    {
      id: "nagarro-associate",
      index: "ITR.04",
      organization: "Nagarro Software",
      role: "Associate Engineer — Data & AI Systems",
      period: "09/2026 – Present",
      location: "India",
      kind: "FULL-TIME",
      isPlaceholder: false,
      summary:
        "Working across enterprise data platforms, governed semantic layers, natural-language AI analytics, and Snowflake Native FinOps tooling.",
      highlights: [
        "Contributed to an end-to-end supply chain analytics platform spanning ETL pipelines, a governed semantic layer of business metrics, and an AI analyst.",
        "Developed a Snowflake Native FinOps application providing visibility into compute, storage, and query-level spend directly inside the Snowflake account.",
      ],
      tags: ["Snowflake", "Semantic Layer", "AI Analyst", "FinOps"],
    },
  ],
};
