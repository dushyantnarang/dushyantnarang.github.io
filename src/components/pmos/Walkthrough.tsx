import { SystemDemo } from "../../demos/SystemDemo.tsx"
import { Reveal } from "../Reveal.tsx"
import { SectionHeader } from "./SectionHeader.tsx"

const beats = [
  "The request is one phrase. Everything after it is the system.",
  "The agent reads context first, so it knows what is already logged.",
  "Rules set the limits before any tool is touched.",
  "The skill supplies the procedure. The tools supply live data.",
  "I approve rows. Only then does anything get written.",
]

export function Walkthrough() {
  return (
    <section aria-labelledby="walkthrough-heading" className="border-t border-line px-6 py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeader
            id="walkthrough-heading"
            eyebrow="End to end"
            title="One request through every layer"
            lede="The weekly signal digest is the clearest example. It touches context, a rule, a skill, four tools, and a human decision."
          />
          <Reveal delay={0.06}>
            <ul className="mt-8 space-y-3 border-t border-line pt-6">
              {beats.map((beat) => (
                <li key={beat} className="grid grid-cols-[0.75rem_1fr] gap-3 text-sm leading-relaxed text-mute">
                  <span className="mt-2 block h-px w-3 bg-accent" />
                  <span>{beat}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <SystemDemo />
        </Reveal>
      </div>
    </section>
  )
}
