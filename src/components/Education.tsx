import { education } from "../content.ts"
import { Reveal } from "./Reveal.tsx"

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="mt-12">
        <Reveal>
          <h2 id="education-heading" className="font-serif text-2xl tracking-tight text-ink md:text-3xl">
            Education
          </h2>
        </Reveal>
        <div className="mt-6 border-b border-line">
          {education.map((item) => (
            <Reveal key={item.school}>
              <article className="border-t border-line py-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-serif text-3xl tracking-tight md:text-4xl">{item.school}</h3>
                  <img
                    src={`${import.meta.env.BASE_URL}logos/${item.logo}`}
                    alt=""
                    className="h-8 w-auto max-w-[10rem] object-contain"
                  />
                </div>
                <p className="mt-2 text-sm text-accent">
                  {item.credential}
                  <span className="text-mute"> · {item.period}</span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
    </section>
  )
}
