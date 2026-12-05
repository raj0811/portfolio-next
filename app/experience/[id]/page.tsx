import { notFound } from "next/navigation";
import CaseStudy from "@/Components/CaseStudy";
import { experience } from "@/app/portfolio-data";

export function generateStaticParams() {
  return experience.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/experience/[id]">) {
  const { id } = await params;
  return { title: experience.find((role) => role.id === id)?.title };
}

export default async function Page({ params }: PageProps<"/experience/[id]">) {
  const { id } = await params;
  const entry = experience.find((role) => role.id === id);
  if (!entry) notFound();
  return <CaseStudy entry={entry} />;
}
