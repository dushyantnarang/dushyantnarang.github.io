import { education } from "../content.ts"
import { Reveal } from "./Reveal.tsx"

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="px-6 py-12 md:py-14">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 id="education-heading" className="font-serif text-4xl tracking-tight md:text-5xl">
            Education
          </h2>
        </Reveal>
        <div className="mt-8 border-b border-line">
          {education.map((item) => (
            <Reveal key={item.school}>
              <article className="grid gap-3 border-t border-line py-8 md:grid-cols-[11rem_1fr] md:items-center md:gap-12">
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
      </div>
    </section>
  )
}
