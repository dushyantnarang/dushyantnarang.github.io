import { motion, useInView } from "framer-motion"
import { useRef, type ReactNode } from "react"
import { usePrefersReducedMotion } from "../usePrefersReducedMotion.ts"
import { DemoShell } from "./DemoShell.tsx"
import { useDemoStep } from "./useDemoStep.ts"

const statuses = ["Listening", "Question", "Answer", "Details", "Lead captured"]

export function ChatDemo() {
  const shellRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { amount: 0.35 })
  const reduced = usePrefersReducedMotion()
  const step = useDemoStep(4, inView, reduced)

  return (
    <DemoShell shellRef={shellRef} label="Mya Chat" status={statuses[step] ?? "Listening"}>
      <div className="flex min-h-[328px] flex-col gap-3">
        {step < 1 ? (
          <p className="text-sm text-mute">Ask about hours, services, or a visit.</p>
        ) : null}
        {step >= 1 ? (
          <Bubble from="visitor" reduced={reduced}>
            Can I book a new-patient consultation?
          </Bubble>
        ) : null}
        {step >= 2 ? (
          <Bubble from="assistant" reduced={reduced}>
            Weekday mornings are open. I can send your details to the practice.
          </Bubble>
        ) : null}
        {step >= 3 ? (
          <Bubble from="visitor" reduced={reduced}>
            Alex Rivera, alex@email.com
          </Bubble>
        ) : null}
        {step >= 4 ? <LeadCard reduced={reduced} /> : null}
      </div>
    </DemoShell>
  )
}

function Bubble({
  from,
  reduced,
  children,
}: {
  from: "visitor" | "assistant"
  reduced: boolean
  children: ReactNode
}) {
  const visitor = from === "visitor"
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={visitor ? "flex justify-end" : "flex justify-start"}
    >
      <p
        className={
          visitor
            ? "max-w-[85%] rounded-2xl rounded-br-md bg-paper px-3.5 py-2.5 text-sm leading-snug text-ink"
            : "max-w-[85%] rounded-2xl rounded-bl-md border border-stage-line bg-stage-surface px-3.5 py-2.5 text-sm leading-snug text-stage-text"
        }
      >
        {children}
      </p>
    </motion.div>
  )
}

function LeadCard({ reduced }: { reduced: boolean }) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-auto rounded-2xl border border-glow/40 bg-glow/10 p-4"
    >
      <p className="text-[11px] tracking-[0.16em] text-glow uppercase">CRM lead</p>
      <p className="mt-2 font-serif text-2xl text-stage-text">Alex Rivera</p>
      <p className="mt-1 text-sm text-stage-muted">New-patient consultation</p>
      <p className="mt-3 text-xs text-stage-text">Captured from the conversation</p>
    </motion.div>
  )
}
