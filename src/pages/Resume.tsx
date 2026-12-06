import { ArrowUpRight, Mail } from "lucide-react"
import { Education } from "../components/Education.tsx"
import { Experience } from "../components/Experience.tsx"
import { Nav } from "../components/Nav.tsx"
import { profile, resumeSummary } from "../content.ts"

function LinkedInMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

export function Resume() {
  return (
    <>
      <Nav />
      <main className="px-6 pt-24 pb-16 md:pt-28">
        <div className="mx-auto max-w-6xl">
        <header>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">Resume</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-serif text-5xl tracking-tight text-ink md:text-6xl">{profile.name}</h1>
            <a
              href={`${import.meta.env.BASE_URL}Dushyant_Narang.pdf`}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-accent"
            >
              Download resume
            </a>
          </div>
          <p className="mt-3 text-sm text-mute">
            {profile.role}, {profile.location}
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition hover:border-accent hover:text-accent"
            >
              <Mail size={15} strokeWidth={1.5} />
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile, opens in a new tab"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition hover:border-accent hover:text-accent"
            >
              <LinkedInMark />
              {profile.linkedinLabel}
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </div>
          <p className="mt-6 text-base leading-relaxed text-mute">{resumeSummary}</p>
        </header>
        <Experience />
        <Education />
        </div>
      </main>
    </>
  )
}
