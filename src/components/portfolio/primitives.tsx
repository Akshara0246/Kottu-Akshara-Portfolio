import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative px-5 py-20 sm:px-8 md:py-28", className)}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center md:mb-16">
          {eyebrow ? (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">{title}</h2>
          <div className="bg-brand mx-auto mt-5 h-1 w-16 rounded-full" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function IconTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "bg-brand-soft flex size-12 shrink-0 items-center justify-center rounded-xl border border-border text-violet [&_svg]:size-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground/90">
      {children}
    </span>
  );
}
