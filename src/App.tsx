import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Thesis } from "./components/Thesis";
import { TrafficMap } from "./components/TrafficMap";
import { content } from "./content";
import type { Locale, ProfileContent } from "./types";

const EMAIL = "diegomore1997@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/diegoamg";
const GITHUB = "https://github.com/DMGochoa";

const sections = ["thesis", "experience", "projects", "about", "education", "contact"] as const;

function getInitialLocale(): Locale {
  return window.localStorage.getItem("locale") === "es" ? "es" : "en";
}

function updateDocumentMeta(copy: ProfileContent) {
  document.documentElement.lang = copy.locale;
  document.title = copy.meta.title;

  const setMeta = (selector: string, value: string) =>
    document.querySelector(selector)?.setAttribute("content", value);
  setMeta("meta[name='description']", copy.meta.description);
  setMeta("meta[property='og:title']", copy.meta.title);
  setMeta("meta[property='og:description']", copy.meta.description);
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const copy = content[locale];
  const visibleSections = sections.filter((id) => id !== "projects" || copy.projects.items.length > 0);

  useEffect(() => {
    window.localStorage.setItem("locale", locale);
    updateDocumentMeta(copy);
  }, [copy, locale]);

  return (
    <div className="min-h-screen font-sans text-ink">
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-plate px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {copy.labels.skipToContent}
      </a>
      <Header copy={copy} sections={visibleSections} locale={locale} setLocale={setLocale} />

      <main id="main">
        <Hero copy={copy} />
        <Thesis copy={copy.thesis} />

        <div className="bg-mist">
          <Section id="experience" title={copy.experience.title}>
            <ol className="grid gap-14">
              {copy.experience.items.map((item) => (
                <li key={`${item.company}-${item.role}`}>
                  <h3 className="text-2xl font-bold leading-8 tracking-tight">{item.role}</h3>
                  <p className="mt-1 text-lg font-semibold text-sign">{item.company}</p>
                  <p className="mt-1 text-slate">
                    {item.period}
                    {item.location ? `, ${item.location}` : null}
                  </p>
                  <ul className="mt-4 grid max-w-[70ch] list-disc gap-2 pl-5 leading-7 marker:text-sign">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>
        </div>

        {copy.projects.items.length > 0 ? <Projects copy={copy} /> : null}

        <Section id="about" title={copy.about.title}>
          <div className="grid max-w-[65ch] gap-5 text-lg leading-8">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {copy.about.image ? (
            <figure className="mt-10">
              <img
                src={copy.about.image.src}
                alt={copy.about.image.alt}
                loading="lazy"
                className="aspect-[16/9] w-full rounded-lg object-cover object-bottom"
              />
              {copy.about.image.caption ? (
                <figcaption className="mt-3 text-slate">{copy.about.image.caption}</figcaption>
              ) : null}
            </figure>
          ) : null}
          <h3 className="mt-14 text-2xl font-bold tracking-tight">{copy.about.toolsTitle}</h3>
          <dl className="mt-6 grid gap-4">
            {copy.about.tools.map((tool) => (
              <div key={tool.area} className="grid gap-1 sm:grid-cols-[13rem_1fr] sm:gap-4">
                <dt className="text-slate">{tool.area}</dt>
                <dd className="font-semibold leading-6">{tool.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <div className="bg-mist">
          <Section id="education" title={copy.education.title}>
            <ol className="grid gap-9">
              {copy.education.items.map((item) => (
                <li key={item.degree}>
                  <h3 className="text-xl font-bold leading-7">{item.degree}</h3>
                  <p className="mt-1 font-semibold text-sign">{item.institution}</p>
                  <p className="mt-1 text-slate">{item.period}</p>
                  {item.note ? <p className="mt-2">{item.note}</p> : null}
                </li>
              ))}
            </ol>
            <h3 className="mt-14 text-2xl font-bold tracking-tight">{copy.education.certificationsTitle}</h3>
            <ul className="mt-6 grid gap-3 leading-6">
              {copy.education.certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </Section>
        </div>
      </main>

      <footer id="contact" className="on-sign bg-sign text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">{copy.contact.title}</h2>
          <p className="mt-6 max-w-[60ch] text-lg leading-8 text-white/85">{copy.contact.availability}</p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block break-all rounded-md bg-plate px-5 py-3 text-lg font-bold text-ink hover:bg-white md:text-2xl"
          >
            {EMAIL}
          </a>
          <p className="mt-8 flex gap-8 text-lg font-semibold">
            <ExternalLink href={LINKEDIN}>LinkedIn</ExternalLink>
            <ExternalLink href={GITHUB}>GitHub</ExternalLink>
          </p>
        </div>
      </footer>
    </div>
  );
}

function Header({
  copy,
  sections: ids,
  locale,
  setLocale,
}: {
  copy: ProfileContent;
  sections: ReadonlyArray<(typeof sections)[number]>;
  locale: Locale;
  setLocale: (locale: Locale) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="on-sign sticky top-0 z-50 bg-sign text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#main" className="text-lg font-bold">
          Diego Moreno
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {ids.map((id) => (
            <a key={id} href={`#${id}`} className="py-2 font-medium text-white/85 hover:text-white">
              {copy.nav[id]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div role="group" aria-label={copy.labels.language} className="flex">
            {(["en", "es"] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={locale === item}
                onClick={() => setLocale(item)}
                className={`min-h-11 min-w-11 px-2 font-semibold uppercase ${
                  locale === item
                    ? "text-white underline decoration-plate decoration-[3px] underline-offset-8"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? copy.labels.closeMenu : copy.labels.openMenu}
            onClick={() => setMenuOpen((value) => !value)}
            className="grid size-11 place-items-center lg:hidden"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav className="grid border-t border-white/20 px-5 py-3 lg:hidden">
          {ids.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="py-3 text-lg font-medium">
              {copy.nav[id]}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function Hero({ copy }: { copy: ProfileContent }) {
  return (
    <section className="on-sign relative overflow-hidden bg-sign text-white lg:flex lg:min-h-[min(46rem,calc(100vh-4.25rem))] lg:flex-col">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-6 pt-14 lg:my-auto lg:py-10">
        <div className="max-w-xl">
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] font-black leading-[0.98] tracking-[-0.03em]">
            {copy.hero.name}
          </h1>
          <p className="mt-6 max-w-md text-xl font-bold leading-7 md:text-2xl md:leading-8">{copy.hero.role}</p>
          <p className="mt-4 max-w-md text-lg leading-8 text-white/85">{copy.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-lg font-bold">
            <a href="#thesis" className="rounded-md bg-plate px-5 py-3 text-ink hover:bg-white">
              {copy.hero.primaryCta}
            </a>
            <a
              href="#contact"
              className="py-3 underline decoration-white/50 decoration-2 underline-offset-8 hover:decoration-white"
            >
              {copy.hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
      <TrafficMap
        alt={copy.hero.mapAlt}
        caption={copy.hero.mapCaption}
        pauseLabel={copy.labels.pauseMap}
        playLabel={copy.labels.playMap}
      />
    </section>
  );
}

function Projects({ copy }: { copy: ProfileContent }) {
  return (
    <Section id="projects" title={copy.projects.title}>
      <ul className="grid gap-14">
        {copy.projects.items.map((project) => (
          <li key={project.title}>
            {project.image ? (
              <img
                src={project.image.src}
                alt={project.image.alt}
                loading="lazy"
                className="mb-6 aspect-[16/9] w-full rounded-lg object-cover"
              />
            ) : null}
            <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
            <p className="mt-2 max-w-[65ch] text-lg leading-8">{project.description}</p>
            <ul className="mt-4 grid max-w-[70ch] list-disc gap-2 pl-5 leading-7 marker:text-sign">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <p className="mt-4 text-slate">{project.stack.join(", ")}</p>
            <p className="mt-4 flex gap-8 font-semibold text-sign">
              {project.githubUrl ? <ExternalLink href={project.githubUrl}>{copy.labels.viewCode}</ExternalLink> : null}
              {project.demoUrl ? <ExternalLink href={project.demoUrl}>{copy.labels.viewDemo}</ExternalLink> : null}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="py-2 underline decoration-2 underline-offset-8 hover:no-underline"
    >
      {children}
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:py-28 lg:grid-cols-[18rem_1fr]">
      <h2 className="text-4xl font-extrabold tracking-tight lg:sticky lg:top-24 lg:self-start">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
