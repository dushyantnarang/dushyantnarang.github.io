import { motion, useInView } from "framer-motion"
import { BookOpen, Check, Database, Ticket } from "lucide-react"
import { useRef, type ReactNode } from "react"
import { usePrefersReducedMotion } from "../usePrefersReducedMotion.ts"
import { DemoShell } from "./DemoShell.tsx"
import { useDemoStep } from "./useDemoStep.ts"

const statuses = ["Ready", "Question", "From the docs", "Account", "Confirm", "Confirmed"]

export function CopilotDemo() {
  const shellRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { amount: 0.35 })
  const reduced = usePrefersReducedMotion()
  const step = useDemoStep(5, inView, reduced)
  const confirmed = step >= 5

  return (
    <DemoShell shellRef={shellRef} label="Ask Mya" status={statuses[step] ?? "Ready"}>
      <div className="flex min-h-[328px] flex-col gap-3">
        <div className="flex items-center rounded-full border border-stage-line bg-stage-surface px-4 py-3">
          <p className="text-sm text-stage-text">
            {step >= 1 ? "Which leads still need a reply?" : "Ask about leads, reviews, or the product"}
          </p>
        </div>
        {step >= 2 ? (
          <Beat reduced={reduced} icon={<BookOpen size={15} strokeWidth={1.5} />} label="Help Center">
            3 leads are waiting. The oldest has been open for 2 days.
          </Beat>
        ) : null}
        {step >= 3 ? (
          <Beat reduced={reduced} icon={<Database size={15} strokeWidth={1.5} />} label="This account">
            12 open leads on the current practice.
          </Beat>
        ) : null}
        {step >= 4 ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-auto rounded-2xl border border-glow/40 bg-glow/10 p-4"
          >
            <p className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-glow uppercase">
              <Ticket size={14} strokeWidth={1.5} />
              Before anything is sent
            </p>
            <p className="mt-2 text-sm leading-snug text-stage-text">
              Create a support ticket with this lead context?
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-xs font-medium text-ink">
              {confirmed ? <Check size={14} strokeWidth={1.75} /> : null}
              {confirmed ? "Confirmed" : "Confirm"}
            </p>
          </motion.div>
        ) : null}
      </div>
    </DemoShell>
  )
}

function Beat({
  icon,
  label,
  reduced,
  children,
}: {
  icon: ReactNode
  label: string
  reduced: boolean
  children: ReactNode
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl border border-stage-line bg-stage-surface px-4 py-3"
    >
      <p className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-stage-muted uppercase">
        {icon}
        {label}
      </p>
      <p className="mt-2 text-sm leading-snug text-stage-text">{children}</p>
    </motion.div>
  )
}
