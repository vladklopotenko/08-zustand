"use client";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { noteQuery } from "@/lib/queries";
import Modal from "@/components/Modal/Modal";
import css from "./NotePreview.module.css";
interface NotePreviewProps {
  id: string;
}
export default function NotePreview({ id }: NotePreviewProps) {
  const router = useRouter();
  const close = useCallback(() => router.back(), [router]);
  const { data: note, isPending, error } = useQuery({
    ...noteQuery(id),
    refetchOnMount: false,
  });
  return (
    <Modal onClose={close} title="Note preview">
      <div className={css.container}>
        <button type="button" className={css.backBtn} onClick={close}>
          Back
        </button>
        {isPending && <p role="status">Loading, please wait...</p>}
        {error && (
          <p role="alert">Could not fetch note details. {error.message}</p>
        )}
        {!isPending && !error && !note && <p>No note found.</p>}
        {note && (
          <article className={css.item}>
            <header className={css.header}>
              <h2>{note.title}</h2>
            </header>
            <p className={css.tag}>{note.tag}</p>
            <p className={css.content}>{note.content}</p>
            <p className={css.date}>
              Created:{" "}
              <time dateTime={note.createdAt}>
                {new Date(note.createdAt).toLocaleDateString("en-GB", {
                  timeZone: "UTC",
                })}
              </time>
            </p>
          </article>
        )}
      </div>
    </Modal>
  );
}
