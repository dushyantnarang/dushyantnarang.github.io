import { outcomes } from "../content.ts"
import { Reveal } from "./Reveal.tsx"

export function Outcomes() {
  return (
    <section aria-label="Measured outcomes" className="border-y border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {outcomes.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.05}>
            <p className="font-serif text-5xl tracking-tight text-paper md:text-6xl">{item.value}</p>
            <p className="mt-3 text-sm font-medium text-paper">{item.label}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-mute">{item.caption}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
