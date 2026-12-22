import { myaChatStory } from "../chatStory.ts"
import { Nav } from "../components/Nav.tsx"
import { Reveal } from "../components/Reveal.tsx"

export function MyaChatStory() {
  return (
    <>
      <Nav />
      <main className="px-6 pt-28 pb-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">{myaChatStory.eyebrow}</p>
            <h1 className="mt-3 font-serif text-5xl tracking-tight text-ink md:text-6xl">{myaChatStory.title}</h1>
            <p className="mt-6 max-w-3xl font-serif text-2xl leading-snug text-ink italic md:text-3xl">
              {myaChatStory.lede}
            </p>
          </Reveal>

          <div className="mt-14 space-y-12">
            {myaChatStory.sections.map((section) => (
              <Reveal key={section.title}>
                <section className="border-t border-line pt-8">
                  <h2 className="font-serif text-3xl tracking-tight text-ink md:text-4xl">{section.title}</h2>
                  <div className="mt-4 max-w-3xl space-y-4 text-sm leading-relaxed text-mute">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.points ? (
                    <ul className="mt-6 max-w-3xl space-y-3">
                      {section.points.map((point) => (
                        <li key={point} className="grid grid-cols-[0.75rem_1fr] gap-3 text-sm leading-relaxed text-mute">
                          <span className="mt-2 block h-px w-3 bg-accent" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4">
              {myaChatStory.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-serif text-3xl text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-mute">{stat.label}</dd>
                </div>
              ))}
            </dl>
            <a href="/work#mya-chat" className="mt-10 inline-flex text-sm text-accent transition hover:text-ink">
              Back to Mya Chat
            </a>
          </Reveal>
        </div>
      </main>
    </>
  )
}
