import "server-only";

import { prisma } from "@/lib/prisma";
import { fallbackHomeData, fallbackPost, fallbackProjects } from "@/features/portfolio/fallback";
import type {
  ExperienceView,
  HomeData,
  PostListItemView,
  PostView,
  ProjectView,
} from "@/features/portfolio/types";

const profileInclude = {
  socialLinks: {
    orderBy: { order: "asc" as const },
  },
};

const experienceInclude = {
  highlights: {
    orderBy: { order: "asc" as const },
    select: { content: true },
  },
  technologies: {
    orderBy: { name: "asc" as const },
    select: { name: true, slug: true, color: true },
  },
};

const projectInclude = {
  technologies: {
    orderBy: { name: "asc" as const },
    select: { name: true, slug: true, color: true },
  },
};

const postInclude = {
  tags: {
    orderBy: { name: "asc" as const },
    select: { name: true, slug: true },
  },
};

function mapExperience(experience: ExperienceView): ExperienceView {
  return experience;
}

function mapProject(project: ProjectView): ProjectView {
  return project;
}

function mapPost(post: PostView): PostView {
  return post;
}

export async function getHomeData(): Promise<HomeData> {
  try {
    const [profile, experiences, projects, posts] = await Promise.all([
      prisma.profile.findFirst({
        include: profileInclude,
        orderBy: { createdAt: "asc" },
      }),
      prisma.workExperience.findMany({
        where: { published: true },
        include: experienceInclude,
        orderBy: [{ order: "asc" }, { startDate: "desc" }],
        take: 4,
      }),
      prisma.project.findMany({
        where: { featured: true },
        include: projectInclude,
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        take: 4,
      }),
      prisma.post.findMany({
        where: { status: "PUBLISHED" },
        include: postInclude,
        orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
        take: 3,
      }),
    ]);

    return {
      profile: profile ?? fallbackHomeData.profile,
      experiences: experiences.length
        ? experiences.map((experience) => mapExperience(experience))
        : fallbackHomeData.experiences,
      projects: projects.length
        ? projects.map((project) => mapProject(project))
        : fallbackHomeData.projects,
      posts: posts.length
        ? posts.map((post) => post satisfies PostListItemView)
        : fallbackHomeData.posts,
    };
  } catch {
    return fallbackHomeData;
  }
}

export async function getPublishedPosts(): Promise<PostListItemView[]> {
  try {
    const posts = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      include: postInclude,
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }, { createdAt: "desc" }],
    });

    return posts.length ? posts : fallbackHomeData.posts;
  } catch {
    return fallbackHomeData.posts;
  }
}

export async function getPostBySlug(slug: string): Promise<PostView | null> {
  try {
    const post = await prisma.post.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: postInclude,
    });

    return post ? mapPost(post) : slug === fallbackPost.slug ? fallbackPost : null;
  } catch {
    return slug === fallbackPost.slug ? fallbackPost : null;
  }
}

export async function getProjects(): Promise<ProjectView[]> {
  try {
    const projects = await prisma.project.findMany({
      include: projectInclude,
      orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
    });

    return projects.length ? projects.map((project) => mapProject(project)) : fallbackProjects;
  } catch {
    return fallbackProjects;
  }
}
