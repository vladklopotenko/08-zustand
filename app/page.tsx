import css from "./Home.module.css";
export default function Home() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Welcome to NoteHub</h1>
        <p className={css.description}>
          NoteHub is a simple and efficient application for managing personal
          notes. It helps you keep your thoughts organized and accessible in one
          place.
        </p>
        <p className={css.description}>
          Create, browse, and quickly search your notes in a clean, responsive
          workspace.
        </p>
      </div>
    </main>
  );
}
