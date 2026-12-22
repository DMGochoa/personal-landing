import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Resume } from "./components/Resume";
import { ThesisPage } from "./components/ThesisPage";
import { content } from "./content";
import type { Locale, ProfileContent } from "./types";

/** Each page has its own HTML entry (see vite.config.ts); all of them load this app. */
const THESIS_PATH = "/projects/smart-city-cameras";
const sections = ["experience", "projects", "skills", "education"] as const;

function getInitialLocale(): Locale {
  return window.localStorage.getItem("locale") === "es" ? "es" : "en";
}

function updateDocumentMeta(locale: Locale, meta: ProfileContent["meta"]) {
  document.documentElement.lang = locale;
  document.title = meta.title;

  const setMeta = (selector: string, value: string) =>
    document.querySelector(selector)?.setAttribute("content", value);
  setMeta("meta[name='description']", meta.description);
  setMeta("meta[property='og:title']", meta.title);
  setMeta("meta[property='og:description']", meta.description);
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const copy = content[locale];
  const isThesis = window.location.pathname.startsWith(THESIS_PATH);

  useEffect(() => {
    window.localStorage.setItem("locale", locale);
    updateDocumentMeta(locale, isThesis ? copy.thesis.meta : copy.meta);
  }, [copy, isThesis, locale]);

  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-mist font-sans text-ink print:bg-white">
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-plate px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 print:hidden"
      >
        {copy.labels.skipToContent}
      </a>
      <header className="on-sign sticky top-0 z-50 border-b border-white/10 bg-[#06352a] text-white print:hidden">
        <div className="mx-auto flex max-w-[76rem] items-center justify-between gap-4 px-5 py-3">
          {isThesis ? null : (
            <a href="#main" className="py-2 font-bold sm:hidden">
              Diego Moreno
            </a>
          )}
          {isThesis ? (
            <a href="/#projects" className="flex items-center gap-2 py-2 font-bold">
              <ArrowLeft size={20} aria-hidden="true" />
              {copy.labels.backToCv}
            </a>
          ) : (
            <nav className="hidden gap-7 sm:flex">
              {sections.map((id) => (
                <a key={id} href={`#${id}`} className="py-2 font-medium text-white/85 hover:text-white">
                  {copy.nav[id]}
                </a>
              ))}
            </nav>
          )}
          <LanguageToggle locale={locale} setLocale={setLocale} label={copy.labels.language} />
        </div>
      </header>

      <main id="main">{isThesis ? <ThesisPage copy={copy} /> : <Resume copy={copy} />}</main>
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
    <div role="group" aria-label={label} className="flex shrink-0">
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
  );
}
