import { AboutSection } from "@/features/portfolio/components/about-section";
import { BlogPreviewSection } from "@/features/portfolio/components/blog-preview-section";
import { ExperienceSection } from "@/features/portfolio/components/experience-section";
import { HeroSection } from "@/features/portfolio/components/hero-section";
import { ProjectsSection } from "@/features/portfolio/components/projects-section";
import { ContactSection } from "@/features/contact/components/contact-section";
import { getHomeData } from "@/features/portfolio/queries";

export const revalidate = 60;

export default async function HomePage() {
  const data = await getHomeData();

  return (
    <main>
      <HeroSection profile={data.profile} />
      <AboutSection />
      <ExperienceSection experiences={data.experiences} />
      <ProjectsSection projects={data.projects} />
      <BlogPreviewSection posts={data.posts} />
      <ContactSection profile={data.profile} />
    </main>
  );
}
