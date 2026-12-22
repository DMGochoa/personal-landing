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
  /** One line under the title: type of work, result, dates. */
  context?: string;
  description: string;
  stack: string[];
  highlights: string[];
  image?: ImageAsset;
  /** Internal page with the full case study. */
  pageUrl?: string;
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
    experience: string;
    projects: string;
    skills: string;
    education: string;
  };
  hero: {
    name: string;
    role: string;
    location: string;
    summary: string[];
    availability: string;
  };
  /** Own page: /projects/smart-city-cameras */
  thesis: {
    meta: {
      title: string;
      description: string;
    };
    title: string;
    mapAlt: string;
    mapCaption: string;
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
  projects: {
    title: string;
    items: ProjectItem[];
  };
  skills: {
    title: string;
    groups: Array<{ area: string; items: string }>;
  };
  education: {
    title: string;
    items: EducationItem[];
    certificationsTitle: string;
    certifications: string[];
  };
  labels: {
    language: string;
    skipToContent: string;
    savePdf: string;
    backToCv: string;
    pauseMap: string;
    playMap: string;
    viewProject: string;
    viewCode: string;
    viewDemo: string;
  };
};
