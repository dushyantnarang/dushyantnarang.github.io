import { ArrowUpRight, Mail } from "lucide-react"
import { profile } from "../content.ts"
import { GitHubMark } from "./GitHubMark.tsx"
import { Reveal } from "./Reveal.tsx"

function LinkedInMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

export function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="px-6 pt-28 pb-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">Contact</p>
          <h2 id="contact-heading" className="mt-3 font-serif text-5xl tracking-tight md:text-7xl">
            Let&apos;s talk
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 text-sm text-ink transition hover:border-accent hover:text-accent"
            >
              <Mail size={16} strokeWidth={1.5} />
              {profile.email}
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile, opens in a new tab"
              className="inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 text-sm text-ink transition hover:border-accent hover:text-accent"
            >
              <LinkedInMark />
              {profile.linkedinLabel}
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile, opens in a new tab"
              className="inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 text-sm text-ink transition hover:border-accent hover:text-accent"
            >
              <GitHubMark size={16} />
              {profile.githubLabel}
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
          </div>
        </Reveal>
        <p className="mt-10 text-sm text-mute">
          {profile.name}, {profile.location}
        </p>
      </div>
    </footer>
  )
}
