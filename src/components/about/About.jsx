import styles from "./page.module.css";

export default function About() {
  return (
    <section className={styles.about}>
      <div className={styles.visual}>
        <div className={styles.panel}>
          <span>OKD Studio</span>
          <p>Material thinking for branded spaces.</p>
        </div>
      </div>

      <div className={styles.content}>
        <p className={styles.kicker}>About OKD</p>

        <h2>
          We don’t decorate offices.
          <br />
          We design environments
          people remember.
        </h2>

        <p className={styles.text}>
          OKD brings together spatial design, brand identity, production and
          installation to create office environments with presence, precision and
          a clear visual language.
        </p>

        <div className={styles.stats}>
          <div>
            <strong>01</strong>
            <span>Concept & Design</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Materials & Production</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Installation Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
}