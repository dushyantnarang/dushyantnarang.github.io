import { layers } from "../../pmOsContent.ts"
import { Reveal } from "../Reveal.tsx"
import { SectionHeader } from "./SectionHeader.tsx"

export function Layers() {
  return (
    <section aria-labelledby="layers-heading" className="border-t border-line px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="layers-heading"
          eyebrow="The structure"
          title="Five layers, each with one job"
          lede="Splitting the system this way keeps each part small. A rule that belongs in a skill makes every chat slower. A skill without context makes the same mistake twice."
        />
        <ol className="mt-10 space-y-4">
          {layers.map((layer, index) => {
            const Icon = layer.icon
            return (
              <Reveal key={layer.id} delay={index * 0.04}>
                <li className="grid gap-5 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[14rem_1fr_1fr] md:gap-8">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-accent">
                      <Icon size={18} strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="text-[11px] tracking-[0.18em] text-mute uppercase">Layer {index + 1}</p>
                      <h3 className="font-serif text-2xl tracking-tight text-ink">{layer.name}</h3>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-ink">{layer.what}</p>
                    <p className="mt-3 text-sm leading-relaxed text-mute">
                      <span className="text-[11px] tracking-[0.18em] text-ink uppercase">Example </span>
                      {layer.example}
                    </p>
                  </div>
                  <p className="border-t border-line pt-4 text-sm leading-relaxed text-mute md:border-t-0 md:border-l md:pt-0 md:pl-8">
                    <span className="block text-[11px] tracking-[0.18em] text-ink uppercase">The test</span>
                    <span className="mt-1 block">{layer.why}</span>
                  </p>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
