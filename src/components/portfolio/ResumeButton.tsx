import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { links } from "@/lib/site";

export function ResumeButton({ variant = "glass" }: { variant?: "glass" | "hero" }) {
  if (links.resume) {
    return (
      <Button asChild variant={variant} size="xl">
        <a href={links.resume} download="Kottu-Akshara-Resume.pdf" target="_blank" rel="noreferrer">
          <Download /> Download Resume
        </a>
      </Button>
    );
  }
  return (
    <Button
      variant={variant}
      size="xl"
      onClick={() => toast("Resume isn't uploaded yet", { description: "It will be available here soon." })}
    >
      <Download /> Download Resume
    </Button>
  );
}
