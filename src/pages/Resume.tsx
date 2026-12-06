import { Education } from "../components/Education.tsx"
import { Experience } from "../components/Experience.tsx"
import { Nav } from "../components/Nav.tsx"
import { profile, resumeSummary, sideProject, skillGroups } from "../content.ts"

export function Resume() {
  return (
    <>
      <Nav />
      <main>
        <header className="mx-auto max-w-6xl px-6 pt-24">
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">Resume</p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight text-ink md:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-sm text-mute">
            {profile.role}, {profile.location}
          </p>
          <p className="mt-2 text-sm text-ink">
            <a href={`mailto:${profile.email}`} className="underline">
              {profile.email}
            </a>
            <span className="text-mute"> · </span>
            <a href={profile.linkedin} className="underline" target="_blank" rel="noreferrer noopener">
              {profile.linkedinLabel}
            </a>
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-mute">{resumeSummary}</p>
        </header>
        <Experience />
        <Education />
        <section className="mx-auto max-w-6xl px-6 pb-4">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            <a
              href="https://www.handovr.co.in/"
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-line underline-offset-4 hover:text-accent"
            >
              Handovr
            </a>
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute">{sideProject.summary}</p>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="font-serif text-3xl tracking-tight text-ink">Skills</h2>
          <dl className="mt-6 space-y-4">
            {skillGroups.map((group) => (
              <div key={group.label} className="grid gap-1 border-t border-line pt-4 md:grid-cols-[11rem_1fr]">
                <dt className="text-sm text-ink">{group.label}</dt>
                <dd className="text-sm leading-relaxed text-mute">{group.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </>
  )
}
