import type { Finding, ProfileContent } from "../types";

export function Thesis({ copy }: { copy: ProfileContent["thesis"] }) {
  return (
    <section id="thesis" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
        {copy.title}
      </h2>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className="grid content-start gap-5 text-lg leading-8 md:text-xl md:leading-9">
          {copy.summary.map((paragraph) => (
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

      <h3 className="mt-20 text-2xl font-bold tracking-tight md:text-3xl">{copy.pipelineTitle}</h3>
      {/* The road: one continuous line, one stop per stage. */}
      <ol className="mt-8 grid gap-0 lg:grid-cols-5">
        {copy.pipeline.map((stage) => (
          <li
            key={stage.name}
            className="relative border-l-4 border-sign pb-8 pl-7 last:pb-0 lg:border-l-0 lg:border-t-4 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-7"
          >
            <span
              aria-hidden="true"
              className="absolute -left-3 top-0 size-5 rounded-full border-4 border-sign bg-plate lg:-top-3 lg:left-0"
            />
            <p className="text-lg font-bold leading-6">{stage.name}</p>
            <p className="mt-2 max-w-prose leading-6 text-slate">{stage.detail}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-20 text-2xl font-bold tracking-tight md:text-3xl">{copy.findingsTitle}</h3>
      <div className="mt-8 grid gap-12">
        {copy.findings.map((finding) => (
          <FindingRow key={finding.title} finding={finding} />
        ))}
      </div>

      <h3 className="mt-20 text-2xl font-bold tracking-tight md:text-3xl">{copy.outputsTitle}</h3>
      <ul className="mt-8 grid gap-10 md:grid-cols-2 md:gap-14">
        {copy.outputs.map((output) => (
          <li key={output.title}>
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
    <article className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <h4 className="text-xl font-bold leading-7">{finding.title}</h4>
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
                className={`mt-1 h-3 min-w-[3px] rounded-r ${bar.highlight ? "bg-sign" : "bg-road"}`}
                style={{ width: `${(bar.value / max) * 100}%` }}
              />
            </div>
          ))}
        </dl>
      </figure>
    </article>
  );
}
