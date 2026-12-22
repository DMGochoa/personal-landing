import type { ProfileContent } from "../types";
import { Thesis } from "./Thesis";
import { TrafficMap } from "./TrafficMap";

/** Page of its own for the thesis project: animated map, then the case study. */
export function ThesisPage({ copy }: { copy: ProfileContent }) {
  const { thesis, labels } = copy;

  return (
    <>
      <div className="on-sign relative overflow-hidden bg-sign-lit text-white lg:flex lg:min-h-[min(44rem,calc(100vh-4.25rem))] lg:flex-col">
        <div className="relative z-10 mx-auto w-full max-w-[76rem] px-5 pb-6 pt-12 lg:my-auto lg:py-10">
          <div className="max-w-lg">
            <h1 className="text-[clamp(2.75rem,5.5vw,4.5rem)] font-black leading-none tracking-[-0.03em]">
              {thesis.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/90">{thesis.summary[0]}</p>
          </div>
        </div>
        <TrafficMap
          alt={thesis.mapAlt}
          caption={thesis.mapCaption}
          pauseLabel={labels.pauseMap}
          playLabel={labels.playMap}
        />
      </div>
      <Thesis copy={thesis} />
      <p className="mx-auto max-w-[76rem] px-5 pb-24">
        <a href="/#projects" className="rounded-md bg-sign px-5 py-3 shadow-raised transition-transform hover:-translate-y-0.5 text-lg font-bold text-white hover:bg-ink">
          {labels.backToCv}
        </a>
      </p>
    </>
  );
}
