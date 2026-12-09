import axios from "axios";
import type { NewNote, Note, NoteTag } from "@/types/note";
export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
  tag?: NoteTag;
  signal?: AbortSignal;
}
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_NOTEHUB_API_URL ||
    "https://notehub-public.goit.study/api",
  timeout: 9000,
});
function authorization() {
  const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
  if (!token)
    throw new Error("Configure NEXT_PUBLIC_NOTEHUB_TOKEN to access NoteHub.");
  return { Authorization: "Bearer " + token };
}
export async function fetchNotes({
  page = 1,
  perPage = 12,
  search,
  tag,
  signal,
}: FetchNotesParams = {}): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      ...(search ? { search } : {}),
      ...(tag ? { tag } : {}),
    },
    signal,
    headers: authorization(),
  });
  return data;
}
export async function fetchNoteById(
  id: string,
  signal?: AbortSignal,
): Promise<Note> {
  const { data } = await api.get<Note>("/notes/" + encodeURIComponent(id), {
    signal,
    headers: authorization(),
  });
  return data;
}
export async function createNote(note: NewNote): Promise<Note> {
  const { data } = await api.post<Note>("/notes", note, {
    headers: authorization(),
  });
  return data;
}
export async function deleteNote(id: string): Promise<Note> {
  const { data } = await api.delete<Note>("/notes/" + encodeURIComponent(id), {
    headers: authorization(),
  });
  return data;
}
