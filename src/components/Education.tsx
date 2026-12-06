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
                <div className="flex items-center justify-between gap-6">
                  <div className="min-w-0">
                    <h3 className="font-serif text-3xl tracking-tight text-ink md:text-4xl">{item.school}</h3>
                    <p className="mt-2 text-sm text-accent">
                      {item.credential}
                      <span className="text-mute"> · {item.period}</span>
                    </p>
                  </div>
                  <img
                    src={`${import.meta.env.BASE_URL}logos/${item.logo}`}
                    alt=""
                    className="h-10 w-36 shrink-0 object-contain object-right"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
    </section>
  )
}
