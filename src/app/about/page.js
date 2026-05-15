import styles from "../page.module.css";
import Link from "next/link";
import { GitHub, Youtube, MessageCircle, Terminal } from "react-feather";


export default function AboutPage() {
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
        <h1 className={styles.introduction}>Hello I am Griphcode.</h1>
        
        <p className={styles.introduction}>Many people online may know me as Griphcode but my real name is Rafael. I focus a lot on web development but I am moving away from web development for a while and will only be focusing on systems development. I have good experience with Rust and Javascript but i wanna continue building my knowledge in systems development so ill mostly work with Rust. I am currently studying Computer Science in Sweden.</p>


        <hr></hr>
        
        <h1 className={styles.introduction}>Contact me</h1>

        <h1 className={styles.contact}>Email: griphcode@icloud.com</h1>
        <h1 className={styles.contact}>Discord: Griphcode</h1>

      </main>
      <footer className={styles.footer}>

        
        
       <a target="_blank" rel="noopener noreferrer" href="https://github.com/GriphcodeDev"><GitHub/> GitHub</a>
       <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@griphcode"><Youtube/> Youtube</a>
       <a target="_blank" rel="noopener noreferrer" href="https://discord.gg/yAzmXgvfWe"><MessageCircle/> Discord</a>
        
       <p>x</p>

        <div className="copyright">
       <p>© 2026 Griphcode. All rights reserved</p>
       </div>
      </footer>
      
    </div>
  );
}
