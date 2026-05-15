import styles from "../page.module.css";
import Link from "next/link";
import GitHubUpdates from "../components/github-updates";
import { GitHub, Youtube, MessageCircle } from "react-feather";

export const revalidate = 300;

export default function UpdatesPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.links}>
          <Link href="/">[Home]</Link>
          <Link href="/projects">[Projects]</Link>
          <Link href="/about">[About]</Link>
          <Link href="/updates">[Updates]</Link>
          <a target="_blank" rel="noopener noreferrer" href="https://blog.griphcode.dev">[Blog]</a>
        </div>
      </header>

      <main className={styles.main}>
        <h1>Git Updates</h1>
        <GitHubUpdates />
      </main>

      <footer className={styles.footer}>
        <a target="_blank" rel="noopener noreferrer" href="https://github.com/GriphcodeDev"><GitHub /> GitHub</a>
        <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@griphcode"><Youtube /> Youtube</a>
        <a target="_blank" rel="noopener noreferrer" href="https://discord.gg/yAzmXgvfWe"><MessageCircle /> Discord</a>

        <p>x</p>

        <div className="copyright">
          <p>© 2026 Griphcode. All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}
