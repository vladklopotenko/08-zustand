"use client";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { noteQuery } from "@/lib/queries";
import css from "./NoteDetails.module.css";
export default function NoteDetailsClient({
  id: explicitId,
}: { id?: string } = {}) {
  const params = useParams<{ id: string }>();
  const id = explicitId ?? params.id;
  const {
    data: note,
    isLoading,
    error,
  } = useQuery({ 
    ...noteQuery(id ?? ""),
    enabled: Boolean(id),
    refetchOnMount: false,
   });
  if (isLoading) return <p role="status">Loading, please wait...</p>;
  if (error)
    return <p role="alert">Could not fetch note details. {error.message}</p>;
  if (!note) return <p>No note found.</p>;
  return (
    <main className={css.container}>
      <div className={css.item}>
        <div className={css.header}>
          <h2>{note.title}</h2>
        </div>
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
      </div>
    </main>
  );
}
