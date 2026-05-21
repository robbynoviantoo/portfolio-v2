import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness, FileText, Inbox } from "lucide-react";

import { Card } from "@/components/ui/card";
import {
  ExperienceStudioForm,
  PostStudioForm,
} from "@/features/studio/components/studio-forms";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getStudioMetrics() {
  try {
    const [posts, experiences, messages] = await Promise.all([
      prisma.post.count(),
      prisma.workExperience.count(),
      prisma.contactMessage.count({ where: { status: "NEW" } }),
    ]);

    return { posts, experiences, messages };
  } catch {
    return { posts: 0, experiences: 0, messages: 0 };
  }
}

export default async function StudioPage() {
  const metrics = await getStudioMetrics();

  return (
    <main className="min-h-screen bg-muted/35 px-4 py-8">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Home
        </Link>

        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Studio
          </p>
          <h1 className="text-4xl font-semibold tracking-normal">
            Content management
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Kelola tulisan, pengalaman kerja, dan pesan masuk dari satu tempat.
          </p>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card className="flex items-center gap-4 p-5">
            <FileText className="h-5 w-5 text-primary" aria-hidden />
            <div>
              <p className="text-2xl font-semibold">{metrics.posts}</p>
              <p className="text-sm text-muted-foreground">Posts</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4 p-5">
            <BriefcaseBusiness className="h-5 w-5 text-primary" aria-hidden />
            <div>
              <p className="text-2xl font-semibold">{metrics.experiences}</p>
              <p className="text-sm text-muted-foreground">Experiences</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4 p-5">
            <Inbox className="h-5 w-5 text-primary" aria-hidden />
            <div>
              <p className="text-2xl font-semibold">{metrics.messages}</p>
              <p className="text-sm text-muted-foreground">New messages</p>
            </div>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="mb-5 text-xl font-semibold tracking-normal">
              Artikel tips & trik
            </h2>
            <PostStudioForm />
          </Card>
          <Card className="p-5">
            <h2 className="mb-5 text-xl font-semibold tracking-normal">
              Pengalaman kerja
            </h2>
            <ExperienceStudioForm />
          </Card>
        </div>
      </div>
    </main>
  );
}
