import { queryOptions } from "@tanstack/react-query";
import { fetchNotes, fetchNoteById, type FetchNotesParams } from "@/lib/api";
export function notesQuery({
  page = 1,
  search = "",
  tag,
}: FetchNotesParams = {}) {
  return queryOptions({
    queryKey: ["notes", { page, search, tag }],
    queryFn: ({ signal }) => fetchNotes({ page, search, tag, signal }),
    staleTime: 60_000,
    retry: false,
  });
}
export function noteQuery(id: string) {
  return queryOptions({
    queryKey: ["note", id],
    queryFn: ({ signal }) => fetchNoteById(id, signal),
    staleTime: 60_000,
    retry: false,
  });
}
