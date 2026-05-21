import { BriefcaseBusiness, Code2, Mail, type LucideIcon } from "lucide-react";

import type { SocialLinkView } from "@/features/portfolio/types";

const iconMap: Record<string, LucideIcon> = {
  github: Code2,
  linkedin: BriefcaseBusiness,
  mail: Mail,
};

export function SocialIcons({ links }: { links: SocialLinkView[] }) {
  return (
    <div className="flex items-center gap-3">
      {links.map((link) => {
        const Icon = iconMap[link.icon] ?? Mail;

        return (
          <a
            key={link.href}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            aria-label={link.label}
            title={link.label}
          >
            <Icon className="h-4 w-4" aria-hidden />
          </a>
        );
      })}
    </div>
  );
}
