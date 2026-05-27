"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";
// import logo from "/images/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.navbar}>
     <Link href="/" className={styles.logo}>
  <Image
    src="/images/logo.png"
    alt="OKD"
    width={50}
    height={30}
    priority
  />
</Link>

      <nav className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}>
        <Link href="/" className={styles.navLink}>
          Home
        </Link>
        <Link href="/about" className={styles.navLink}>
          About
        </Link>
        <Link href="/services" className={styles.navLink}>
          Services
        </Link>
        <Link href="/projects" className={styles.navLink}>
          Projects
        </Link>
        <Link href="/contact" className={styles.contactBtn}>
          Contact
        </Link>
      </nav>

      <button
        className={`${styles.hamburger} ${menuOpen ? styles.active : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation"
      >
        <span />
        <span />
      </button>
    </header>
  );
}
