import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { BackToTop, CustomCursor, Footer, Loader, ScrollProgress } from "@/components/portfolio/Chrome";
import { Contact } from "@/components/portfolio/Contact";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import {
  About,
  Achievements,
  Certifications,
  Education,
  Experience,
  Skills,
} from "@/components/portfolio/Sections";

const title = "Kottu Akshara | Python Developer & Software Developer Portfolio";
const description =
  "Explore the portfolio of Kottu Akshara, a Computer Science Engineering student skilled in Python, Django, MySQL, and web development.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
