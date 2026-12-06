import type { ReactElement } from "react"
import { caseStudies, sideProject, type CaseStudy, type DemoKind } from "../content.ts"
import { ChatDemo } from "../demos/ChatDemo.tsx"
import { CopilotDemo } from "../demos/CopilotDemo.tsx"
import { WorkflowDemo } from "../demos/WorkflowDemo.tsx"
import { Reveal } from "./Reveal.tsx"

const demos: Record<DemoKind, () => ReactElement> = {
  chat: ChatDemo,
  copilot: CopilotDemo,
  workflow: WorkflowDemo,
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">
            Selected work
          </p>
          <h2 id="work-heading" className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">
            Products in market
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mute">
            Conversational capture, an in-product copilot, and automation on the lead record.
          </p>
        </Reveal>

        <div className="mt-20 space-y-24 md:space-y-32">
          {caseStudies.map((study, index) => (
            <CaseStudyBlock key={study.id} study={study} flip={index % 2 === 1} />
          ))}
        </div>

        <Reveal className="mt-24">
          <article className="rounded-3xl border border-line bg-surface p-8 md:p-10">
            <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">
              {sideProject.index}
            </p>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-serif text-3xl tracking-tight md:text-4xl">{sideProject.title}</h3>
              <p className="text-sm text-mute">
                {sideProject.org}, {sideProject.period}
              </p>
            </div>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-mute">{sideProject.summary}</p>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

function CaseStudyBlock({ study, flip }: { study: CaseStudy; flip: boolean }) {
  const Demo = demos[study.demo]

  return (
    <article className="grid items-center gap-12 border-t border-line pt-16 lg:grid-cols-2 lg:gap-16">
      <Reveal className={flip ? "lg:order-2" : undefined}>
        <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">{study.index}</p>
        <h3 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">{study.title}</h3>
        <p className="mt-3 text-sm text-mute">
          {study.org}, {study.period}
        </p>
        <dl className="mt-8 space-y-6">
          <div>
            <dt className="text-[11px] font-medium tracking-[0.18em] text-paper uppercase">Job</dt>
            <dd className="mt-2 text-sm leading-relaxed text-mute">{study.job}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium tracking-[0.18em] text-paper uppercase">Decision</dt>
            <dd className="mt-2 text-sm leading-relaxed text-mute">{study.decision}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium tracking-[0.18em] text-paper uppercase">Outcome</dt>
            <dd className="mt-2 text-sm leading-relaxed text-mute">{study.outcome}</dd>
          </div>
        </dl>
        {study.stats ? (
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {study.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-2xl text-paper md:text-3xl">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-mute">{stat.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {study.points ? (
          <ul className="mt-8 space-y-3 border-t border-line pt-6">
            {study.points.map((point) => (
              <li key={point} className="grid grid-cols-[0.75rem_1fr] gap-3 text-sm leading-relaxed text-mute">
                <span className="mt-2 block h-px w-3 bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </Reveal>
      <Reveal className={flip ? "lg:order-1" : undefined} delay={0.08}>
        <Demo />
      </Reveal>
    </article>
  )
}
