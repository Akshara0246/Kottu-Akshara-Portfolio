import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { links, profile } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SocialLinks({ className }: { className?: string }) {
  const items = [
    links.linkedin ? { href: links.linkedin, label: "LinkedIn", icon: <FaLinkedinIn /> } : null,
    links.github ? { href: links.github, label: "GitHub", icon: <FaGithub /> } : null,
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail /> },
  ].filter((item) => item !== null);

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          aria-label={item.label}
          {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          className="flex size-11 items-center justify-center rounded-full border border-border bg-surface/60 text-muted-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet/60 hover:text-foreground hover:shadow-glow [&_svg]:size-[18px]"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
