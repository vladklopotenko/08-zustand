import type { Metadata } from "next";
import { makeMetadata } from "@/lib/metadata";
import Link from "next/link";
import css from "./Home.module.css";
export const metadata: Metadata = makeMetadata(
  "404 - Page not found | NoteHub",
  "The page you are looking for does not exist.",
  "/not-found",
);
export default function NotFound() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>404 - Page not found</h1>
        <p className={css.description}>
          Sorry, the page you are looking for does not exist.
        </p>
        <Link href="/">Go home</Link>
      </div>
    </main>
  );
}
