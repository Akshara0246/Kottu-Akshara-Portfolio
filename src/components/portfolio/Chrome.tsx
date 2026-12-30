import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { profile } from "@/lib/site";

import { SocialLinks } from "./SocialLinks";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="bg-brand fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
    />
  );
}

export function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 800);
    return () => clearTimeout(timer);
  }, []);
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-label="Loading"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-background"
        >
          <p className="font-display text-5xl font-extrabold text-foreground">
            AK<span className="text-gradient">.</span>
          </p>
          <div className="h-1 w-40 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="bg-brand h-full w-full origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

// Soft ring that trails the pointer; desktop (mouse) only, the normal cursor stays visible.
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target instanceof Element ? e.target : null;
      setHovering(Boolean(target?.closest("a, button, input, textarea")));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[70]"
    >
      <motion.div
        animate={{ scale: hovering ? 1.7 : 1, opacity: hovering ? 0.9 : 0.55 }}
        transition={{ duration: 0.2 }}
        className="-ml-4 -mt-4 size-8 rounded-full border border-violet bg-primary/10"
      />
    </motion.div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show ? (
        <motion.a
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ y: -4 }}
          className="bg-brand fixed bottom-6 right-6 z-50 flex size-12 items-center justify-center rounded-full text-primary-foreground shadow-glow"
        >
          <ArrowUp className="size-5" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center">
        <a href="#home" className="font-display text-3xl font-extrabold text-foreground">
          AK<span className="text-gradient">.</span>
        </a>
        <p className="text-gradient font-display text-lg font-semibold">{profile.tagline}</p>
        <SocialLinks />
        <p className="text-sm text-muted-foreground">
          Designed &amp; Developed by <span className="text-foreground">Kottu Akshara</span>
        </p>
        <p className="text-xs text-muted-foreground">© 2026 Kottu Akshara. All rights reserved.</p>
      </div>
    </footer>
  );
}
