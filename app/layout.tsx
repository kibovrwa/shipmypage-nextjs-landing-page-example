import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Northstar CRM - Pipeline Clarity for Small Sales Teams",
    template: "%s | Northstar CRM",
  },
  description:
    "A focused landing page example generated for a fictional CRM product. Built with Next.js, editable source, and SEO-ready metadata.",
  openGraph: {
    title: "Northstar CRM - Pipeline Clarity for Small Sales Teams",
    description:
      "See how a ShipMyPage-style exported landing page can be structured as a clean Next.js project.",
    url: siteUrl,
    siteName: "Northstar CRM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Northstar CRM - Pipeline Clarity for Small Sales Teams",
    description:
      "A public, sanitized Next.js landing page example for evaluating source-code export quality.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
