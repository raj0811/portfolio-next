import type { Metadata } from "next";
import HomePage from "@/Components/home/HomePage";
import { home } from "@/app/portfolio-data";

export const metadata: Metadata = {
  title: { absolute: home.meta.title },
  description: home.meta.description,
};

export default function Home() {
  return (
    <>
      <noscript>
        <style>{".hello-loader{display:none}.rb-home .rv,.rb-home .split .w>span,.rb-home .hero h1 .line>span{opacity:1;transform:none}"}</style>
      </noscript>
      <HomePage />
    </>
  );
}
