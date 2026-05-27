import Hero from "@/layout/hero/Hero";
import styles from "./page.module.css";
import { services } from "@/data/siteContent";
import Projects from "@/components/projects/Projects";
import Services from "@/components/services/Services";
import Process from "@/components/process/Process";
import About from "@/components/about/About";
import ContactCta from "@/components/contactCta/ContactCta";
import HomeContact from "@/components/homeContact/HomeContact";

export default function HomePage() {
  return (
    <>
     <Hero />
        <Services />
        <Projects />
     <Process />
        <About />
        <HomeContact />
        <ContactCta />
    </>
  );
}