import { motion } from "framer-motion";
import {
  Award,
  BrainCircuit,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  GraduationCap,
  Layers,
  MessageCircle,
  Shuffle,
  Trophy,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { FaJava } from "react-icons/fa";
import { SiCss, SiDjango, SiGit, SiGithub, SiHtml5, SiJavascript, SiMysql, SiPython } from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

import {
  aboutParagraphs,
  achievements,
  certifications,
  education,
  experience,
} from "@/lib/site";

import { IconTile, Reveal, Section, Tag } from "./primitives";
import { ResumeButton } from "./ResumeButton";

const highlights = [
  { icon: <GraduationCap />, label: "Education", value: "B.Tech Computer Science Engineering" },
  { icon: <Code2 />, label: "Programming", value: "Python & Java Basics" },
  { icon: <Layers />, label: "Development", value: "Django & Web Technologies" },
  { icon: <Briefcase />, label: "Experience", value: "Data Science Internship" },
];

export function About() {
  return (
    <Section id="about" eyebrow="Get to Know Me" title="About Me">
      <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {aboutParagraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="pt-3">
            <ResumeButton variant="hero" />
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.08}>
              <div className="glass h-full rounded-2xl p-5 hover:-translate-y-1">
                <IconTile>{h.icon}</IconTile>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-cyan">
                  {h.label}
                </p>
                <p className="font-display mt-1 font-semibold text-foreground">{h.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Academic Journey" title="My Education">
      <ol className="relative mx-auto max-w-3xl">
        <div className="absolute bottom-2 left-6 top-2 w-px bg-linear-to-b from-primary via-violet to-cyan opacity-60" />
        {education.map((e, i) => (
          <li key={e.institution} className="relative pb-8 pl-16 last:pb-0 sm:pl-20">
            <Reveal delay={i * 0.1}>
              <div className="bg-brand absolute left-0 top-1 flex size-12 items-center justify-center rounded-full text-primary-foreground shadow-glow">
                <GraduationCap className="size-5" />
              </div>
              <div className="glass rounded-2xl p-6 hover:-translate-y-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan">
                    <CalendarDays className="size-4" /> {e.duration}
                  </span>
                  <span className="bg-brand rounded-full px-3 py-1 text-xs font-bold text-primary-foreground">
                    {e.score}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground sm:text-xl">
                  {e.qualification}
                </h3>
                <p className="mt-1 text-muted-foreground">{e.institution}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="My Journey into the Industry" title="Professional Experience">
      <Reveal className="mx-auto max-w-4xl">
        <article className="glass gradient-border rounded-3xl p-6 sm:p-9">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 sm:gap-5">
            <IconTile className="size-14">
              <Briefcase />
            </IconTile>
            <div className="min-w-0">
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                {experience.role}
              </h3>
              <p className="mt-1 flex items-center gap-2 text-muted-foreground">
                <Building2 className="size-4 shrink-0 text-violet" /> {experience.company}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">
                <CalendarDays className="size-3.5" /> {experience.duration}
              </span>
            </div>
          </div>
          <ul className="mt-7 space-y-3">
            {experience.points.map((p) => (
              <li key={p} className="flex gap-3 text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-violet" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <motion.ul
            className="mt-7 flex flex-wrap gap-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          >
            {experience.tags.map((t) => (
              <motion.li
                key={t}
                variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
                whileHover={{ y: -3 }}
              >
                <Tag>{t}</Tag>
              </motion.li>
            ))}
          </motion.ul>
        </article>
      </Reveal>
    </Section>
  );
}

const skillGroups: { title: string; items: { name: string; icon: ReactNode }[] }[] = [
  {
    title: "Programming Languages",
    items: [
      { name: "Python", icon: <SiPython /> },
      { name: "Java (Basics)", icon: <FaJava /> },
    ],
  },
  {
    title: "Web Technologies",
    items: [
      { name: "HTML", icon: <SiHtml5 /> },
      { name: "CSS", icon: <SiCss /> },
      { name: "JavaScript", icon: <SiJavascript /> },
    ],
  },
  { title: "Frameworks", items: [{ name: "Django", icon: <SiDjango /> }] },
  { title: "API", items: [{ name: "REST APIs", icon: <TbApi /> }] },
  { title: "Database", items: [{ name: "MySQL", icon: <SiMysql /> }] },
  {
    title: "Development Tools",
    items: [
      { name: "Visual Studio Code", icon: <VscVscode /> },
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
    ],
  },
  {
    title: "Soft Skills",
    items: [
      { name: "Communication", icon: <MessageCircle /> },
      { name: "Teamwork", icon: <Users /> },
      { name: "Adaptability", icon: <Shuffle /> },
      { name: "Time Management", icon: <Clock /> },
    ],
  },
];

export function Skills() {
  return (
    <Section id="skills" eyebrow="Technologies I Work With" title="My Technical Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal
            key={g.title}
            delay={(i % 3) * 0.08}
            className={g.title === "Soft Skills" ? "sm:col-span-2 lg:col-span-3" : ""}
          >
            <div className="glass gradient-border h-full rounded-2xl p-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan">
                {g.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-3">
                {g.items.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-violet/60 [&_svg]:size-5 [&_svg]:text-violet"
                  >
                    {s.icon}
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Continuous Learning and Skill Development"
      title="Certifications"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div className="glass flex h-full flex-col rounded-2xl p-6 hover:-translate-y-1.5">
              <IconTile>
                <Award />
              </IconTile>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-foreground">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Issued by <span className="font-semibold text-cyan">{c.issuer}</span>
              </p>
              {c.url ? (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet hover:text-foreground"
                >
                  View Certificate <ExternalLink className="size-4" />
                </a>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Milestones" title="Achievements & Recognition">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.1}>
            <div className="glass gradient-border bg-brand-soft relative h-full overflow-hidden rounded-3xl p-7 hover:-translate-y-1.5">
              <div className="absolute -right-10 -top-10 size-36 rounded-full bg-primary/25 blur-3xl" />
              <div className="bg-brand relative flex size-14 items-center justify-center rounded-2xl text-primary-foreground shadow-glow">
                {a.kind === "trophy" ? (
                  <Trophy className="size-7" />
                ) : (
                  <BrainCircuit className="size-7" />
                )}
              </div>
              <h3 className="relative mt-5 text-xl font-semibold text-foreground">{a.title}</h3>
              <p className="relative mt-3 leading-relaxed text-muted-foreground">{a.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
