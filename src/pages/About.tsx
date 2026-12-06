import { aboutParagraphs, profile } from "../content.ts"
import { Nav } from "../components/Nav.tsx"

const portrait = `${import.meta.env.BASE_URL}portrait.jpg`

export function About() {
  return (
    <>
      <Nav />
      <main className="px-6 pt-24 pb-16">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,420px)] lg:gap-16">
          <img
            src={portrait}
            alt={profile.name}
            className="w-full object-cover lg:order-2"
          />
          <div>
            <h1 className="font-serif text-5xl tracking-tight text-ink md:text-6xl">About me</h1>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-mute md:text-lg">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
