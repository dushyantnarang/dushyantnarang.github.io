import { Reveal } from "../Reveal.tsx"

export function SectionHeader({
  id,
  eyebrow,
  title,
  lede,
}: {
  id: string
  eyebrow: string
  title: string
  lede?: string
}) {
  return (
    <Reveal>
      <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-serif text-4xl tracking-tight text-ink md:text-5xl">
        {title}
      </h2>
      {lede ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-mute">{lede}</p> : null}
    </Reveal>
  )
}
