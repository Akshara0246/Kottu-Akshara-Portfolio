import { CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { projects } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Reveal, Section, Tag } from "./primitives";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Turning Ideas into Real-World Applications"
      title="Featured Projects"
    >
      <div className="space-y-10">
        {projects.map((p, i) => (
          <Reveal key={p.title}>
            <article className="glass gradient-border group grid overflow-hidden rounded-3xl lg:grid-cols-2">
              <div
                className={cn(
                  "relative min-h-60 overflow-hidden sm:min-h-72",
                  i % 2 === 1 && "lg:order-2",
                )}
              >
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  width={1536}
                  height={960}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-border bg-background/75 px-3 py-1.5 text-xs font-semibold text-cyan backdrop-blur-md">
                  {p.badge}
                </span>
              </div>

              <div className="p-6 sm:p-9">
                <h3 className="text-2xl font-bold text-foreground">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s}>
                      <Tag>{s}</Tag>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-cyan">
                  Key Features
                </h4>
                <ul className="mt-3 grid gap-x-4 gap-y-2 text-sm text-muted-foreground sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-violet" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <p className="bg-brand-soft mt-6 flex gap-3 rounded-2xl border border-border p-4 text-sm leading-relaxed text-foreground/90">
                  <Sparkles className="mt-0.5 size-4 shrink-0 text-cyan" />
                  {p.highlight}
                </p>

                {p.liveUrl || p.githubUrl ? (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.liveUrl ? (
                      <Button asChild variant="hero" size="xl">
                        <a href={p.liveUrl} target="_blank" rel="noreferrer">
                          View Project <ExternalLink />
                        </a>
                      </Button>
                    ) : null}
                    {p.githubUrl ? (
                      <Button asChild variant="glass" size="xl">
                        <a href={p.githubUrl} target="_blank" rel="noreferrer">
                          <FaGithub /> GitHub
                        </a>
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
