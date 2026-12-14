import type { Metadata } from "next";
import { metadataBase } from "@/lib/metadata";
import NoteForm from "@/components/NoteForm/NoteForm";
import css from "./CreateNote.module.css";
const title = "Create note | NoteHub";
const description = "Create a new note with NoteHub.";
const url = new URL("/notes/action/create", metadataBase);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        alt: "NoteHub",
      },
    ],
    siteName: "NoteHub",
    type: "website",
  },
};
export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
