import type { ReactNode, RefObject } from "react"

export function DemoShell({
  label,
  status,
  children,
  shellRef,
  variant = "stage",
}: {
  label: string
  status: string
  children: ReactNode
  shellRef: RefObject<HTMLDivElement | null>
  variant?: "stage" | "site"
}) {
  return (
    <div
      ref={shellRef}
      aria-hidden="true"
      className="rounded-3xl border border-line bg-surface p-3 shadow-[0_24px_60px_rgba(28,25,21,0.08)]"
    >
      <div className="mb-3 flex items-center justify-between px-2 pt-1">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          <span className="text-[11px] tracking-[0.18em] text-mute uppercase">{label}</span>
        </div>
        <span className="text-[11px] text-mute">{status}</span>
      </div>
      <div
        className={
          variant === "site"
            ? "overflow-hidden rounded-2xl border border-line"
            : "min-h-[360px] rounded-2xl border border-stage-line bg-stage p-4"
        }
      >
        {children}
      </div>
    </div>
  )
}
