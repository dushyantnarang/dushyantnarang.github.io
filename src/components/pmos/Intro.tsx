import { pmOsIntro, pmOsStats } from "../../pmOsContent.ts"
import { Reveal } from "../Reveal.tsx"

export function Intro() {
  return (
    <section aria-labelledby="pm-os-heading" className="px-6 pt-28 pb-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">{pmOsIntro.eyebrow}</p>
          <h1
            id="pm-os-heading"
            className="mt-3 max-w-4xl font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] tracking-tight text-ink"
          >
            {pmOsIntro.title}
          </h1>
          <p className="mt-6 max-w-3xl font-serif text-2xl leading-snug text-ink italic md:text-3xl">
            {pmOsIntro.lede}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <div className="max-w-2xl space-y-5 text-base leading-relaxed text-mute">
              {pmOsIntro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {pmOsStats.map((stat) => (
                <div key={stat.label} className="bg-surface p-5">
                  <dt className="font-serif text-5xl tracking-tight text-ink">{stat.value}</dt>
                  <dd className="mt-2 text-[11px] leading-snug tracking-wide text-mute uppercase">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
