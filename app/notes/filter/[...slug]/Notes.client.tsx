"use client";
import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import NoteList from "@/components/NoteList/NoteList";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const { data, isPending, isError, error, isPlaceholderData } = useQuery({
    ...notesQuery({ page, search, tag }),
    placeholderData: keepPreviousData,
  });
  const lastPage = Math.max(1, data?.totalPages ?? 1);
  useEffect(() => {
    if (data && !isPlaceholderData && page > lastPage) setPage(lastPage);
  }, [data, isPlaceholderData, lastPage, page]);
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
      {data && data.notes.length > 0 && <NoteList notes={data.notes} />}
      {data?.notes.length === 0 && <p>No notes found.</p>}
    </main>
  );
}
