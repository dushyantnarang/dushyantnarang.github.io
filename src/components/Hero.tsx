import { Mail } from "lucide-react"
import { aboutParagraphs, profile } from "../content.ts"
import { CompanyLogos } from "./CompanyLogos.tsx"
import { GitHubMark } from "./GitHubMark.tsx"
import { Reveal } from "./Reveal.tsx"

const portrait = `${import.meta.env.BASE_URL}home.jpg`

function LinkedInMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 10.5V17M8 7.5v.01M12 17v-3.8a2 2 0 1 1 4 0V17M12 13.2V10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Hero() {
  return (
    <section id="top" className="px-6 pt-28 pb-16">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <h1 className="font-serif text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-tight text-ink">
            Hi, I&apos;m Dushyant!
          </h1>
          <p className="mt-6 max-w-3xl font-serif text-2xl leading-snug text-ink italic md:text-3xl">
            I&apos;m a product manager building conversational AI and workflow products for healthcare and legal practices.
          </p>
        </Reveal>
        <div className="mt-16 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <img
              src={portrait}
              alt={profile.name}
              className="aspect-[4/5] w-full object-cover object-[center_30%]"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <h2 id="companies-heading" className="font-serif text-2xl tracking-tight text-ink">
                Companies I&apos;ve worked for
              </h2>
              <CompanyLogos className="mt-6" />
            </div>
            <div className="mt-10 max-w-xl space-y-5 text-base leading-relaxed text-mute">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4 text-ink">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile, opens in a new tab"
                className="hover:text-accent"
              >
                <LinkedInMark />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile, opens in a new tab"
                className="hover:text-accent"
              >
                <GitHubMark />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-accent">
                <Mail size={18} strokeWidth={1.5} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
