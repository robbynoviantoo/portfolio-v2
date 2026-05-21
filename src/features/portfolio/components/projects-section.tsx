import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/features/portfolio/components/section-heading";
import type { ProjectView } from "@/features/portfolio/types";

export function ProjectsSection({ projects }: { projects: ProjectView[] }) {
  return (
    <section id="projects" className="border-y border-border bg-muted/35 py-24">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work with a clear product angle."
            description="A few builds that show how I think about interface, systems, and delivery."
          />
          <Link
            href="/projects"
            className={buttonVariants({
              variant: "outline",
              className: "mb-10 w-full md:w-auto",
            })}
          >
            Semua project
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="overflow-hidden bg-card/72 transition-colors hover:border-primary/35"
            >
              <div className="aspect-[16/9] border-b border-border bg-secondary/60">
                {project.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.imageUrl}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center site-grid">
                    <span className="rounded-lg border border-border bg-background/80 px-4 py-2 font-mono text-xs text-muted-foreground">
                      {project.slug}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <Badge variant={project.featured ? "warm" : "neutral"}>
                    {project.status}
                  </Badge>
                  <div className="flex gap-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Live
                      </a>
                    ) : null}
                    {project.repositoryUrl ? (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Repo
                      </a>
                    ) : null}
                  </div>
                </div>
                <h3 className="text-xl font-semibold tracking-normal">
                  {project.title}
                </h3>
                <p className="mt-3 leading-7 text-muted-foreground">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <Badge key={technology.slug} variant="neutral">
                      {technology.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
