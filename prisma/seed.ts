import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  }),
});

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function upsertTechnology(name: string, color: string) {
  return prisma.technology.upsert({
    where: { slug: slugify(name) },
    update: { name, color },
    create: { name, slug: slugify(name), color },
  });
}

async function main() {
  const technologies = await Promise.all([
    upsertTechnology("Next.js", "#111827"),
    upsertTechnology("React", "#38bdf8"),
    upsertTechnology("TypeScript", "#2563eb"),
    upsertTechnology("Prisma", "#0f766e"),
    upsertTechnology("Tailwind CSS", "#14b8a6"),
    upsertTechnology("Cloudflare", "#f97316"),
  ]);

  const profile = await prisma.profile.upsert({
    where: { id: "main-profile" },
    update: {
      name: "Robby",
      role: "Full-stack Developer",
      headline: "Membangun interface yang rapi, cepat, dan siap tumbuh.",
      intro:
        "Saya menggabungkan product thinking, frontend craft, dan backend pragmatis untuk mengirim pengalaman digital yang terasa matang sejak hari pertama.",
      location: "Indonesia",
      email: "hello@example.com",
      available: true,
    },
    create: {
      id: "main-profile",
      name: "Robby",
      role: "Full-stack Developer",
      headline: "Membangun interface yang rapi, cepat, dan siap tumbuh.",
      intro:
        "Saya menggabungkan product thinking, frontend craft, dan backend pragmatis untuk mengirim pengalaman digital yang terasa matang sejak hari pertama.",
      location: "Indonesia",
      email: "hello@example.com",
      available: true,
      socialLinks: {
        create: [
          {
            label: "GitHub",
            href: "https://github.com/",
            icon: "github",
            order: 1,
          },
          {
            label: "LinkedIn",
            href: "https://linkedin.com/",
            icon: "linkedin",
            order: 2,
          },
          {
            label: "Email",
            href: "mailto:hello@example.com",
            icon: "mail",
            order: 3,
          },
        ],
      },
    },
  });

  await prisma.socialLink.deleteMany({
    where: {
      profileId: profile.id,
      label: { notIn: ["GitHub", "LinkedIn", "Email"] },
    },
  });

  const cmsProject = await prisma.project.upsert({
    where: { slug: "portfolio-cms-system" },
    update: {
      title: "Portfolio CMS System",
      summary:
        "Portfolio personal dengan konten blog, pengalaman kerja, dan project yang dikelola lewat Prisma.",
      featured: true,
      status: "In production",
      order: 1,
      technologies: {
        set: [],
        connect: technologies
          .filter((tech) =>
            ["Next.js", "React", "TypeScript", "Prisma", "Tailwind CSS"].includes(
              tech.name,
            ),
          )
          .map((tech) => ({ id: tech.id })),
      },
    },
    create: {
      title: "Portfolio CMS System",
      slug: "portfolio-cms-system",
      summary:
        "Portfolio personal dengan konten blog, pengalaman kerja, dan project yang dikelola lewat Prisma.",
      description:
        "Dibangun sebagai pondasi jangka panjang untuk personal branding, publishing, dan dokumentasi pengalaman profesional.",
      featured: true,
      status: "In production",
      order: 1,
      technologies: {
        connect: technologies
          .filter((tech) =>
            ["Next.js", "React", "TypeScript", "Prisma", "Tailwind CSS"].includes(
              tech.name,
            ),
          )
          .map((tech) => ({ id: tech.id })),
      },
    },
  });

  await prisma.workExperience.upsert({
    where: { slug: "full-stack-developer-independent" },
    update: {
      role: "Full-stack Developer",
      company: "Independent",
      employmentType: "Freelance",
      location: "Remote",
      isRemote: true,
      startDate: new Date("2023-01-01"),
      isCurrent: true,
      summary:
        "Membantu bisnis dan founder membangun web app yang stabil, mudah di-maintain, dan siap dikembangkan.",
      order: 1,
      technologies: {
        set: [],
        connect: technologies
          .filter((tech) =>
            ["Next.js", "React", "TypeScript", "Prisma", "Cloudflare"].includes(
              tech.name,
            ),
          )
          .map((tech) => ({ id: tech.id })),
      },
    },
    create: {
      role: "Full-stack Developer",
      company: "Independent",
      slug: "full-stack-developer-independent",
      employmentType: "Freelance",
      location: "Remote",
      isRemote: true,
      startDate: new Date("2023-01-01"),
      isCurrent: true,
      summary:
        "Membantu bisnis dan founder membangun web app yang stabil, mudah di-maintain, dan siap dikembangkan.",
      order: 1,
      highlights: {
        create: [
          {
            content:
              "Mendesain struktur komponen dan data agar fitur baru tidak membuat codebase cepat rapuh.",
            order: 1,
          },
          {
            content:
              "Menghubungkan workflow publikasi konten, form kontak, dan data pengalaman ke Prisma.",
            order: 2,
          },
          {
            content:
              "Mengoptimalkan UI responsive dengan perhatian pada aksesibilitas dan performa.",
            order: 3,
          },
        ],
      },
      technologies: {
        connect: technologies
          .filter((tech) =>
            ["Next.js", "React", "TypeScript", "Prisma", "Cloudflare"].includes(
              tech.name,
            ),
          )
          .map((tech) => ({ id: tech.id })),
      },
    },
  });

  await prisma.post.upsert({
    where: { slug: "membuat-portfolio-yang-scalable" },
    update: {
      title: "Membuat Portfolio yang Scalable",
      excerpt:
        "Cara memisahkan konten, data, dan komponen agar portfolio tidak perlu dibuat ulang setiap tahun.",
      status: "PUBLISHED",
      featured: true,
      publishedAt: new Date("2026-05-21"),
    },
    create: {
      title: "Membuat Portfolio yang Scalable",
      slug: "membuat-portfolio-yang-scalable",
      excerpt:
        "Cara memisahkan konten, data, dan komponen agar portfolio tidak perlu dibuat ulang setiap tahun.",
      content:
        "Portfolio yang tahan lama biasanya tidak dimulai dari animasi, tetapi dari struktur. Pisahkan data pengalaman, tulisan, media, dan komponen UI agar setiap bagian bisa tumbuh tanpa mengganggu bagian lain.\n\nGunakan CMS sederhana untuk menambah tulisan dan pengalaman kerja. Setelah itu, jadikan halaman publik sebagai pembaca data yang bersih. Dengan pola ini, redesign visual bisa dilakukan tanpa migrasi konten besar-besaran.",
      status: "PUBLISHED",
      featured: true,
      readingMinutes: 3,
      publishedAt: new Date("2026-05-21"),
      tags: {
        connectOrCreate: [
          {
            where: { slug: "portfolio" },
            create: { name: "Portfolio", slug: "portfolio" },
          },
          {
            where: { slug: "engineering" },
            create: { name: "Engineering", slug: "engineering" },
          },
        ],
      },
    },
  });

  await prisma.mediaAsset.upsert({
    where: { id: "r2-ready-cover" },
    update: {
      title: "R2-ready cover placeholder",
      alt: "Abstract interface panel for portfolio content",
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
      provider: "remote",
    },
    create: {
      id: "r2-ready-cover",
      title: "R2-ready cover placeholder",
      alt: "Abstract interface panel for portfolio content",
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
      provider: "remote",
    },
  });

  await prisma.project.update({
    where: { id: cmsProject.id },
    data: {
      imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
