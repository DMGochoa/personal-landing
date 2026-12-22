export type Locale = "en" | "es";

export type ImageAsset = {
  src: string;
  alt: string;
  caption?: string;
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
  note?: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  stack: string[];
  highlights: string[];
  image?: ImageAsset;
  githubUrl?: string;
  demoUrl?: string;
};

/** Two measurements of the same thing. `value` sets the bar length, `display` is the printed figure. */
export type Finding = {
  title: string;
  body: string;
  measure: string;
  bars: Array<{ label: string; value: number; display: string; highlight?: boolean }>;
};

export type ProfileContent = {
  locale: Locale;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    thesis: string;
    experience: string;
    projects: string;
    about: string;
    education: string;
    contact: string;
  };
  hero: {
    name: string;
    role: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    mapAlt: string;
    mapCaption: string;
  };
  thesis: {
    title: string;
    summary: string[];
    facts: Array<{ label: string; value: string }>;
    pipelineTitle: string;
    pipeline: Array<{ name: string; detail: string }>;
    findingsTitle: string;
    findings: Finding[];
    outputsTitle: string;
    outputs: Array<{ title: string; status: string; detail: string }>;
  };
  experience: {
    title: string;
    items: ExperienceItem[];
  };
  /** The section and its nav link stay hidden while `items` is empty. */
  projects: {
    title: string;
    items: ProjectItem[];
  };
  about: {
    title: string;
    paragraphs: string[];
    image?: ImageAsset;
    toolsTitle: string;
    tools: Array<{ area: string; items: string }>;
  };
  education: {
    title: string;
    items: EducationItem[];
    certificationsTitle: string;
    certifications: string[];
  };
  contact: {
    title: string;
    availability: string;
  };
  labels: {
    language: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
    pauseMap: string;
    playMap: string;
    viewCode: string;
    viewDemo: string;
  };
};
