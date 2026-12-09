import type { Metadata } from "next";
export const description =
  "Create, organize, and find your notes with NoteHub.";
const domain =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NEXT_PUBLIC_VERCEL_URL
    ? "https://" + process.env.NEXT_PUBLIC_VERCEL_URL
    : "http://localhost:3000");
export const metadataBase = new URL(domain);
const image = "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg";
export function makeMetadata(
  title: string,
  summary: string,
  path: string,
): Metadata {
  const url = new URL(path, metadataBase);
  return {
    title,
    description: summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: summary,
      url,
      images: [{ url: image, alt: "NoteHub" }],
      siteName: "NoteHub",
      type: "website",
    },
  };
}
