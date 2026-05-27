import styles from "./page.module.css";
import Link from "next/link";

export default function ContactCta() {
  return (
    <section className={styles.ctaSection} id="contact">
      <div className={styles.inner}>
        <p className={styles.kicker}>Start a Project</p>

        <h2>
          Ready to transform
          <br />
          your workspace?
        </h2>

        <p className={styles.text}>
          Let’s create a branded office environment with a clear concept,
          premium materials and precise execution.
        </p>

        <div className={styles.actions}>
          <Link href="/contact" className={styles.primaryBtn}>
            Start a Project
          </Link>

          <a href="mailto:info@okd.co.il" className={styles.secondaryBtn}>
            info@okd.co.il
          </a>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.logo}>OKD</div>

        <div className={styles.footerLinks}>
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <p>© OKD. Office Design & Production.</p>
      </footer>
    </section>
  );
}