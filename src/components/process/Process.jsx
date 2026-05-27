import styles from "./page.module.css";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "We study the space, brand, walls, materials and user flow.",
  },
  {
    number: "02",
    title: "Concept",
    text: "We create a visual direction with wall design, materials and spatial identity.",
  },
  {
    number: "03",
    title: "Production",
    text: "We prepare files, materials, print, vinyl, CNC, signage and 3D elements.",
  },
  {
    number: "04",
    title: "Installation",
    text: "We coordinate and execute the final installation with precise finishing.",
  },
];

export default function Process() {
  return (
    <section className={styles.process}>
      <div className={styles.header}>
        <p className={styles.kicker}>Our Process</p>
        <h2>
          A clear path
          <br />
          from vision to space.
        </h2>
      </div>

      <div className={styles.steps}>
        {steps.map((step) => (
          <article className={styles.step} key={step.title}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}