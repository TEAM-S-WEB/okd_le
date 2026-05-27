import styles from "./page.module.css";

const services = [
  {
    number: "01",
    title: "Planning",
    text: "We study the space, brand, materials and user experience before every design move.",
  },
  {
    number: "02",
    title: "Design",
    text: "Architectural wall graphics, branded environments, signage, 3D elements and visual concepts.",
  },
  {
    number: "03",
    title: "Production",
    text: "Production-ready files, material definition, print, vinyl, CNC, acrylic, metal and 3D details.",
  },
  {
    number: "04",
    title: "Execution",
    text: "Precise installation, finishing, coordination and a full end-to-end process.",
  },
];

export default function Services() {
  return (
    <section className={styles.services}>
      <div className={styles.videoBlock}>
        <div className={styles.videoWrapper}>
          <video className={styles.video} autoPlay muted loop playsInline>
            <source src="/videos/video-service.mp4" type="video/mp4" />
          </video>

          <div className={styles.videoOverlay}>
            <span>OKD Studio</span>
            <p>Design. Production. Execution.</p>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <p className={styles.kicker}>Our Services</p>

        <h2>
          From idea
          <br />
          to installation.
        </h2>

        <div className={styles.grid}>
          {services.map((item) => (
            <article className={styles.card} key={item.title}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
