import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { navItems, profile } from "../content.ts"
import { useActiveSection } from "../useActiveSection.ts"

function isCurrent(id: string, active: string) {
  const path = window.location.pathname.replace(/\/+$/, "") || "/"
  if (id === "about") return path === "/about"
  if (id === "work") return path === "/work" || path === "/work/ps-buddy"
  if (id === "resume") return path === "/resume"
  if (id === "contact") return path === "/" && active === "contact"
  return false
}

export function Nav() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <a
        href="/work"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to work
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="/" onClick={close} className="font-serif text-lg text-ink">
          {profile.name}
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={isCurrent(item.id, active) ? "true" : undefined}
              className={`text-sm tracking-wide ${
                isCurrent(item.id, active) ? "text-ink" : "text-mute hover:text-ink"
              }`}
            >
              {item.label}
              <span
                className={`mt-1 block h-px ${isCurrent(item.id, active) ? "bg-accent" : "bg-transparent"}`}
              />
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="border-t border-line px-6 py-3 md:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={close}
              aria-current={isCurrent(item.id, active) ? "true" : undefined}
              className={`block py-3 text-base ${
                isCurrent(item.id, active) ? "text-ink" : "text-mute"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
