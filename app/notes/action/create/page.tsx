import { makeMetadata } from "@/lib/metadata";
import NoteForm from "@/components/NoteForm/NoteForm";
import css from "./CreateNote.module.css";
export const metadata = makeMetadata(
  "Create note | NoteHub",
  "Create a new note with NoteHub.",
  "/notes/action/create",
);
export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
