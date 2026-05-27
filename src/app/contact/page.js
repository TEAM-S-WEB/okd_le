import styles from "./page.module.css";
import Navbar from "@/layout/navbar/Navbar";

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <Navbar />

      <section className={styles.hero}>
        <div className={styles.left}>
          <p className={styles.kicker}>Contact OKD</p>

          <h1>
            Let’s design
            <br />
            your next space.
          </h1>

          <p className={styles.text}>
            Tell us about your office, brand, wall design or production needs.
            We’ll help turn it into a clear concept and a finished space.
          </p>

          <div className={styles.details}>
            <a href="mailto:info@okd.co.il">info@okd.co.il</a>
            <a href="tel:+972000000000">+972 00 000 0000</a>
          </div>
        </div>

        <form className={styles.form}>
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>

          <label>
            Email
            <input type="email" placeholder="Your email" />
          </label>

          <label>
            Company
            <input type="text" placeholder="Company name" />
          </label>

          <label>
            Project Details
            <textarea placeholder="Tell us about your project" rows="5" />
          </label>

          <button type="submit">Send Inquiry</button>
        </form>
      </section>
    </main>
  );
}