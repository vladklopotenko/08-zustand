import type { Metadata } from "next";
import { cache } from "react";
import { makeMetadata } from "@/lib/metadata";
import { fetchNoteById } from "@/lib/api";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { noteQuery } from "@/lib/queries";
import NoteDetailsClient from "./NoteDetails.client";
const getServerNote = cache(fetchNoteById);
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const path = "/notes/" + encodeURIComponent(id);
  try {
    const note = await getServerNote(id);
    return makeMetadata(
      note.title + " | NoteHub",
      note.content.trim().slice(0, 150) || "Read this note in NoteHub.",
      path,
    );
  } catch {
    return makeMetadata(
      "Note details | NoteHub",
      "Read an individual note in NoteHub.",
      path,
    );
  }
}
export const dynamic = "force-dynamic";
export default async function NoteDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = new QueryClient();
  await client.prefetchQuery({
    ...noteQuery(id),
    queryFn: () => getServerNote(id),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NoteDetailsClient id={id} />
    </HydrationBoundary>
  );
}
