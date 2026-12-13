import { ImageResponse } from "next/og";
import { seo, site } from "@/app/portfolio-data";

export const alt = `${seo.name} – ${seo.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: seo.themeColor, color: "#f4f5f7", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, background: "#94baff", color: seo.themeColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 700 }}>{site.logo}</div>
          <div style={{ fontSize: 28, color: "#9aa3b2" }}>{seo.og.host}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{seo.name}</div>
          <div style={{ fontSize: 44, color: "#94baff" }}>{seo.og.tagline}</div>
          <div style={{ fontSize: 30, color: "#c3c9d4" }}>{seo.og.subline}</div>
        </div>
        <div style={{ fontSize: 26, color: "#9aa3b2" }}>{seo.og.place}</div>
      </div>
    ),
    size,
  );
}
