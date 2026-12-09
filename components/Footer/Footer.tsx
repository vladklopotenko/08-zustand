import css from "./Footer.module.css";
export default function Footer() {
  return (
    <footer className={css.footer}>
      <div>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Vladyslav Klopotenko</p>
          <p>
            <a href="https://github.com/vladklopotenko">Developer contact</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
