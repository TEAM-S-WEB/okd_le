import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.bgShapeOne}></div>
        <div className={styles.bgShapeTwo}></div>

        <div className={styles.heroContent}>
          <span className={styles.label}>OKD / Office Design & Production</span>

          <h1>
            Designing the
            <br />
            Future of Workspaces
          </h1>

          <p>
            High-end office wall design, branded environments, production files,
            signage and installation-ready concepts for modern companies.
          </p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.primaryBtn}>
              Explore Projects
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              Start a Concept
            </a>
          </div>
        </div>

        <div className={styles.visualCard}>
          <div className={styles.cardTop}></div>
          <div className={styles.cardLine}></div>
          <div className={styles.cardCircle}></div>
          <div className={styles.cardText}>2030 Workplace Identity</div>
        </div>
      </section>
    </main>
  );
}