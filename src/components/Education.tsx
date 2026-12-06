import { education } from "../content.ts"
import { Reveal } from "./Reveal.tsx"

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="mt-12">
        <Reveal>
          <h2
            id="education-heading"
            className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase"
          >
            Education
          </h2>
        </Reveal>
        <div className="mt-6 border-b border-line">
          {education.map((item) => (
            <Reveal key={item.school}>
              <article className="grid gap-4 border-t border-line py-8 md:grid-cols-[11rem_1fr] md:items-center md:gap-10">
                <p className="text-sm text-mute">{item.period}</p>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight md:text-3xl">{item.school}</h3>
                    <p className="mt-2 text-sm text-mute">{item.credential}</p>
                  </div>
                  <img
                    src={`${import.meta.env.BASE_URL}logos/${item.logo}`}
                    alt=""
                    className="h-14 w-auto max-w-[14rem] object-contain"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
    </section>
  )
}
