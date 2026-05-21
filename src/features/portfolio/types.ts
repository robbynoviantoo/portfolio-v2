export type SocialLinkView = {
  label: string;
  href: string;
  icon: string;
};

export type ProfileView = {
  name: string;
  role: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  available: boolean;
  socialLinks: SocialLinkView[];
};

export type TechnologyView = {
  name: string;
  slug: string;
  color: string | null;
};

export type ExperienceView = {
  id: string;
  role: string;
  company: string;
  slug: string;
  employmentType: string;
  location: string;
  isRemote: boolean;
  startDate: Date;
  endDate: Date | null;
  isCurrent: boolean;
  summary: string;
  logoUrl: string | null;
  coverImageUrl: string | null;
  websiteUrl: string | null;
  highlights: { content: string }[];
  technologies: TechnologyView[];
};

export type ProjectView = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string | null;
  imageUrl: string | null;
  liveUrl: string | null;
  repositoryUrl: string | null;
  status: string;
  featured: boolean;
  technologies: TechnologyView[];
};

export type PostListItemView = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string | null;
  readingMinutes: number;
  publishedAt: Date | null;
  tags: { name: string; slug: string }[];
};

export type PostView = PostListItemView & {
  content: string;
};

export type HomeData = {
  profile: ProfileView;
  experiences: ExperienceView[];
  projects: ProjectView[];
  posts: PostListItemView[];
};
