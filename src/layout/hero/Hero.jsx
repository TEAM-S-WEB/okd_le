"use client";

import styles from "./page.module.css";
import Link from "next/link";
import Navbar from "@/layout/navbar/Navbar";
import Image from "next/image";
import Reveal from "@/components/animation/Reveal";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <Image
          src="/images/okd-hero.png"
          alt="OKD office design and production"
          fill
          priority
          className={styles.bgImg}
        />
        <div className={styles.overlay} />
      </div>

      <Navbar />

      <div className={styles.container}>
        <Reveal>
          <p className={styles.kicker}>OKD / Office Design & Production</p>

          <h1 className={styles.title}>
            Branded walls
            <br />
            for modern
            <br />
            workspaces
          </h1>

          <p className={styles.subtitle}>
            High-end office wall design, production, signage and installation
            for branded work environments.
          </p>

          <div className={styles.ctas}>
            <Link href="/projects" className={styles.primaryBtn}>
              View Projects
            </Link>

            <Link href="/contact" className={styles.secondaryBtn}>
              Start a Project
            </Link>
          </div>
        </Reveal>

        <div className={styles.floatingCard}>
          <span>Featured Project</span>
          <strong>Amdocs / 3D Wall Design</strong>
        </div>

       
      </div>
    </section>
  );
}