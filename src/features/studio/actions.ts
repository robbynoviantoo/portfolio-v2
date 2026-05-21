"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { readingMinutes, slugify, splitCsv, splitLines } from "@/lib/utils";
import type { StudioActionState } from "@/features/studio/state";

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : null))
  .refine((value) => !value || /^https?:\/\//.test(value), {
    message: "URL harus diawali http:// atau https://",
  });

const postSchema = z.object({
  adminKey: z.string().trim(),
  title: z.string().trim().min(3).max(160),
  slug: z.string().trim().optional(),
  excerpt: z.string().trim().min(20).max(280),
  content: z.string().trim().min(80),
  coverImageUrl: optionalUrl,
  tags: z.string().trim().optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  featured: z.boolean(),
});

const experienceSchema = z.object({
  adminKey: z.string().trim(),
  role: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(120),
  slug: z.string().trim().optional(),
  employmentType: z.string().trim().min(2).max(80),
  location: z.string().trim().min(2).max(120),
  startDate: z.string().trim().min(7),
  endDate: z.string().trim().optional(),
  isCurrent: z.boolean(),
  isRemote: z.boolean(),
  summary: z.string().trim().min(30).max(600),
  description: z.string().trim().optional(),
  logoUrl: optionalUrl,
  coverImageUrl: optionalUrl,
  websiteUrl: optionalUrl,
  technologies: z.string().trim().optional(),
  highlights: z.string().trim().optional(),
  order: z.coerce.number().int().min(0).max(999),
  published: z.boolean(),
});

function assertAdminKey(input: string) {
  const configured = process.env.ADMIN_KEY;

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("ADMIN_KEY belum dikonfigurasi.");
    }

    return;
  }

  if (input !== configured) {
    throw new Error("Admin key tidak valid.");
  }
}

function tagOperations(value?: string) {
  return splitCsv(value ?? "").map((name) => ({
    where: { slug: slugify(name) },
    create: { name, slug: slugify(name) },
  }));
}

function technologyOperations(value?: string) {
  return splitCsv(value ?? "").map((name) => ({
    where: { slug: slugify(name) },
    create: { name, slug: slugify(name) },
  }));
}

function monthToDate(value: string) {
  return new Date(`${value}-01T00:00:00.000Z`);
}

export async function savePostAction(
  _previousState: StudioActionState,
  formData: FormData,
): Promise<StudioActionState> {
  const parsed = postSchema.safeParse({
    adminKey: formData.get("adminKey"),
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: formData.get("excerpt"),
    content: formData.get("content"),
    coverImageUrl: formData.get("coverImageUrl"),
    tags: formData.get("tags"),
    status: formData.get("status"),
    featured: formData.get("featured") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Data artikel belum valid.",
    };
  }

  try {
    assertAdminKey(parsed.data.adminKey);

    const slug = parsed.data.slug ? slugify(parsed.data.slug) : slugify(parsed.data.title);
    const tags = tagOperations(parsed.data.tags);
    const publishedAt =
      parsed.data.status === "PUBLISHED" ? new Date() : null;

    await prisma.post.upsert({
      where: { slug },
      update: {
        title: parsed.data.title,
        excerpt: parsed.data.excerpt,
        content: parsed.data.content,
        coverImageUrl: parsed.data.coverImageUrl,
        status: parsed.data.status,
        featured: parsed.data.featured,
        readingMinutes: readingMinutes(parsed.data.content),
        publishedAt,
        tags: {
          set: [],
          connectOrCreate: tags,
        },
      },
      create: {
        title: parsed.data.title,
        slug,
        excerpt: parsed.data.excerpt,
        content: parsed.data.content,
        coverImageUrl: parsed.data.coverImageUrl,
        status: parsed.data.status,
        featured: parsed.data.featured,
        readingMinutes: readingMinutes(parsed.data.content),
        publishedAt,
        tags: {
          connectOrCreate: tags,
        },
      },
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);

    return {
      status: "success",
      message: "Artikel tersimpan.",
    };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Artikel gagal disimpan.",
    };
  }
}

export async function saveExperienceAction(
  _previousState: StudioActionState,
  formData: FormData,
): Promise<StudioActionState> {
  const parsed = experienceSchema.safeParse({
    adminKey: formData.get("adminKey"),
    role: formData.get("role"),
    company: formData.get("company"),
    slug: formData.get("slug"),
    employmentType: formData.get("employmentType"),
    location: formData.get("location"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate"),
    isCurrent: formData.get("isCurrent") === "on",
    isRemote: formData.get("isRemote") === "on",
    summary: formData.get("summary"),
    description: formData.get("description"),
    logoUrl: formData.get("logoUrl"),
    coverImageUrl: formData.get("coverImageUrl"),
    websiteUrl: formData.get("websiteUrl"),
    technologies: formData.get("technologies"),
    highlights: formData.get("highlights"),
    order: formData.get("order"),
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ?? "Data pengalaman kerja belum valid.",
    };
  }

  try {
    assertAdminKey(parsed.data.adminKey);

    const slug = parsed.data.slug
      ? slugify(parsed.data.slug)
      : slugify(`${parsed.data.role}-${parsed.data.company}`);
    const highlights = splitLines(parsed.data.highlights ?? "");
    const technologies = technologyOperations(parsed.data.technologies);
    const endDate =
      parsed.data.isCurrent || !parsed.data.endDate
        ? null
        : monthToDate(parsed.data.endDate);

    await prisma.workExperience.upsert({
      where: { slug },
      update: {
        role: parsed.data.role,
        company: parsed.data.company,
        employmentType: parsed.data.employmentType,
        location: parsed.data.location,
        startDate: monthToDate(parsed.data.startDate),
        endDate,
        isCurrent: parsed.data.isCurrent,
        isRemote: parsed.data.isRemote,
        summary: parsed.data.summary,
        description: parsed.data.description || null,
        logoUrl: parsed.data.logoUrl,
        coverImageUrl: parsed.data.coverImageUrl,
        websiteUrl: parsed.data.websiteUrl,
        order: parsed.data.order,
        published: parsed.data.published,
        highlights: {
          deleteMany: {},
          create: highlights.map((content, index) => ({
            content,
            order: index + 1,
          })),
        },
        technologies: {
          set: [],
          connectOrCreate: technologies,
        },
      },
      create: {
        role: parsed.data.role,
        company: parsed.data.company,
        slug,
        employmentType: parsed.data.employmentType,
        location: parsed.data.location,
        startDate: monthToDate(parsed.data.startDate),
        endDate,
        isCurrent: parsed.data.isCurrent,
        isRemote: parsed.data.isRemote,
        summary: parsed.data.summary,
        description: parsed.data.description || null,
        logoUrl: parsed.data.logoUrl,
        coverImageUrl: parsed.data.coverImageUrl,
        websiteUrl: parsed.data.websiteUrl,
        order: parsed.data.order,
        published: parsed.data.published,
        highlights: {
          create: highlights.map((content, index) => ({
            content,
            order: index + 1,
          })),
        },
        technologies: {
          connectOrCreate: technologies,
        },
      },
    });

    revalidatePath("/");
    revalidatePath("/studio");

    return {
      status: "success",
      message: "Pengalaman kerja tersimpan.",
    };
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error
          ? error.message
          : "Pengalaman kerja gagal disimpan.",
    };
  }
}
