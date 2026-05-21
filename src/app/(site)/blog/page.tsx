import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getPublishedPosts } from "@/features/portfolio/queries";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tips, trik, dan catatan engineering.",
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <main className="site-grid min-h-screen pt-28">
      <section className="section-shell py-16">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Blog
          </p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-6xl">
            Tips dan catatan yang bisa langsung dipakai.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Tulisan tentang frontend, backend, workflow, dan keputusan teknis
            yang sering muncul saat membangun produk web.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group">
              <Card className="h-full p-5 transition-colors group-hover:border-primary/40">
                <div className="mb-6 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag.slug} variant="cool">
                      {tag.name}
                    </Badge>
                  ))}
                </div>
                <h2 className="text-2xl font-semibold tracking-normal group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="mt-4 leading-7 text-muted-foreground">{post.excerpt}</p>
                <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" aria-hidden />
                  {post.readingMinutes} menit baca
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
