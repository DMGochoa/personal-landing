import {
  ArrowUpRight,
  BriefcaseBusiness,
  Cloud,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Workflow,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { content } from "./content";
import type { Locale, ProfileContent } from "./types";

const EMAIL = "diegomore1997@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/diegoamg";
const GITHUB = "https://github.com/DMGochoa";

const navTargets = [
  ["about", "about"],
  ["experience", "experience"],
  ["projects", "projects"],
  ["education", "education"],
  ["contact", "contact"],
] as const;

const PREVIEW_LIMIT = 3;

function getInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return "en";
  }

  const stored = window.localStorage.getItem("locale");
  return stored === "es" ? "es" : "en";
}

function updateDocumentMeta(copy: ProfileContent) {
  document.documentElement.lang = copy.locale;
  document.title = copy.meta.title;

  const description = document.querySelector("meta[name='description']");
  description?.setAttribute("content", copy.meta.description);

  const ogTitle = document.querySelector("meta[property='og:title']");
  ogTitle?.setAttribute("content", copy.meta.title);

  const ogDescription = document.querySelector("meta[property='og:description']");
  ogDescription?.setAttribute("content", copy.meta.description);
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const copy = content[locale];

  useEffect(() => {
    window.localStorage.setItem("locale", locale);
    updateDocumentMeta(copy);
  }, [copy, locale]);

  const socialLinks = useMemo(
    () => [
      { label: "Email", href: `mailto:${EMAIL}`, icon: Mail },
      { label: "LinkedIn", href: LINKEDIN, icon: Linkedin },
      { label: "GitHub", href: GITHUB, icon: Github },
    ],
    []
  );

  const toggleSection = (section: string) => {
    setExpandedSections((current) => ({
      ...current,
      [section]: !current[section],
    }));
  };

  const visibleExperience = expandedSections.experience
    ? copy.experience.items
    : copy.experience.items.slice(0, PREVIEW_LIMIT);
  const visibleProjects = expandedSections.projects
    ? copy.projects.items
    : copy.projects.items.slice(0, PREVIEW_LIMIT);
  const visibleEducation = expandedSections.education
    ? copy.education.items
    : copy.education.items.slice(0, PREVIEW_LIMIT);
  const visibleCertifications = expandedSections.certifications
    ? copy.education.certifications
    : copy.education.certifications.slice(0, PREVIEW_LIMIT);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-xl font-semibold tracking-normal">
            Diego Moreno
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {navTargets.map(([key, target]) => (
              <a
                key={target}
                href={`#${target}`}
                className="rounded-full px-4 py-2 text-sm font-medium text-ink/70 transition hover:bg-white hover:text-ink"
              >
                {copy.nav[key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle locale={locale} setLocale={setLocale} label={copy.labels.language} />
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-line bg-white text-ink md:hidden"
              aria-label="Open navigation"
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav className="border-t border-line bg-paper px-5 py-3 md:hidden">
            <div className="mx-auto grid max-w-6xl gap-1">
              {navTargets.map(([key, target]) => (
                <a
                  key={target}
                  href={`#${target}`}
                  className="rounded-lg px-3 py-3 text-sm font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {copy.nav[key]}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-12 md:grid-cols-[1.05fr_0.95fr] md:items-center md:pb-24 md:pt-20">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-moss">
              {copy.hero.eyebrow}
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-normal text-ink sm:text-6xl lg:text-7xl">
              {copy.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72">{copy.hero.subtitle}</p>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-steel">
              <MapPin size={18} />
              {copy.hero.location}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#experience" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5">
                {copy.hero.primaryCta}
                <ArrowUpRight size={16} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5">
                {copy.hero.secondaryCta}
              </a>
            </div>
          </div>

          <HeroVisual copy={copy} />
        </section>

        <Section id="about" eyebrow={copy.about.eyebrow} title={copy.about.title} description={copy.about.description}>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-start">
            <div className="grid gap-5 text-base leading-8 text-ink/76 md:grid-cols-3 lg:grid-cols-1">
              {copy.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {copy.about.image ? <ImageSlot image={copy.about.image} /> : null}
          </div>
        </Section>

        <Section id="experience" eyebrow={copy.experience.eyebrow} title={copy.experience.title} description={copy.experience.description}>
          <div className="grid gap-4">
            {visibleExperience.map((item) => (
              <article key={`${item.company}-${item.role}`} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-moss">{item.company}</p>
                    <h3 className="mt-2 text-2xl font-semibold">{item.role}</h3>
                    {item.location ? <p className="mt-1 text-sm text-ink/60">{item.location}</p> : null}
                  </div>
                  <p className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-steel">
                    {item.period}
                  </p>
                </div>
                <ul className="mt-5 grid gap-3 text-sm leading-6 text-ink/75">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-clay" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <ShowMoreButton
            expanded={Boolean(expandedSections.experience)}
            total={copy.experience.items.length}
            visible={visibleExperience.length}
            labels={copy.labels}
            onClick={() => toggleSection("experience")}
          />
        </Section>

        <Section id="projects" eyebrow={copy.projects.eyebrow} title={copy.projects.title} description={copy.projects.description}>
          <div className="grid gap-4 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <article key={project.title} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                {project.image ? <ImageSlot image={project.image} compact /> : null}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                  <div>
                    {project.status ? (
                      <p className="mb-3 inline-flex rounded-full bg-moss/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-moss">
                        {project.status}
                      </p>
                    ) : null}
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                  </div>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${copy.labels.openLink}: ${project.title}`}
                      className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink transition hover:bg-paper"
                    >
                      <Github size={18} />
                    </a>
                  ) : null}
                  </div>
                  <p className="mt-4 text-sm leading-6 text-ink/72">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-steel">
                        {item}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 grid gap-3 text-sm leading-6 text-ink/75">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-clay" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <ShowMoreButton
            expanded={Boolean(expandedSections.projects)}
            total={copy.projects.items.length}
            visible={visibleProjects.length}
            labels={copy.labels}
            onClick={() => toggleSection("projects")}
          />
        </Section>

        <Section id="education" eyebrow={copy.education.eyebrow} title={copy.education.title}>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <div className="grid gap-4">
              {visibleEducation.map((item) => (
                <article key={`${item.institution}-${item.degree}`} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="grid size-11 shrink-0 place-items-center rounded-full bg-clay/10 text-clay">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.degree}</h3>
                      <p className="mt-1 text-sm text-ink/65">{item.institution}</p>
                      <p className="mt-2 text-sm font-semibold text-steel">{item.period}</p>
                    </div>
                  </div>
                </article>
              ))}
              <ShowMoreButton
                expanded={Boolean(expandedSections.education)}
                total={copy.education.items.length}
                visible={visibleEducation.length}
                labels={copy.labels}
                onClick={() => toggleSection("education")}
                compact
              />
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-full bg-moss/10 text-moss">
                  <BriefcaseBusiness size={18} />
                </div>
                <h3 className="text-xl font-semibold">{copy.education.certificationsTitle}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {visibleCertifications.map((certification) => (
                  <span key={certification.name} className="rounded-full border border-line bg-paper px-3 py-2 text-sm font-medium text-ink/75">
                    {certification.name}
                  </span>
                ))}
              </div>
              <ShowMoreButton
                expanded={Boolean(expandedSections.certifications)}
                total={copy.education.certifications.length}
                visible={visibleCertifications.length}
                labels={copy.labels}
                onClick={() => toggleSection("certifications")}
                compact
              />
            </div>
          </div>
        </Section>

        <Section id="contact" eyebrow={copy.contact.eyebrow} title={copy.contact.title} description={copy.contact.description}>
          <div className="rounded-[2rem] border border-line bg-ink p-6 text-white shadow-soft md:p-8">
            <p className="max-w-2xl text-lg leading-8 text-white/76">{copy.contact.availability}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
                  >
                    <Icon size={17} />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}

function HeroVisual({ copy }: { copy: ProfileContent }) {
  const visualCopy =
    copy.locale === "es"
      ? {
          eyebrow: "Perfil de sistemas de datos",
          title: "Ingenieria de datos cloud, analitica y educacion tecnica.",
          pipeline: ["Fuentes", "Cloud", "Pipelines"],
        }
      : {
          eyebrow: "Data systems profile",
          title: "Cloud data engineering, analytics, and technical education.",
          pipeline: ["Sources", "Cloud", "Pipelines"],
        };

  const pipeline = [
    { label: visualCopy.pipeline[0], icon: Database },
    { label: visualCopy.pipeline[1], icon: Cloud },
    { label: visualCopy.pipeline[2], icon: Workflow },
  ];

  return (
    <aside className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-ink p-6 text-white shadow-soft md:p-7">
      <div className="absolute inset-x-0 top-0 h-px bg-white/20" />
      <div className="absolute inset-y-0 right-16 w-px bg-white/10" />
      <div className="absolute inset-y-0 right-32 w-px bg-white/5" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
              {visualCopy.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-normal">
              {visualCopy.title}
            </h2>
          </div>
          <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15">
            <Database size={22} />
          </div>
        </div>

        <div className="mt-8 grid gap-3">
          {pipeline.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-ink">
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{item.label}</p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-clay"
                      style={{ width: `${78 + index * 8}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {copy.about.stats.map((stat) => (
            <div key={stat.value} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
              <p className="font-display text-2xl font-semibold text-white">{stat.value}</p>
              <p className="mt-2 text-xs leading-5 text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function ShowMoreButton({
  expanded,
  total,
  visible,
  labels,
  onClick,
  compact = false,
}: {
  expanded: boolean;
  total: number;
  visible: number;
  labels: ProfileContent["labels"];
  onClick: () => void;
  compact?: boolean;
}) {
  if (total <= PREVIEW_LIMIT) {
    return null;
  }

  return (
    <div className={compact ? "mt-1" : "mt-6 flex justify-center"}>
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:bg-paper"
      >
        {expanded ? labels.showLess : `${labels.showMore} (${visible}/${total})`}
        <ArrowUpRight className={expanded ? "-rotate-45 transition" : "transition"} size={16} />
      </button>
    </div>
  );
}

function ImageSlot({
  image,
  compact = false,
}: {
  image: { src: string; alt: string; caption?: string };
  compact?: boolean;
}) {
  if (image.src) {
    return (
      <figure className={compact ? "border-b border-line" : "overflow-hidden rounded-2xl border border-line bg-white shadow-sm"}>
        <img
          src={image.src}
          alt={image.alt}
          className={compact ? "aspect-[16/9] w-full object-cover" : "aspect-[4/3] w-full object-cover"}
        />
        {image.caption && !compact ? (
          <figcaption className="px-5 py-4 text-sm leading-6 text-ink/65">{image.caption}</figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <div className={compact ? "border-b border-line bg-paper p-5" : "rounded-2xl border border-dashed border-line bg-white p-5"}>
      <div className={compact ? "aspect-[16/9]" : "aspect-[4/3]"}>
        <div className="flex h-full items-center justify-center rounded-xl bg-paper px-5 text-center text-sm leading-6 text-ink/58">
          {image.caption ?? image.alt}
        </div>
      </div>
    </div>
  );
}

function LanguageToggle({
  locale,
  setLocale,
  label,
}: {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  label: string;
}) {
  return (
    <div className="flex rounded-full border border-line bg-white p-1" aria-label={label}>
      {(["en", "es"] as const).map((item) => (
        <button
          key={item}
          type="button"
          className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase transition ${
            locale === item ? "bg-ink text-white" : "text-ink/55 hover:text-ink"
          }`}
          onClick={() => setLocale(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="mb-10 max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-clay">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-normal md:text-5xl">
            {title}
          </h2>
          {description ? <p className="mt-4 text-base leading-7 text-ink/68">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
