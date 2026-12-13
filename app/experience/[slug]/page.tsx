import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/seo";
import CaseStudy from "@/Components/CaseStudy";
import { GlassDestination } from "@/Components/GlassTransition";
import { experience } from "@/app/portfolio-data";

export function generateStaticParams() {
  return experience.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: PageProps<"/experience/[slug]">) {
  const { slug } = await params;
  const entry = experience.find((role) => role.id === slug);
  return pageMetadata({ title: entry ? `${entry.title} at ${entry.company}` : undefined, description: entry?.summary ?? entry?.intro ?? entry?.about, path: `/experience/${slug}` });
}

export default async function Page({ params }: PageProps<"/experience/[slug]">) {
  const { slug } = await params;
  const entry = experience.find((role) => role.id === slug);
  if (!entry) notFound();
  return <><CaseStudy entry={entry} /><GlassDestination href={`/experience/${slug}`} /></>;
}
