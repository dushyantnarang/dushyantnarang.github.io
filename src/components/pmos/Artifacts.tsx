import { artifacts } from "../../pmOsContent.ts"
import { Reveal } from "../Reveal.tsx"
import { SectionHeader } from "./SectionHeader.tsx"

export function Artifacts() {
  return (
    <section aria-labelledby="artifacts-heading" className="border-t border-line px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="artifacts-heading"
          eyebrow="Artifacts"
          title="What the system is made of"
          lede="Four artifacts from the vault, sanitized. Names, tickets, and clients are removed, and the log entries are examples."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {artifacts.map((artifact, index) => (
            <Reveal key={artifact.id} className="min-w-0" delay={(index % 2) * 0.06}>
              <figure className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-stage-line bg-stage">
                <figcaption className="flex items-center justify-between gap-3 border-b border-stage-line px-5 py-3">
                  <span className="text-[11px] tracking-[0.18em] text-glow uppercase">{artifact.title}</span>
                  <code className="truncate font-mono text-[11px] text-stage-muted">{artifact.file}</code>
                </figcaption>
                <pre className="flex-1 overflow-x-auto px-5 py-4 font-mono text-[12px] leading-relaxed whitespace-pre text-stage-text">
                  {artifact.body}
                </pre>
                <p className="border-t border-stage-line px-5 py-3 text-xs leading-relaxed text-stage-muted">
                  {artifact.caption}
                </p>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
