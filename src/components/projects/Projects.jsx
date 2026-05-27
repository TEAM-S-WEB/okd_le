import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/animation/Reveal";

const projects = [
  {
    title: "GeoEdge",
    category: "Office Branding / 3D Wall",
    image: "/images/projects/geoedge.png",
  },
  {
    title: "Amdocs",
    category: "Branded Workspace",
    image: "/images/projects/amdocs.png",
  },
  {
    title: "SuperPlay",
    category: "Creative Office Graphics",
    image: "/images/projects/superplay.png",
  },
  {
    title: "Palo Alto",
    category: "Corporate Wall Design",
    image: "/images/projects/paloalto.png",
  },
];

export default function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <div className={styles.header}>
        <p className={styles.kicker}>Selected Projects</p>

        <h2>
          Spaces designed
          <br />
          to be remembered.
        </h2>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <Reveal key={project.title} className={styles.revealItem}>
            <Link href="/projects" className={styles.card}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                className={styles.image}
              />

              <div className={styles.overlay} />

              <div className={styles.info}>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}