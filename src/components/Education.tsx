import { credentials, education } from "../content.ts"
import { Reveal } from "./Reveal.tsx"

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">Education</p>
          <h2 id="education-heading" className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">
            Study and credentials
          </h2>
        </Reveal>
        <div className="mt-14 border-b border-line">
          {education.map((item) => (
            <Reveal key={item.school}>
              <article className="grid gap-3 border-t border-line py-8 md:grid-cols-[11rem_1fr] md:items-baseline md:gap-12">
                <p className="text-sm text-mute">{item.period}</p>
                <div>
                  <h3 className="font-serif text-2xl tracking-tight md:text-3xl">{item.school}</h3>
                  <p className="mt-2 text-sm text-mute">{item.credential}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {credentials.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line px-4 py-2 text-sm text-mute"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
