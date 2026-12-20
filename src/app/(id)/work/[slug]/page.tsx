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
  if (!project) return { title: "Proyek tidak ditemukan" };
  const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: project.name + " — Arya Septian Anggara" };
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: "/work/" + project.slug, languages: { id: "/work/" + project.slug, en: "/en/work/" + project.slug } },
    openGraph: { title: project.name + " — Arya Septian Anggara", description: project.summary, type: "article", images: [ogImage] },
    twitter: { card: "summary_large_image", title: project.name + " — Arya Septian Anggara", description: project.summary, images: ["/opengraph-image"] }
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} locale="id" />;
}
