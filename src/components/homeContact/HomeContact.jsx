import styles from "./page.module.css";

export default function HomeContact() {
  return (
    <section className={styles.contact}>
      <div className={styles.content}>
        <p className={styles.kicker}>Start Your Project</p>

        <h2>
          Have a wall,
          <br />
          space or idea?
        </h2>

        <p>
          Tell us what you need — concept, wall design, production files,
          signage or full execution.
        </p>
      </div>

      <form className={styles.form}>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <textarea rows="4" placeholder="Tell us about your project" />
        <button type="submit">Send Inquiry</button>
      </form>
    </section>
  );
}