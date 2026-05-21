import type { HomeData, PostView, ProjectView } from "@/features/portfolio/types";

export const fallbackHomeData: HomeData = {
  profile: {
    name: "Robby",
    role: "Full-stack Developer",
    headline: "Membangun interface yang rapi, cepat, dan siap tumbuh.",
    intro:
      "Saya menggabungkan product thinking, frontend craft, dan backend pragmatis untuk mengirim pengalaman digital yang terasa matang sejak hari pertama.",
    location: "Indonesia",
    email: "hello@example.com",
    available: true,
    socialLinks: [
      { label: "GitHub", href: "https://github.com/", icon: "github" },
      { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
      { label: "Email", href: "mailto:hello@example.com", icon: "mail" },
    ],
  },
  experiences: [
    {
      id: "fallback-experience",
      role: "Full-stack Developer",
      company: "Independent",
      slug: "full-stack-developer-independent",
      employmentType: "Freelance",
      location: "Remote",
      isRemote: true,
      startDate: new Date("2023-01-01"),
      endDate: null,
      isCurrent: true,
      summary:
        "Membantu bisnis dan founder membangun web app yang stabil, mudah di-maintain, dan siap dikembangkan.",
      logoUrl: null,
      coverImageUrl: null,
      websiteUrl: null,
      highlights: [
        {
          content:
            "Mendesain struktur komponen dan data agar fitur baru tidak membuat codebase cepat rapuh.",
        },
        {
          content:
            "Menghubungkan workflow publikasi konten, form kontak, dan data pengalaman ke Prisma.",
        },
      ],
      technologies: [
        { name: "Next.js", slug: "next-js", color: "#111827" },
        { name: "React", slug: "react", color: "#38bdf8" },
        { name: "Prisma", slug: "prisma", color: "#0f766e" },
      ],
    },
  ],
  projects: [
    {
      id: "fallback-project",
      title: "Portfolio CMS System",
      slug: "portfolio-cms-system",
      summary:
        "Portfolio personal dengan konten blog, pengalaman kerja, dan project yang dikelola lewat Prisma.",
      description:
        "Dibangun sebagai pondasi jangka panjang untuk personal branding dan dokumentasi pengalaman profesional.",
      imageUrl: null,
      liveUrl: null,
      repositoryUrl: null,
      status: "In production",
      featured: true,
      technologies: [
        { name: "Next.js", slug: "next-js", color: "#111827" },
        { name: "TypeScript", slug: "typescript", color: "#2563eb" },
        { name: "Tailwind CSS", slug: "tailwind-css", color: "#14b8a6" },
      ],
    },
  ],
  posts: [
    {
      id: "fallback-post",
      title: "Membuat Portfolio yang Scalable",
      slug: "membuat-portfolio-yang-scalable",
      excerpt:
        "Cara memisahkan konten, data, dan komponen agar portfolio tidak perlu dibuat ulang setiap tahun.",
      coverImageUrl: null,
      readingMinutes: 3,
      publishedAt: new Date("2026-05-21"),
      tags: [
        { name: "Portfolio", slug: "portfolio" },
        { name: "Engineering", slug: "engineering" },
      ],
    },
  ],
};

export const fallbackProjects: ProjectView[] = fallbackHomeData.projects;

export const fallbackPost: PostView = {
  ...fallbackHomeData.posts[0],
  content:
    "Portfolio yang tahan lama biasanya tidak dimulai dari animasi, tetapi dari struktur. Pisahkan data pengalaman, tulisan, media, dan komponen UI agar setiap bagian bisa tumbuh tanpa mengganggu bagian lain.\n\nGunakan CMS sederhana untuk menambah tulisan dan pengalaman kerja. Setelah itu, jadikan halaman publik sebagai pembaca data yang bersih. Dengan pola ini, redesign visual bisa dilakukan tanpa migrasi konten besar-besaran.",
};
