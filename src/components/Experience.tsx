import { experience } from "../content.ts"
import { Reveal } from "./Reveal.tsx"

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="px-6 py-12 md:py-14">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">Experience</p>
          <h2 id="experience-heading" className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">
            Seven years in product
          </h2>
        </Reveal>
        <div className="mt-8 border-b border-line">
          {experience.map((role) => (
            <Reveal key={role.company}>
              <article className="grid gap-4 border-t border-line py-8 md:grid-cols-[11rem_1fr] md:gap-10">
                <p className="text-sm text-mute">{role.period}</p>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h3 className="font-serif text-3xl tracking-tight md:text-4xl">{role.company}</h3>
                    <img
                      src={`${import.meta.env.BASE_URL}logos/${role.logo}`}
                      alt=""
                      className="h-8 w-auto max-w-[10rem] object-contain"
                    />
                  </div>
                  <p className="mt-2 text-sm text-accent">
                    {role.role}
                    {role.page ? (
                      <>
                        {" "}
                        <a href={role.page.href} className="underline">
                          {role.page.label}
                        </a>
                      </>
                    ) : null}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mute">{role.context}</p>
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
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
