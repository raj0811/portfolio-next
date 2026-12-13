import type { Metadata } from "next";
import HomePage from "@/Components/home/HomePage";
import { home } from "@/app/portfolio-data";
import { structuredData } from "@/app/seo";

export const metadata: Metadata = {
  title: { absolute: home.meta.title },
  description: home.meta.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD built from our own static data; "<" is escaped so the payload cannot close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
      />
      <noscript>
        <style>{".hello-loader{display:none}.rb-home .rv,.rb-home .split .w>span,.rb-home .hero h1 .line>span{opacity:1;transform:none}"}</style>
      </noscript>
      <HomePage />
    </>
  );
}
