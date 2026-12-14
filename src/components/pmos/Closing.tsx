import { ArrowUpRight } from "lucide-react"
import { Reveal } from "../Reveal.tsx"

export function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="border-t border-line px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 id="closing-heading" className="max-w-3xl font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">
            The agent does the assembly. I keep the judgment.
          </h2>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 text-sm text-ink transition hover:border-accent hover:text-accent"
          >
            Talk to me about how I work
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
