import { Nav } from "../components/Nav.tsx"

const demo = `${import.meta.env.BASE_URL}ps-buddy.gif`

export function PsBuddy() {
  return (
    <>
      <Nav />
      <main className="px-6 pt-24 pb-16">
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
              <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">
                Seamless learning | PS Buddy
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-mute">
                PS Buddy is a generative AI coding assistant for Pluralsight learners. I defined the
                requirements, success metrics, prompt behavior, and evaluation criteria. Lab completion
                rose 20%. It was shown at Vista Hackathon 2023.
              </p>
              <a href="/#experience" className="mt-8 inline-flex text-sm text-accent">
                Back to experience
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
