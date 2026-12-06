import { profile } from "../content.ts"
import { CompanyLogos } from "./CompanyLogos.tsx"
import { Reveal } from "./Reveal.tsx"

export function Hero() {
  return (
    <section id="top" className="flex min-h-[100svh] flex-col justify-center px-6 py-28">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">
            {profile.role}, {profile.location}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-5xl font-serif text-[clamp(3.25rem,8vw,7.25rem)] leading-[0.92] tracking-tight text-ink">
            {profile.name}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mute md:text-xl">
            {profile.headline}
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-accent"
            >
              Selected work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm text-ink transition hover:border-accent hover:text-accent"
            >
              Email
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.24}>
          <CompanyLogos className="mt-16 border-t border-line pt-8" />
        </Reveal>
      </div>
    </section>
  )
}
