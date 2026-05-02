export type Locale = "en" | "es";

export type SocialLink = {
  label: string;
  href: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  location: string;
  primaryCta: string;
  secondaryCta: string;
  portrait: ImageAsset;
};

export type SectionCopy = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location?: string;
  highlights: string[];
};

export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
};

export type CertificationItem = {
  name: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  stack: string[];
  highlights: string[];
  image?: ImageAsset;
  githubUrl?: string;
  demoUrl?: string;
  status?: string;
};

export type ProfileContent = {
  locale: Locale;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    experience: string;
    projects: string;
    education: string;
    contact: string;
  };
  hero: HeroContent;
  about: SectionCopy & {
    image?: ImageAsset;
    paragraphs: string[];
    stats: Array<{ value: string; label: string }>;
  };
  experience: SectionCopy & {
    items: ExperienceItem[];
  };
  projects: SectionCopy & {
    emptyState: string;
    items: ProjectItem[];
  };
  education: SectionCopy & {
    items: EducationItem[];
    certificationsTitle: string;
    certifications: CertificationItem[];
  };
  contact: SectionCopy & {
    emailLabel: string;
    socialLabel: string;
    availability: string;
  };
  labels: {
    present: string;
    stack: string;
    featured: string;
    language: string;
    openLink: string;
    showMore: string;
    showLess: string;
  };
};
