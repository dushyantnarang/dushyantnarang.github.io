import type { ReactElement } from "react"
import { workGroups, type CaseStudy, type DemoKind } from "../content.ts"
import { ChatDemo } from "../demos/ChatDemo.tsx"
import { CopilotDemo } from "../demos/CopilotDemo.tsx"
import { Reveal } from "./Reveal.tsx"

const demos: Record<DemoKind, () => ReactElement> = {
  chat: ChatDemo,
  copilot: CopilotDemo,
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="px-6 pt-28 pb-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">Work</p>
          <h2 id="work-heading" className="mt-3 font-serif text-5xl tracking-tight text-ink md:text-6xl">
            Selected Work
          </h2>
        </Reveal>

        <div className="mt-12 space-y-16">
          {workGroups.map((group) => (
            <section key={group.id} aria-labelledby={`${group.id}-heading`}>
              <h3 id={`${group.id}-heading`} className="font-serif text-2xl tracking-tight text-ink md:text-3xl">
                {group.company} ({group.period})
              </h3>
              <div className="mt-6 space-y-12">
                {group.studies.map((study, index) => (
                  <CaseStudyBlock key={study.id} study={study} flip={index % 2 === 1} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudyBlock({ study, flip }: { study: CaseStudy; flip: boolean }) {
  return (
    <article
      id={study.id}
      className="grid scroll-mt-24 items-center gap-8 border-t border-line pt-10 lg:grid-cols-2 lg:gap-12"
    >
      <Reveal className={flip ? "lg:order-2" : undefined}>
        <h4 className="font-serif text-4xl tracking-tight md:text-5xl">{study.title}</h4>
        <dl className="mt-8 space-y-6">
          <div>
            <dt className="text-[11px] font-medium tracking-[0.18em] text-ink uppercase">Job</dt>
            <dd className="mt-2 text-sm leading-relaxed text-mute">{study.job}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium tracking-[0.18em] text-ink uppercase">Decision</dt>
            <dd className="mt-2 text-sm leading-relaxed text-mute">{study.decision}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium tracking-[0.18em] text-ink uppercase">Outcome</dt>
            <dd className="mt-2 text-sm leading-relaxed text-mute">{study.outcome}</dd>
          </div>
        </dl>
        {study.stats ? (
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {study.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-2xl text-ink md:text-3xl">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-mute">{stat.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {study.id === "mya-chat" ? (
          <a href="/work/mya-chat" className="mt-8 inline-flex text-sm text-accent transition hover:text-ink">
            How Mya Chat works
          </a>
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
        <StudyMedia study={study} />
      </Reveal>
    </article>
  )
}

function StudyMedia({ study }: { study: CaseStudy }) {
  if (study.image) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}${study.image}`}
        alt={study.imageAlt ?? ""}
        className="w-full border border-line"
      />
    )
  }

  if (!study.demo) return null
  const Demo = demos[study.demo]
  return <Demo />
}
