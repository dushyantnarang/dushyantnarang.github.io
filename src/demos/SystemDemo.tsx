import { motion, useInView } from "framer-motion"
import { Check } from "lucide-react"
import { useRef } from "react"
import { systemDemoNote, systemSteps } from "../pmOsContent.ts"
import { usePrefersReducedMotion } from "../usePrefersReducedMotion.ts"
import { DemoShell } from "./DemoShell.tsx"
import { useDemoStep } from "./useDemoStep.ts"

export function SystemDemo() {
  const shellRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { amount: 0.35 })
  const reduced = usePrefersReducedMotion()
  const lastStep = systemSteps.length - 1
  const step = useDemoStep(lastStep, inView, reduced)

  return (
    <DemoShell shellRef={shellRef} label="One request" status={systemSteps[step]?.lane ?? "You"}>
      <ol className="space-y-2">
        {systemSteps.map((item, index) => {
          const done = index < step
          const active = index === step
          return (
            <motion.li
              key={`${item.lane}-${item.title}`}
              animate={{ opacity: active ? 1 : done ? 0.55 : 0.28 }}
              transition={{ duration: 0.3 }}
              className={`grid grid-cols-[4.25rem_1fr_1rem] items-start gap-3 rounded-xl border px-3 py-2.5 ${
                active ? "border-glow/60 bg-stage-surface" : "border-stage-line"
              }`}
            >
              <span className="mt-0.5 inline-flex justify-center rounded-full border border-stage-line px-2 py-0.5 text-[10px] tracking-[0.14em] text-glow uppercase">
                {item.lane}
              </span>
              <div>
                <p className="text-sm text-stage-text">{item.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-stage-muted">{item.detail}</p>
              </div>
              {done ? <Check size={14} strokeWidth={1.75} className="mt-1 text-glow" /> : <span />}
            </motion.li>
          )
        })}
      </ol>
      <p className="mt-4 text-[11px] text-stage-muted">{systemDemoNote}</p>
    </DemoShell>
  )
}
