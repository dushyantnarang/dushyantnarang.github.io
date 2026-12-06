import { motion, useInView } from "framer-motion"
import { ArrowUp, Menu, MessageSquare, MoreVertical, PenSquare, X } from "lucide-react"
import { useEffect, useRef, type ReactNode } from "react"
import { usePrefersReducedMotion } from "../usePrefersReducedMotion.ts"
import { DemoShell } from "./DemoShell.tsx"
import { useDemoStep } from "./useDemoStep.ts"

const suggestions = [
  "How to check my lead performance?",
  "How to request reviews?",
  "Where are my account settings?",
]

const statuses = ["Welcome", "Question", "Account", "Confirm", "Confirmed"]

export function CopilotDemo() {
  const shellRef = useRef<HTMLDivElement>(null)
  const messagesRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { amount: 0.35 })
  const reduced = usePrefersReducedMotion()
  const step = useDemoStep(4, inView, reduced)
  const confirmed = step >= 4

  useEffect(() => {
    const messages = messagesRef.current
    if (!messages) return
    messages.scrollTop = messages.scrollHeight
  }, [step])

  return (
    <DemoShell shellRef={shellRef} label="Ask Mya" status={statuses[step] ?? "Welcome"}>
      <div className="flex h-[420px] flex-col overflow-hidden rounded-xl border border-[#e6e8eb] bg-white">
        <div className="flex items-center justify-between border-b border-[#eee] px-3 py-2.5">
          <div className="flex items-center gap-2 text-[#333]">
            <Menu size={16} strokeWidth={1.75} color="#666" />
            <p className="text-sm font-medium">Mya</p>
          </div>
          <div className="flex items-center gap-2 text-[#666]">
            <PenSquare size={15} strokeWidth={1.75} />
            <MoreVertical size={15} strokeWidth={1.75} />
            <X size={16} strokeWidth={1.75} />
          </div>
        </div>

        <div ref={messagesRef} className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-3 py-3">
          {step < 1 ? (
            <div className="flex flex-1 flex-col justify-center gap-3">
              <div>
                <p className="text-sm font-medium text-[#333]">How can I help, you?</p>
                <p className="mt-1 text-[11px] leading-snug text-[#667085]">
                  Responses are based on your account and success center.
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                {suggestions.map((question) => (
                  <div
                    key={question}
                    className="flex items-center gap-2 rounded-lg border border-[#e6e8eb] px-2.5 py-2 text-[11px] text-[#333]"
                  >
                    <MessageSquare size={13} strokeWidth={1.75} color="#667085" />
                    <span>{question}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <User reduced={reduced}>How to check my lead performance?</User>
              {step >= 2 ? (
                <Bot reduced={reduced}>
                  3 leads are waiting on a reply. The oldest, Alex Rivera, has been open for 2 days.
                  This is from your account.
                </Bot>
              ) : null}
              {step >= 3 ? (
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-[#d7deea] bg-[#f7f9fc] px-3 py-2.5"
                >
                  <p className="text-[10px] font-medium tracking-[0.14em] text-[#667085] uppercase">
                    Confirm before sending
                  </p>
                  <p className="mt-1.5 text-xs leading-snug text-[#082359]">
                    Send a follow-up to Alex Rivera?
                  </p>
                  <div className="mt-2.5 flex gap-2">
                    <span className="rounded-full border border-[#d7deea] px-2.5 py-1 text-[11px] text-[#667085]">
                      Cancel
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        confirmed ? "bg-[#082359] text-white" : "bg-[#4A7BF7] text-white"
                      }`}
                    >
                      {confirmed ? "Confirmed" : "Confirm"}
                    </span>
                  </div>
                </motion.div>
              ) : null}
              {step >= 4 ? (
                <Bot reduced={reduced}>Nothing was sent until you confirmed.</Bot>
              ) : null}
            </>
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-[#eee] px-3 py-2">
          <p className="flex-1 text-xs text-[#98a0a8]">Ask Mya anything...</p>
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#4A7BF7] text-white">
            <ArrowUp size={13} strokeWidth={2} />
          </span>
        </div>
      </div>
    </DemoShell>
  )
}

function Bot({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  return (
    <motion.p
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-[92%] self-start rounded-2xl rounded-bl-md bg-[#f3f5f7] px-3 py-2 text-xs leading-snug text-[#082359]"
    >
      {children}
    </motion.p>
  )
}

function User({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  return (
    <motion.p
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-[92%] self-end rounded-2xl rounded-br-md bg-[#082359] px-3 py-2 text-xs leading-snug text-white"
    >
      {children}
    </motion.p>
  )
}
