import type { ReactNode, RefObject } from "react"

export function DemoShell({
  label,
  status,
  children,
  shellRef,
}: {
  label: string
  status: string
  children: ReactNode
  shellRef: RefObject<HTMLDivElement | null>
}) {
  return (
    <div
      ref={shellRef}
      aria-hidden="true"
      className="rounded-3xl border border-line bg-surface p-3 shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
    >
      <div className="mb-3 flex items-center justify-between px-2 pt-1">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          <span className="text-[11px] tracking-[0.18em] text-mute uppercase">{label}</span>
        </div>
        <span className="text-[11px] text-mute">{status}</span>
      </div>
      <div className="min-h-[360px] rounded-2xl border border-line bg-ink p-4">{children}</div>
    </div>
  )
}
