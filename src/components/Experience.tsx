import { experience } from "../content.ts"
import { Reveal } from "./Reveal.tsx"

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="mt-12">
        <Reveal>
          <h2 id="experience-heading" className="font-serif text-2xl tracking-tight text-ink md:text-3xl">
            Experience
          </h2>
        </Reveal>
        <div className="mt-6 border-b border-line">
          {experience.map((role) => (
            <Reveal key={role.company}>
              <article className="border-t border-line py-8">
                <div className="flex items-center justify-between gap-6">
                  <div className="min-w-0">
                    <h3 className="font-serif text-3xl tracking-tight text-ink md:text-4xl">{role.company}</h3>
                    <p className="mt-2 text-sm text-accent">
                      {role.role}
                      <span className="text-mute"> · {role.period}</span>
                    </p>
                  </div>
                  <img
                    src={`${import.meta.env.BASE_URL}logos/${role.logo}`}
                    alt=""
                    className="h-10 w-36 shrink-0 object-contain object-right"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-mute">{role.context}</p>
                <ul className="mt-6 space-y-3">
                    {role.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="grid grid-cols-[0.75rem_1fr] gap-3 text-sm leading-relaxed text-mute"
                      >
                        <span className="mt-2 block h-px w-3 bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
    </section>
  )
}
