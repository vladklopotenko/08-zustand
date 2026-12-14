"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "@/lib/api";
import Link from "next/link";
import type { Note } from "@/types/note";
import css from "./NoteList.module.css";
interface NoteListProps {
  notes: Note[];
}
export default function NoteList({ notes }: NoteListProps) {
  const queryClient = useQueryClient();
  const deletion = useMutation({
    mutationFn: deleteNote,
    onSuccess: async (_, id) => {
      queryClient.removeQueries({ queryKey: ["note", id], exact: true });
      await queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  return (
    <>
      {deletion.isError && (
        <p role="alert">Could not delete the note. {deletion.error.message}</p>
      )}
      <ul className={css.list}>
        {notes.map((note) => (
          <li className={css.listItem} key={note.id}>
            <h2 className={css.title}>{note.title}</h2>
            <p className={css.content}>{note.content}</p>
            <div className={css.footer}>
              <span className={css.tag}>{note.tag}</span>
              <Link
                href={"/notes/" + encodeURIComponent(note.id)}
                className={css.link}
              >
                View details
              </Link>
              <button
                className={css.button}
                type="button"
                disabled={deletion.isPending}
                onClick={() => deletion.mutate(note.id)}
              >
                {deletion.isPending && deletion.variables === note.id
                  ? "Deleting…"
                  : "Delete"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
