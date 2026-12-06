import { Nav } from "../components/Nav.tsx"
import { Work } from "../components/Work.tsx"

const demo = `${import.meta.env.BASE_URL}ps-buddy.gif`

export function WorkPage() {
  return (
    <>
      <Nav />
      <main>
        <Work />
        <section id="ps-buddy" className="scroll-mt-24 border-t border-line px-6 py-12 md:py-14">
          <div className="mx-auto max-w-6xl">
            <p className="font-serif text-2xl tracking-tight text-ink md:text-3xl">
              Earlier work | Pluralsight (2023 - 2024)
            </p>
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <img
                src={demo}
                alt="PS Buddy answering a learner inside a Pluralsight lab"
                className="w-full border border-line"
              />
              <div>
                <h2 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">
                  Seamless learning | PS Buddy
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-mute">
                  PS Buddy is a generative AI coding assistant for Pluralsight learners. I defined the
                  requirements, success metrics, prompt behavior, and evaluation criteria. Lab completion
                  rose 20%. It was shown at Vista Hackathon 2023.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
