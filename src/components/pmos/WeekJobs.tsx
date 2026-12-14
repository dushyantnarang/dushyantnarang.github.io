import { ShieldCheck } from "lucide-react"
import { weekJobs } from "../../pmOsContent.ts"
import { Reveal } from "../Reveal.tsx"
import { SectionHeader } from "./SectionHeader.tsx"

export function WeekJobs() {
  return (
    <section aria-labelledby="week-heading" className="border-t border-line px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="week-heading"
          eyebrow="A PM's week"
          title="Six jobs, six skills"
          lede="Each job has a moment where context gets lost. Each skill carries the context for it and stops at an approval gate."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {weekJobs.map((job, index) => {
            const Icon = job.icon
            return (
              <Reveal key={job.id} delay={(index % 3) * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-full border border-line text-accent">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl tracking-tight text-ink">{job.job}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{job.moment}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <li key={skill} className="rounded-full bg-paper px-3 py-1 font-mono text-[11px] text-ink">
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{job.does}</p>
                  <p className="mt-auto flex items-start gap-2 border-t border-line pt-4 text-xs leading-relaxed text-mute">
                    <ShieldCheck size={14} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
                    <span>{job.gate}</span>
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
