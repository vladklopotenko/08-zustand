import type { Metadata } from "next";
import { makeMetadata } from "@/lib/metadata";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { notesQuery } from "@/lib/queries";
import { isNoteTag } from "@/types/note";
import NotesClient from "./Notes.client";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0] ?? "all";
  const label = filter === "all" ? "All notes" : filter + " notes";
  return makeMetadata(
    label + " | NoteHub",
    "Browse " + label.toLowerCase() + " in NoteHub.",
    "/notes/filter/" + encodeURIComponent(filter),
  );
}
export const dynamic = "force-dynamic";
export default async function FilteredNotes({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const filter = slug[0];
  if (slug.length !== 1 || (filter !== "all" && !isNoteTag(filter))) notFound();
  const tag = isNoteTag(filter) ? filter : undefined;
  const client = new QueryClient();
  await client.prefetchQuery(notesQuery({ tag }));
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient tag={tag} key={filter} />
    </HydrationBoundary>
  );
}
