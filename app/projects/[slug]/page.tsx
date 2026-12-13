import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/seo";
import CaseStudy from "@/Components/CaseStudy";
import { projects } from "@/app/portfolio-data";

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const entry = projects.find((project) => project.id === slug);
  return pageMetadata({ title: entry?.title, description: entry ? `${entry.tagline ?? entry.about} A project by Raj Barmaiya.` : undefined, path: `/projects/${slug}` });
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const entry = projects.find((project) => project.id === slug);
  if (!entry) notFound();
  return <CaseStudy entry={entry} />;
}
