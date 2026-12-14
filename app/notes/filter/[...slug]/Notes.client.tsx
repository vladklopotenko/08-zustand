"use client";
import { useState } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import NoteList from "@/components/NoteList/NoteList";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { deleteNote } from "@/lib/api";
import { notesQuery } from "@/lib/queries";
import type { NoteTag } from "@/types/note";
import css from "./NotesPage.module.css";
interface NotesClientProps {
  tag?: NoteTag;
}
export default function NotesClient({ tag }: NotesClientProps) {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const pathname = usePathname();
  const debounce = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, 350);
  const client = useQueryClient();
  const { data, isPending, isError, error } = useQuery({
    ...notesQuery({ page, search, tag }),
    placeholderData: keepPreviousData,
  });
  const deletion = useMutation({
    mutationFn: deleteNote,
    onSuccess: async (_, id) => {
      client.removeQueries({ queryKey: ["note", id] });
      if (data?.notes.length === 1 && page > 1) setPage(page - 1);
      await client.invalidateQueries({ queryKey: ["notes"] });
    },
  });
  return (
    <main className={css.app}>
      <header className={css.toolbar}>
        <SearchBox
          value={searchInput}
          onChange={(value) => {
            setSearchInput(value);
            debounce(value);
          }}
        />
        {data && (
          <Pagination
            page={page}
            totalPages={data.totalPages}
            onChange={setPage}
          />
        )}
        <Link
          className={css.button}
          href="/notes/action/create"
          onClick={() => {
            sessionStorage.setItem("notehub-create-return", pathname);
          }}
        >
          Create note +
        </Link>
      </header>
      {isPending && <p role="status">Loading, please wait...</p>}
      {isError && (
        <p role="alert">Could not fetch the list of notes. {error.message}</p>
      )}
      {deletion.isError && (
        <p role="alert">Could not delete the note. {deletion.error.message}</p>
      )}
      {data && data.notes.length > 0 && (
        <NoteList
          notes={data.notes}
          onDelete={deletion.mutate}
          deletingId={deletion.isPending ? deletion.variables : undefined}
        />
      )}
      {data?.notes.length === 0 && <p>No notes found.</p>}
    </main>
  );
}
