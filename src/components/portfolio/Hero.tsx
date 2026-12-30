import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { SiDjango, SiJavascript, SiMysql, SiPython, SiReact } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { profile } from "@/lib/site";

import { ResumeButton } from "./ResumeButton";
import { SocialLinks } from "./SocialLinks";

function TypingRoles() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const role = profile.roles[index % profile.roles.length] ?? "";
  const still = reduce === true || paused;

  useEffect(() => {
    if (still) return;
    let delay = deleting ? 40 : 85;
    if (!deleting && text === role) delay = 1500;
    const timer = setTimeout(() => {
      if (!deleting && text === role) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % profile.roles.length);
      } else setText(role.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, role, still]);

  return (
    <div className="flex min-h-9 items-center gap-3">
      <p className="text-lg font-medium text-cyan sm:text-xl" aria-live="off">
        <span className="sr-only">{profile.roles.join(", ")}</span>
        <span aria-hidden="true">
          {still ? role : text}
          {still ? null : <span className="animate-blink ml-0.5 text-violet">|</span>}
        </span>
      </p>
      {reduce ? null : (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play typing animation" : "Pause typing animation"}
          className="flex size-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-violet/60 hover:text-foreground"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        </button>
      )}
    </div>
  );
}

const techIcons: { Icon: IconType; label: string; className: string; delay: number }[] = [
  { Icon: SiReact, label: "React", className: "left-1/2 -top-3 -translate-x-1/2", delay: 0 },
  { Icon: SiPython, label: "Python", className: "left-0 top-[18%]", delay: 0.6 },
  { Icon: SiDjango, label: "Django", className: "right-0 top-[18%]", delay: 1.2 },
  { Icon: SiJavascript, label: "JavaScript", className: "left-[2%] bottom-[2%] sm:bottom-[14%]", delay: 1.8 },
  { Icon: SiMysql, label: "MySQL", className: "right-[2%] bottom-[2%] sm:bottom-[14%]", delay: 2.4 },
];

const infoCards = [
  { label: "Python Developer", className: "-left-3 top-[63%] sm:-left-10 sm:top-[46%]", delay: 0.3 },
  { label: "CSE Student", className: "-right-3 top-[63%] sm:-right-8 sm:top-[50%]", delay: 1 },
  { label: "Problem Solver", className: "left-1/2 -bottom-6 -translate-x-1/2 sm:-bottom-4", delay: 1.7 },
];

function Portrait() {
  return (
    <div className="relative mx-auto size-72 sm:size-96">
      <div className="bg-brand absolute inset-10 rounded-full opacity-40 blur-3xl" />
      <div className="absolute inset-10 sm:inset-12">
        <div className="bg-brand animate-spin-slow absolute inset-0 rounded-full" />
        <motion.div
          className="absolute inset-[5px] flex items-center justify-center overflow-hidden rounded-full bg-background"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 1 }}
        >
          <div className="bg-brand-soft absolute inset-0" />
          <span
            role="img"
            aria-label="Kottu Akshara monogram"
            className="text-gradient font-display relative text-6xl font-extrabold sm:text-8xl"
          >
            KA
          </span>
        </motion.div>
      </div>

      {techIcons.map(({ Icon, label, className, delay }) => (
        <div key={label} className={`absolute ${className}`}>
          <motion.div
            title={label}
            className="flex size-12 items-center justify-center rounded-2xl border border-border bg-surface/80 text-cyan shadow-glow backdrop-blur-md sm:size-14"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
          >
            <Icon className="size-6 sm:size-7" aria-label={label} />
          </motion.div>
        </div>
      ))}

      {infoCards.map(({ label, className, delay }) => (
        <div key={label} className={`absolute ${className}`}>
          <motion.div
            className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface/85 px-3.5 py-2 text-xs font-semibold text-foreground backdrop-blur-md"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
          >
            <span className="bg-brand size-2 rounded-full" />
            {label}
          </motion.div>
        </div>
      ))}
    </div>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.9 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const { scrollY } = useScroll();
  const blobA = useTransform(scrollY, [0, 800], [0, 160]);
  const blobB = useTransform(scrollY, [0, 800], [0, -120]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          style={{ y: blobA }}
          className="absolute -left-32 top-10 size-[28rem] rounded-full bg-primary/25 blur-[120px]"
        />
        <motion.div
          style={{ y: blobB }}
          className="absolute -right-24 bottom-0 size-[26rem] rounded-full bg-cyan/15 blur-[120px]"
        />
        <div className="absolute left-1/2 top-1/3 size-72 -translate-x-1/2 rounded-full bg-violet/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-semibold tracking-[0.25em] text-cyan backdrop-blur-md"
          >
            <span className="bg-brand size-1.5 rounded-full" />
            HELLO, I'M
          </motion.p>
          <motion.h1
            variants={item}
            className="text-5xl font-extrabold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl"
          >
            Kottu <span className="text-gradient animate-gradient">Akshara</span>
          </motion.h1>
          <motion.p
            variants={item}
            className="font-display mt-4 text-xl font-semibold text-foreground/90 sm:text-2xl"
          >
            {profile.title}
          </motion.p>
          <motion.div variants={item} className="mt-2">
            <TypingRoles />
          </motion.div>
          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {profile.intro}
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <Button asChild variant="hero" size="xl">
              <a href="#projects">
                Explore My Work <ArrowRight />
              </a>
            </Button>
            <ResumeButton />
          </motion.div>
          <motion.div variants={item} className="mt-8">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  );
}
