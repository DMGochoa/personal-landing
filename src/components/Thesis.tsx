import { Camera, Database, Layers, ScanEye, Waypoints } from "lucide-react";
import type { Finding, ProfileContent } from "../types";

/** Same order as `pipeline` in the content: camera, vision, Kafka, Spark, PostgreSQL. */
const STAGE_ICONS = [Camera, ScanEye, Waypoints, Layers, Database];

/** Body of the thesis page. The first summary paragraph is shown in the page header. */
export function Thesis({ copy }: { copy: ProfileContent["thesis"] }) {
  return (
    <section className="mx-auto max-w-[76rem] px-5 py-16 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className="grid content-start gap-5 text-lg leading-8 md:text-xl md:leading-9">
          {copy.summary.slice(1).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="grid content-start gap-5">
          {copy.facts.map((fact) => (
            <div key={fact.label} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="text-slate">{fact.label}</dt>
              <dd className="font-semibold leading-6">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="on-sign mt-16 rounded-2xl bg-sign-lit p-7 text-white shadow-sheet md:p-12">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.pipelineTitle}</h2>
        {/* The road: one continuous line, one stop per stage. */}
        <ol className="mt-10 grid lg:grid-cols-5">
          {copy.pipeline.map((stage, index) => {
            const Icon = STAGE_ICONS[index % STAGE_ICONS.length];
            return (
              <li
                key={stage.name}
                className="relative border-l-2 border-white/30 pb-9 pl-10 last:border-transparent last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-10 lg:last:border-white/30"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.4rem] -top-1 grid size-11 place-items-center rounded-full bg-plate text-ink shadow-[0_0_0_6px_rgba(255,207,0,.16)] lg:-top-[1.4rem] lg:left-0"
                >
                  <Icon size={20} />
                </span>
                <p className="text-lg font-bold leading-6">{stage.name}</p>
                <p className="mt-2 max-w-prose leading-6 text-white/80">{stage.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>

      <h2 className="mt-20 text-2xl font-bold tracking-tight md:text-3xl">{copy.findingsTitle}</h2>
      <div className="mt-8 grid gap-6">
        {copy.findings.map((finding) => (
          <FindingRow key={finding.title} finding={finding} />
        ))}
      </div>

      <h2 className="mt-20 text-2xl font-bold tracking-tight md:text-3xl">{copy.outputsTitle}</h2>
      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {copy.outputs.map((output) => (
          <li key={output.title} className="rounded-2xl border-t-4 border-plate bg-white p-7 shadow-raised md:p-8">
            <p className="text-lg font-bold leading-7">{output.title}</p>
            <p className="mt-2 font-semibold leading-6 text-sign">{output.status}</p>
            <p className="mt-2 leading-6 text-slate">{output.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FindingRow({ finding }: { finding: Finding }) {
  const max = Math.max(...finding.bars.map((bar) => bar.value));

  return (
    <article className="grid gap-7 rounded-2xl bg-white p-7 shadow-raised md:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div>
        <h3 className="text-xl font-bold leading-7">{finding.title}</h3>
        <p className="mt-2 max-w-prose leading-7 text-slate">{finding.body}</p>
      </div>
      <figure>
        <figcaption className="text-slate">{finding.measure}</figcaption>
        <dl className="mt-3 grid gap-4">
          {finding.bars.map((bar) => (
            <div key={bar.label}>
              <div className="flex items-baseline justify-between gap-4">
                <dt className={bar.highlight ? "font-bold" : undefined}>{bar.label}</dt>
                <dd className={`text-xl tabular-nums ${bar.highlight ? "font-extrabold" : "font-semibold"}`}>
                  {bar.display}
                </dd>
              </div>
              <div
                aria-hidden="true"
                className={`mt-1 h-4 min-w-[4px] rounded-r ${bar.highlight ? "bg-sign" : "bg-road"}`}
                style={{ width: `${(bar.value / max) * 100}%` }}
              />
            </div>
          ))}
        </dl>
      </figure>
    </article>
  );
}
