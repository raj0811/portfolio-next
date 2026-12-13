import type { Metadata } from "next";
import { contact, experience, projects, seo } from "@/app/portfolio-data";

/** Per-page metadata with a self-referencing canonical and matching Open Graph / Twitter text. */
export function pageMetadata({ title, description, path }: { title?: string; description?: string; path: string }): Metadata {
  const ogTitle = title ? `${title} – ${seo.name}` : undefined;
  // A page-level openGraph object replaces the inherited one, so the shared card image is restated here.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${seo.name} – ${seo.jobTitle}` }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: seo.siteName, locale: seo.locale, url: path, title: ogTitle, description, images },
    twitter: { card: "summary_large_image", title: ogTitle, description, images },
  };
}

const personId = `${seo.url}/#person`;
const websiteId = `${seo.url}/#website`;

/** schema.org graph: ties the name "Raj Barmaiya" to this site and to the LinkedIn/GitHub profiles. */
export function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: seo.name,
        givenName: seo.givenName,
        familyName: seo.familyName,
        alternateName: seo.alternateNames,
        url: `${seo.url}/`,
        image: `${seo.url}/opengraph-image`,
        email: `mailto:${contact.email}`,
        jobTitle: seo.jobTitle,
        description: seo.description,
        worksFor: { "@type": "Organization", ...seo.worksFor },
        address: { "@type": "PostalAddress", addressLocality: seo.city, addressRegion: seo.region, addressCountry: seo.country },
        knowsAbout: seo.knowsAbout,
        sameAs: seo.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${seo.url}/`,
        name: seo.siteName,
        alternateName: seo.name,
        description: seo.description,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
        author: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${seo.url}/#profilepage`,
        url: `${seo.url}/`,
        name: `${seo.name} – ${seo.jobTitle}`,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
      },
    ],
  };
}

/** Every indexable route, used by the sitemap. */
export const indexableRoutes = [
  { path: "/", priority: 1 },
  { path: "/resume", priority: 0.9 },
  { path: "/fintech", priority: 0.8 },
  { path: "/devops", priority: 0.8 },
  { path: "/ai-agents", priority: 0.7 },
  { path: "/mistakes", priority: 0.7 },
  ...experience.map(({ id }) => ({ path: `/experience/${id}`, priority: 0.8 })),
  ...projects.map(({ id }) => ({ path: `/projects/${id}`, priority: 0.7 })),
];
