import { notFound } from "next/navigation";
import CaseStudy from "@/Components/CaseStudy";
import { projects } from "@/app/portfolio-data";

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return { title: projects.find((project) => project.id === slug)?.title };
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const entry = projects.find((project) => project.id === slug);
  if (!entry) notFound();
  return <CaseStudy entry={entry} />;
}
