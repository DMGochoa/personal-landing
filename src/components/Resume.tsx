import {
  ArrowRight,
  Award,
  Boxes,
  BriefcaseBusiness,
  Cloud,
  CloudCog,
  CodeXml,
  Database,
  Download,
  FolderKanban,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  ScanEye,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import type { ExperienceItem, ProfileContent, ProjectItem } from "../types";
import { TrafficMap } from "./TrafficMap";

const EMAIL = "diegomore1997@gmail.com";
const SITE = "diegomoreno.lat";
const PROFILES = [
  { href: "https://www.linkedin.com/in/diegoamg", text: "linkedin.com/in/diegoamg", icon: Linkedin },
  { href: "https://github.com/DMGochoa", text: "github.com/DMGochoa", icon: Github },
];
/** Same order as `skills.groups` in the content. */
const SKILL_ICONS = [Database, Cloud, CloudCog, Boxes, ScanEye, CodeXml];

/** Home page: the CV, a sheet raised over the live map. It also has a print layout, used by "Save as PDF". */
export function Resume({ copy }: { copy: ProfileContent }) {
  return (
    <>
      <Masthead copy={copy} />
      <div className="relative z-10 mx-auto -mt-16 max-w-[76rem] px-3 pb-20 sm:px-5 print:m-0 print:max-w-none print:p-0">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sheet lg:grid lg:grid-cols-[1fr_21rem] print:block print:overflow-visible print:rounded-none print:shadow-none">
          <div className="min-w-0 px-5 pb-12 sm:px-10 lg:px-12 print:p-0">
            <div className="lg:hidden">
              <Contact copy={copy} />
            </div>
            <Section id="experience" title={copy.experience.title} icon={BriefcaseBusiness}>
              <Timeline items={copy.experience.items} />
            </Section>
          </div>

          {/* On wide screens the projects close the sheet, across both columns. */}
          <div className="px-5 pb-12 sm:px-10 lg:col-span-2 lg:row-start-2 lg:border-t lg:border-road/60 lg:px-12 print:border-0 print:p-0">
            <Section id="projects" title={copy.projects.title} icon={FolderKanban}>
              <ul className="grid gap-10">
                {copy.projects.items.map((project) => (
                  <Project key={project.title} project={project} labels={copy.labels} />
                ))}
              </ul>
            </Section>
          </div>

          <div className="border-t border-road/60 bg-gradient-to-b from-mist to-white px-5 pb-12 sm:px-10 lg:col-start-2 lg:row-start-1 lg:border-l lg:border-t-0 lg:px-8 print:columns-2 print:gap-10 print:border-0 print:bg-none print:p-0">
            <div className="hidden lg:block print:hidden">
              <Contact copy={copy} />
            </div>
            <Section id="skills" title={copy.skills.title} icon={Wrench}>
              <dl className="grid gap-6 print:gap-2">
                {copy.skills.groups.map((group, index) => {
                  const Icon = SKILL_ICONS[index % SKILL_ICONS.length];
                  return (
                    <div key={group.area}>
                      <dt className="flex items-center gap-2 font-bold">
                        <Icon size={18} className="text-sign print:hidden" aria-hidden="true" />
                        {group.area}
                      </dt>
                      <dd className="mt-2 print:mt-0">
                        <Chips items={group.items.split(", ")} />
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </Section>

            <Section
              id="education"
              title={copy.education.title}
              icon={GraduationCap}
              className="print:break-before-column"
            >
              <ol className="grid gap-6 print:gap-3">
                {copy.education.items.map((item) => (
                  <li key={item.degree}>
                    <h3 className="font-bold leading-6">{item.degree}</h3>
                    <p className="font-semibold leading-6 text-sign">{item.institution}</p>
                    <p className="leading-6 text-slate">{item.period}</p>
                    {item.note ? <p className="leading-6 text-slate">{item.note}</p> : null}
                  </li>
                ))}
              </ol>
            </Section>

            <Section title={copy.education.certificationsTitle} icon={Award}>
              <ul className="grid gap-3 leading-6 print:gap-1">
                {copy.education.certifications.map((certification) => (
                  <li key={certification}>{certification}</li>
                ))}
              </ul>
            </Section>
          </div>
        </div>
      </div>
    </>
  );
}

function Masthead({ copy }: { copy: ProfileContent }) {
  return (
    <div className="on-sign relative overflow-hidden bg-sign-lit text-white print:overflow-visible print:bg-none print:text-ink">
      <div className="relative z-10 mx-auto max-w-[76rem] px-5 pt-12 lg:pb-40 lg:pt-20 print:max-w-none print:p-0">
        <h1 className="max-w-2xl text-[clamp(3rem,7vw,5.5rem)] font-black leading-[0.96] tracking-[-0.03em] print:max-w-none print:text-4xl">
          {copy.hero.name}
        </h1>
        <p className="mt-5 text-xl font-bold leading-7 text-plate md:text-2xl print:mt-1 print:text-lg print:text-sign">
          {copy.hero.role}
        </p>
        <div className="mt-6 grid max-w-xl gap-4 text-lg leading-8 text-white/90 print:mt-3 print:max-w-none print:gap-2 print:text-base print:leading-6 print:text-ink">
          {copy.hero.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-3 hidden flex-wrap gap-x-4 text-sm print:flex">
          <span>{copy.hero.location}</span>
          {[EMAIL, ...PROFILES.map((profile) => profile.text), SITE].map((text) => (
            <span key={text}>{text}</span>
          ))}
        </p>
      </div>
      <TrafficMap
        alt={copy.thesis.mapAlt}
        centerY={0.4}
        pauseLabel={copy.labels.pauseMap}
        playLabel={copy.labels.playMap}
      />
    </div>
  );
}

function Contact({ copy }: { copy: ProfileContent }) {
  const links = [{ href: `mailto:${EMAIL}`, text: EMAIL, icon: Mail }, ...PROFILES];

  return (
    <div className="pt-10 print:hidden">
      <address className="grid gap-1 not-italic">
        <p className="flex items-center gap-3 py-1.5">
          <MapPin size={18} className="shrink-0 text-sign" aria-hidden="true" />
          {copy.hero.location}
        </p>
        {links.map(({ href, text, icon: Icon }) => (
          <a
            key={href}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="flex items-center gap-3 py-1.5 font-semibold underline decoration-transparent underline-offset-4 transition-colors hover:text-sign hover:decoration-sign"
          >
            <Icon size={18} className="shrink-0 text-sign" aria-hidden="true" />
            <span className="break-all">{text}</span>
          </a>
        ))}
      </address>
      <button
        type="button"
        onClick={() => window.print()}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-plate px-4 py-3.5 font-bold text-ink shadow-raised transition-transform hover:-translate-y-0.5 active:translate-y-0"
      >
        <Download size={18} aria-hidden="true" />
        {copy.labels.savePdf}
      </button>
      <p className="mt-4 leading-6 text-slate">{copy.hero.availability}</p>
    </div>
  );
}

/** Experience along a road that fills in as the reader moves down. */
function Timeline({ items }: { items: ExperienceItem[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      if (!listRef.current || !progressRef.current) return;
      const { top, height } = listRef.current.getBoundingClientRect();
      const progress = (window.innerHeight * 0.6 - top) / height;
      progressRef.current.style.transform = `scaleY(${Math.min(1, Math.max(0, progress))})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <ol
      ref={listRef}
      className="relative grid gap-11 [--rail:0.6rem] sm:[--rail:10.25rem] print:block print:space-y-5"
    >
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[var(--rail)] top-2 w-1 -translate-x-1/2 overflow-hidden rounded-full bg-road/60 print:hidden"
      >
        <span ref={progressRef} className="block h-full origin-top bg-sign" />
      </span>
      {items.map((item, index) => (
        <li
          key={`${item.company}-${item.role}`}
          className="relative grid break-inside-avoid gap-y-1 pl-9 sm:grid-cols-[9rem_1fr] sm:gap-x-12 sm:pl-0 print:gap-x-4"
        >
          <span
            aria-hidden="true"
            className={`absolute left-[var(--rail)] top-1 size-5 -translate-x-1/2 rounded-full border-4 border-sign print:hidden ${
              index === 0 ? "bg-plate shadow-[0_0_0_6px_rgba(255,207,0,.3)]" : "bg-white"
            }`}
          />
          <p className="leading-6 text-slate sm:pt-0.5">{item.period.replace(/ (?=\d|–)/g, "\u00a0")}</p>
          <div>
            <h3 className="text-xl font-bold leading-7">{item.role}</h3>
            <p className="font-semibold text-sign">
              {item.company}
              {item.location ? <span className="font-normal text-slate">, {item.location}</span> : null}
            </p>
            <Bullets items={item.highlights} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function Project({ project, labels }: { project: ProjectItem; labels: ProfileContent["labels"] }) {
  const links = [
    { href: project.githubUrl, text: labels.viewCode, icon: Github },
    { href: project.demoUrl, text: labels.viewDemo, icon: Globe },
  ];

  return (
    <li className="group relative isolate break-inside-avoid overflow-hidden rounded-2xl bg-sign-lit text-white shadow-sheet print:rounded-none print:bg-none print:text-ink print:shadow-none">
      {project.image ? (
        <div className="overflow-hidden [mask-image:linear-gradient(black_65%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:w-[58%] lg:[mask-image:linear-gradient(to_left,black_50%,transparent_92%)] print:hidden">
          <img
            src={project.image.src}
            alt={project.image.alt}
            loading="lazy"
            className="aspect-[2/1] w-full object-cover mix-blend-screen transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none sm:aspect-[21/9] lg:aspect-auto lg:h-full"
          />
        </div>
      ) : null}
      <div className="p-6 sm:p-9 lg:w-[54%] lg:p-12 print:w-auto print:p-0">
        <h3 className="text-2xl font-extrabold leading-8 tracking-tight print:text-xl print:font-bold print:leading-7">
          {project.title}
        </h3>
        {project.context ? <p className="mt-1 font-semibold text-plate print:mt-0 print:text-sign">{project.context}</p> : null}
        <p className="mt-4 max-w-[70ch] leading-7 text-white/90 print:mt-1 print:max-w-none print:leading-5 print:text-ink">
          {project.description}
        </p>
        <Bullets items={project.highlights} onSign />
        <div className="mt-5 print:mt-2">
          <Chips items={project.stack} onSign />
        </div>
        <p className="on-sign mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 font-bold print:hidden">
          {project.pageUrl ? (
            // The link covers the whole card.
            <a
              href={project.pageUrl}
              className="inline-flex items-center gap-2 rounded-lg bg-plate px-5 py-3 text-ink shadow-raised after:absolute after:inset-0"
            >
              {labels.viewProject}
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </a>
          ) : null}
          {links.map(({ href, text, icon: Icon }) =>
            href ? (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 inline-flex items-center gap-2 py-2 hover:underline"
              >
                <Icon size={18} aria-hidden="true" />
                {text}
              </a>
            ) : null
          )}
        </p>
      </div>
    </li>
  );
}

function Chips({ items, onSign = false }: { items: string[]; onSign?: boolean }) {
  return (
    <>
      <ul className="flex flex-wrap gap-2 print:hidden">
        {items.map((item) => (
          <li
            key={item}
            className={`rounded-md px-2.5 py-1 text-[0.95rem] font-semibold leading-6 ${
              onSign ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-white text-ink shadow-raised ring-1 ring-road/50"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
      <span className="hidden leading-6 text-slate print:inline">{items.join(", ")}</span>
    </>
  );
}

function Bullets({ items, onSign = false }: { items: string[]; onSign?: boolean }) {
  return (
    <ul
      className={`mt-3 grid max-w-[70ch] list-disc gap-1.5 pl-5 leading-7 print:mt-1 print:max-w-none print:gap-0 print:leading-5 print:marker:text-sign ${
        onSign ? "text-white/90 marker:text-plate print:text-ink" : "marker:text-sign"
      }`}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Section({
  id,
  title,
  icon: Icon,
  className = "",
  children,
}: {
  id?: string;
  title: string;
  icon: LucideIcon;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`pt-12 print:pt-5 ${className}`}>
      <h2 className="mb-7 flex items-center gap-3 text-2xl font-extrabold tracking-tight text-sign print:mb-3 print:block print:break-after-avoid print:border-b-2 print:border-sign print:pb-1 print:text-lg">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-lg bg-sign-lit text-plate shadow-raised print:hidden"
        >
          <Icon size={20} />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
