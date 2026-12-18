import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { CaseStudyView } from "@/components/CaseStudyView";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

const COVER_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  wide: { width: 1248, height: 832 },
  editorial: { width: 1248, height: 832 },
  portrait: { width: 864, height: 1152 },
  square: { width: 1024, height: 1024 },
};

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  const canonicalPath = `/work/${project.slug}/`;
  const description = project.cardSummary ?? project.shortDescription;
  const socialTitle = `${project.number} ${project.title} — THE UNFINISHED`;
  const dims = COVER_IMAGE_DIMENSIONS[project.aspectRatio] ?? {
    width: 1200,
    height: 630,
  };
  const imageAlt = project.altText ?? project.coverCaption;

  return {
    title: `${project.number} ${project.title}`,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalPath,
      type: "article",
      siteName: "THE UNFINISHED",
      locale: "en_IN",
      ...(project.lastUpdated ? { modifiedTime: project.lastUpdated } : {}),
      images: [
        {
          url: project.coverImage,
          width: dims.width,
          height: dims.height,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [project.coverImage],
    },
  };
}

export default async function WorkCaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const project = PROJECTS[idx];
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <CaseStudyView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
