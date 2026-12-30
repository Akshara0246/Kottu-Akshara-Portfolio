import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send, User } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactField, type ContactInput } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";
import { links, profile } from "@/lib/site";

import { IconTile, Reveal, Section } from "./primitives";

const empty: ContactInput = { fullName: "", email: "", subject: "", message: "" };

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const external = href?.startsWith("http");
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
      <IconTile>{icon}</IconTile>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan">{label}</p>
        {href ? (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="block truncate font-medium text-foreground transition-colors hover:text-violet"
          >
            {value}
          </a>
        ) : (
          <p className="font-medium text-foreground">{value}</p>
        )}
      </div>
    </li>
  );
}

export function Contact() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");

  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: (data: ContactInput) => send({ data }),
    onSuccess: (result) => {
      if (result.ok) {
        setStatus("sent");
        setValues(empty);
      } else setStatus("failed");
    },
    onError: () => setStatus("failed"),
  });

  const set = (field: ContactField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[field];
      return next;
    });
    if (status !== "idle") setStatus("idle");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setStatus("idle");
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as ContactField;
        if (!next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  const field = (name: ContactField) => ({
    id: `contact-${name}`,
    value: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className:
      "border-input bg-background/50 text-foreground focus-visible:ring-2 aria-invalid:border-destructive",
  });
  const error = (name: ContactField) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  return (
    <Section
      id="contact"
      eyebrow="Have an opportunity or an interesting project? Let's talk!"
      title="Let's Connect"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="glass h-full rounded-3xl p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-foreground">Contact Information</h3>
            <ul className="mt-6 space-y-5">
              <InfoRow icon={<User />} label="Name" value={profile.name} />
              <InfoRow icon={<MapPin />} label="Location" value={profile.location} />
              <InfoRow
                icon={<Mail />}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <InfoRow
                icon={<Phone />}
                label="Phone"
                value={profile.phone}
                href={profile.phoneHref}
              />
              {links.linkedin ? (
                <InfoRow
                  icon={<FaLinkedinIn />}
                  label="LinkedIn"
                  value={links.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                  href={links.linkedin}
                />
              ) : null}
              {links.github ? (
                <InfoRow
                  icon={<FaGithub />}
                  label="GitHub"
                  value={links.github.replace(/^https?:\/\/(www\.)?/, "")}
                  href={links.github}
                />
              ) : null}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="contact-fullName" className="mb-2 block text-foreground">
                  Full Name
                </Label>
                <Input
                  {...field("fullName")}
                  autoComplete="name"
                  maxLength={100}
                  onChange={(e) => set("fullName", e.target.value)}
                  className={`h-11 ${field("fullName").className}`}
                />
                {error("fullName")}
              </div>
              <div>
                <Label htmlFor="contact-email" className="mb-2 block text-foreground">
                  Email Address
                </Label>
                <Input
                  {...field("email")}
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  onChange={(e) => set("email", e.target.value)}
                  className={`h-11 ${field("email").className}`}
                />
                {error("email")}
              </div>
            </div>
            <div className="mt-5">
              <Label htmlFor="contact-subject" className="mb-2 block text-foreground">
                Subject
              </Label>
              <Input
                {...field("subject")}
                maxLength={150}
                onChange={(e) => set("subject", e.target.value)}
                className={`h-11 ${field("subject").className}`}
              />
              {error("subject")}
            </div>
            <div className="mt-5">
              <Label htmlFor="contact-message" className="mb-2 block text-foreground">
                Message
              </Label>
              <Textarea
                {...field("message")}
                rows={6}
                maxLength={2000}
                onChange={(e) => set("message", e.target.value)}
              />
              {error("message")}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button type="submit" variant="hero" size="xl" disabled={mutation.isPending}>
                {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
                {mutation.isPending ? "Sending…" : "Send Message"}
              </Button>
              <div role="status" aria-live="polite" className="min-w-0 text-sm">
                {status === "sent" ? (
                  <p className="flex items-center gap-2 text-cyan">
                    <CheckCircle2 className="size-4 shrink-0" /> Thank you! Your message has been
                    sent.
                  </p>
                ) : null}
                {status === "failed" ? (
                  <p className="flex items-center gap-2 text-destructive">
                    <AlertCircle className="size-4 shrink-0" /> Your message could not be sent.
                    Please try again or email me directly.
                  </p>
                ) : null}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
