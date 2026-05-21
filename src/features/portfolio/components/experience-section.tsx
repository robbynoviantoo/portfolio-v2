import { CalendarDays, ExternalLink, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/features/portfolio/components/section-heading";
import type { ExperienceView } from "@/features/portfolio/types";
import { formatDateRange } from "@/lib/utils";

export function ExperienceSection({
  experiences,
}: {
  experiences: ExperienceView[];
}) {
  return (
    <section id="work" className="section-shell py-24">
      <SectionHeading
        eyebrow="Experience"
        title="Work shaped by product clarity and engineering craft."
        description="Selected roles and collaborations where I turn fuzzy requirements into practical, maintainable systems."
      />

      <div className="grid gap-4">
        {experiences.map((experience) => (
          <Card
            key={experience.id}
            className="grid gap-6 bg-card/72 p-5 transition-colors hover:border-primary/35 lg:grid-cols-[0.72fr_1.28fr]"
          >
            <div>
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-primary">
                    {experience.company}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-normal">
                    {experience.role}
                  </h3>
                </div>
                {experience.websiteUrl ? (
                  <a
                    href={experience.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-primary"
                    aria-label={`${experience.company} website`}
                    title={`${experience.company} website`}
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                ) : null}
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" aria-hidden />
                  {formatDateRange(experience.startDate, experience.endDate)}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden />
                  {experience.location}
                  {experience.isRemote ? " - Remote" : ""}
                </p>
              </div>
            </div>

            <div>
              <p className="leading-7 text-muted-foreground">{experience.summary}</p>
              {experience.highlights.length ? (
                <ul className="mt-5 grid gap-3 text-sm leading-6 text-foreground">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight.content} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{highlight.content}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-5 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <Badge key={technology.slug} variant="neutral">
                    {technology.name}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
