import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/features/portfolio/components/section-heading";
import type { PostListItemView } from "@/features/portfolio/types";

export function BlogPreviewSection({ posts }: { posts: PostListItemView[] }) {
  return (
    <section id="blog" className="section-shell py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Blog"
          title="Complex things, made practical."
          description="Short notes and deeper essays on frontend, architecture, and product engineering."
        />
        <Link
          href="/blog"
          className={buttonVariants({
            variant: "outline",
            className: "mb-10 w-full md:w-auto",
          })}
        >
          Semua tulisan
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="group">
            <Card className="h-full bg-card/72 p-5 transition-colors group-hover:border-primary/35">
              <div className="mb-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag.slug} variant="cool">
                    {tag.name}
                  </Badge>
                ))}
              </div>
              <h3 className="text-xl font-semibold tracking-normal group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                {post.excerpt}
              </p>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" aria-hidden />
                {post.readingMinutes} menit baca
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
