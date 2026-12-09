import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { noteQuery } from "@/lib/queries";
import NotePreview from "@/components/NotePreview/NotePreview";
export const dynamic = "force-dynamic";
export default async function InterceptedNote({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = new QueryClient();
  await client.prefetchQuery(noteQuery(id));
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotePreview id={id} />
    </HydrationBoundary>
  );
}
