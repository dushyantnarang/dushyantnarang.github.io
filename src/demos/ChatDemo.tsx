import { motion, useInView } from "framer-motion"
import { ArrowUp, MoreVertical, RotateCcw, X } from "lucide-react"
import { useEffect, useRef, type ReactNode } from "react"
import { usePrefersReducedMotion } from "../usePrefersReducedMotion.ts"
import { DemoShell } from "./DemoShell.tsx"
import { useDemoStep } from "./useDemoStep.ts"

const statuses = ["Greeting", "Question", "Answer", "Details", "Lead sent"]

export function ChatDemo() {
  const shellRef = useRef<HTMLDivElement>(null)
  const messagesRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { amount: 0.35 })
  const reduced = usePrefersReducedMotion()
  const step = useDemoStep(4, inView, reduced)

  useEffect(() => {
    const messages = messagesRef.current
    if (!messages) return
    messages.scrollTop = messages.scrollHeight
  }, [step])

  return (
    <DemoShell shellRef={shellRef} label="Mya Chat" status={statuses[step] ?? "Greeting"}>
      <div className="flex h-[420px] flex-col overflow-hidden rounded-xl border border-stage-line">
        <div className="flex items-center justify-between bg-[#34373B] px-3 py-2.5 text-white">
          <div>
            <p className="text-sm font-medium leading-none">Mya</p>
            <p className="mt-1 text-[11px] text-white/70">AI Assistant</p>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <RotateCcw size={14} strokeWidth={1.75} />
            <MoreVertical size={14} strokeWidth={1.75} />
            <X size={16} strokeWidth={1.75} />
          </div>
        </div>

        <div ref={messagesRef} className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto bg-white px-3 py-3">
          <p className="text-[11px] leading-snug text-[#5c6570]">
            This chat is provided by MyAdvice. Messages are recorded.
          </p>

          <Bot reduced={reduced}>
            Hi. I can answer questions about this practice. What would you like to know?
          </Bot>

          {step >= 1 ? (
            <Visitor reduced={reduced} sent={step < 3}>
              Can I book a new-patient consultation?
            </Visitor>
          ) : null}

          {step >= 2 ? (
            <Bot reduced={reduced}>
              Yes. Weekday mornings are open. I can send your name, email, and phone to the practice
              so they can follow up.
            </Bot>
          ) : null}

          {step >= 3 ? (
            <Visitor reduced={reduced} sent>
              Alex Rivera · alex@email.com · 555-0148
            </Visitor>
          ) : null}

          {step >= 4 ? (
            <>
              <Bot reduced={reduced}>Thanks, Alex. I sent this to the practice.</Bot>
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-auto rounded-lg border border-[#009CDE]/30 bg-[#009CDE]/10 px-3 py-2"
              >
                <p className="text-[10px] font-medium tracking-[0.14em] text-[#0077ab] uppercase">
                  Lead sent to CRM
                </p>
                <p className="mt-1 text-xs text-[#082359]">Alex Rivera · New-patient consultation</p>
              </motion.div>
            </>
          ) : null}
        </div>

        <div className="flex items-center gap-2 border-t border-[#e6e8eb] bg-white px-3 py-2">
          <p className="flex-1 text-xs text-[#98a0a8]">Message...</p>
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#34373B] text-white">
            <ArrowUp size={13} strokeWidth={2} />
          </span>
        </div>
      </div>
    </DemoShell>
  )
}

function Bot({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex items-end gap-2"
    >
      <span className="mb-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#34373B] text-[9px] font-medium text-white">
        M
      </span>
      <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-[#f3f5f7] px-3 py-2 text-xs leading-snug text-[#082359]">
        {children}
      </p>
    </motion.div>
  )
}

function Visitor({
  reduced,
  sent,
  children,
}: {
  reduced: boolean
  sent?: boolean
  children: ReactNode
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-end"
    >
      <p className="max-w-[85%] rounded-2xl rounded-br-md bg-[#082359] px-3 py-2 text-xs leading-snug text-white">
        {children}
      </p>
      {sent ? <p className="mt-1 text-[10px] text-[#98a0a8]">Sent</p> : null}
    </motion.div>
  )
}
