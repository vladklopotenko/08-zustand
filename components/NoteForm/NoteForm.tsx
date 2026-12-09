"use client";
import { useEffect, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "@/lib/api";
import { isNoteTag, noteTags } from "@/types/note";
import { useNoteStore } from "@/lib/store/noteStore";
import css from "./NoteForm.module.css";

export default function NoteForm() {
  const draft = useNoteStore((state) => state.draft);
  const setDraft = useNoteStore((state) => state.setDraft);
  const clearDraft = useNoteStore((state) => state.clearDraft);
  const [validation, setValidation] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const router = useRouter();
  const client = useQueryClient();
  useEffect(() => {
    let active = true;
    void Promise.resolve(useNoteStore.persist.rehydrate()).finally(() => {
      if (active) setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);
  function returnToNotes() {
    try {
      if (
        document.referrer &&
        new URL(document.referrer).origin === location.origin
      ) {
        router.back();
        return;
      }
    } catch {
      /* A direct visit has no reliable return route. */
    }
    const stored = sessionStorage.getItem("notehub-create-return");
    if (stored?.startsWith("/notes/filter/") || stored === "/notes")
      router.replace(stored);
    else router.replace("/notes/filter/all");
  }
  const mutation = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      clearDraft();
      await client.invalidateQueries({ queryKey: ["notes"] });
      returnToNotes();
    },
  });
  function updateDraft(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.currentTarget;
    if (name === "tag" && isNoteTag(value)) setDraft({ ...draft, tag: value });
    if (name === "title" || name === "content")
      setDraft({ ...draft, [name]: value });
  }
  async function formAction(data: FormData) {
    setValidation("");
    const title = String(data.get("title") ?? "").trim();
    const content = String(data.get("content") ?? "");
    const tag = String(data.get("tag") ?? "");
    if (
      title.length < 3 ||
      title.length > 50 ||
      content.length > 500 ||
      !isNoteTag(tag)
    ) {
      setValidation(
        "Use a title of 3–50 characters, content up to 500 characters, and a valid tag.",
      );
      return;
    }
    try {
      await mutation.mutateAsync({ title, content, tag });
    } catch {
      /* Keep the draft and display the API error. */
    }
  }
  return (
    <form className={css.form} action={formAction}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          className={css.input}
          value={draft.title}
          onChange={updateDraft}
          required
          minLength={3}
          maxLength={50}
          disabled={!hydrated}
        />
      </div>
      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          className={css.textarea}
          rows={8}
          value={draft.content}
          onChange={updateDraft}
          maxLength={500}
          disabled={!hydrated}
        />
      </div>
      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          value={draft.tag}
          onChange={updateDraft}
          disabled={!hydrated}
        >
          {noteTags.map((tag) => (
            <option key={tag}>{tag}</option>
          ))}
        </select>
      </div>
      {validation && (
        <p className={css.error} role="alert">
          {validation}
        </p>
      )}
      {mutation.isError && (
        <p className={css.error} role="alert">
          Could not create the note. {mutation.error.message}
        </p>
      )}
      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={returnToNotes}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={css.submitButton}
          disabled={!hydrated || mutation.isPending}
        >
          {mutation.isPending ? "Creating…" : "Create note"}
        </button>
      </div>
    </form>
  );
}
