import type { Metadata } from "next";
import { ExternalLink, GitBranch } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getProjects } from "@/features/portfolio/queries";

export const metadata: Metadata = {
  title: "Projects",
  description: "Daftar project dan case study.",
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="site-grid min-h-screen pt-28">
      <section className="section-shell py-16">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Projects
          </p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-6xl">
            Work with context, not just screenshots.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            A focused archive of projects, product decisions, and engineering
            choices behind each build.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden bg-card/72">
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
                  <div className="flex h-full items-center justify-center">
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.slug}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <Badge variant={project.featured ? "warm" : "neutral"}>
                  {project.status}
                </Badge>
                <h2 className="mt-4 text-2xl font-semibold tracking-normal">
                  {project.title}
                </h2>
                <p className="mt-4 leading-7 text-muted-foreground">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <Badge key={technology.slug} variant="neutral">
                      {technology.name}
                    </Badge>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden />
                      Live
                    </a>
                  ) : null}
                  {project.repositoryUrl ? (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      <GitBranch className="h-4 w-4" aria-hidden />
                      Repo
                    </a>
                  ) : null}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
