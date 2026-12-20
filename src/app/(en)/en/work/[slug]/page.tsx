import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/project-detail";
import { projectBySlug, projects } from "@/content/projects";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.en.summary,
    alternates: { canonical: "/en/work/" + project.slug, languages: { id: "/work/" + project.slug, en: "/en/work/" + project.slug } },
    openGraph: { title: project.name + " — Arya Septian Anggara", description: project.en.summary, type: "article", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: project.name + " — Arya Septian Anggara" }] },
    twitter: { card: "summary_large_image", title: project.name + " — Arya Septian Anggara", description: project.en.summary, images: ["/opengraph-image"] }
  };
}

export default async function EnglishProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} locale="en" />;
}
