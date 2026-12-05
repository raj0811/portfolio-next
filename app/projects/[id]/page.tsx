import { notFound } from "next/navigation";
import CaseStudy from "@/Components/CaseStudy";
import { projects } from "@/app/portfolio-data";

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  return { title: projects.find((project) => project.id === id)?.title };
}

export default async function Page({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const entry = projects.find((project) => project.id === id);
  if (!entry) notFound();
  return <CaseStudy entry={entry} />;
}
