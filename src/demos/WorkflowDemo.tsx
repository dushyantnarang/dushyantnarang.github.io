import { motion, useInView } from "framer-motion"
import { Check } from "lucide-react"
import { useRef } from "react"
import { usePrefersReducedMotion } from "../usePrefersReducedMotion.ts"
import { DemoShell } from "./DemoShell.tsx"
import { useDemoStep } from "./useDemoStep.ts"

const nodes = [
  { title: "Trigger", detail: "New lead arrives" },
  { title: "Condition", detail: "No reply within a day" },
  { title: "Action", detail: "Send the follow-up" },
]

const statuses = ["Idle", "Trigger", "Condition", "Action", "Complete"]

export function WorkflowDemo() {
  const shellRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { amount: 0.35 })
  const reduced = usePrefersReducedMotion()
  const step = useDemoStep(4, inView, reduced)

  return (
    <DemoShell
      shellRef={shellRef}
      label="Workflow"
      status={statuses[step] ?? "Idle"}
    >
      <div className="flex min-h-[328px] flex-col justify-between">
        <ol className="space-y-3">
          {nodes.map((node, index) => {
            const state = nodeState(index, step)
            return (
              <li key={node.title}>
                <motion.div
                  initial={reduced ? false : { opacity: 0.4 }}
                  animate={{ opacity: state === "wait" ? 0.4 : 1 }}
                  transition={{ duration: 0.35 }}
                  className={`rounded-2xl border px-4 py-3 ${
                    state === "active"
                      ? "border-accent bg-accent/10"
                      : "border-line bg-surface"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[11px] tracking-[0.16em] text-accent uppercase">{node.title}</p>
                    {state === "done" ? <Check size={14} strokeWidth={1.75} className="text-accent" /> : null}
                  </div>
                  <p className="mt-1 text-sm text-paper">{node.detail}</p>
                </motion.div>
                {index < nodes.length - 1 ? (
                  <span
                    className={`ml-6 block h-3 w-px ${step > index + 1 ? "bg-accent" : "bg-line"}`}
                  />
                ) : null}
              </li>
            )
          })}
        </ol>
        <p className="text-xs tracking-wide text-mute uppercase">
          {step >= 4 ? "Runs without staff in the loop" : "Waiting for the next event"}
        </p>
      </div>
    </DemoShell>
  )
}

function nodeState(index: number, step: number) {
  if (step >= 4) return "done" as const
  if (step === index + 1) return "active" as const
  if (step > index + 1) return "done" as const
  return "wait" as const
}
