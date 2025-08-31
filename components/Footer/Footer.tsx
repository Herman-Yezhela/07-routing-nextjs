import css from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Herman Yezhela</p>
          <p>
            Contact us:
            <a href="mailto:student@notehub.app"> germanegela@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
