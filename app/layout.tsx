import type { Metadata } from "next";
import Navbar from "@/Components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Raj Barmaiya – Backend Software Development Engineer",
    template: "%s – Raj Barmaiya",
  },
  description: "Portfolio of Raj Barmaiya, a Mumbai-based backend engineer building payments, APIs, microservices and e-commerce systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
