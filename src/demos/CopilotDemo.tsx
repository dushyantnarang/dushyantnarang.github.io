import { motion, useInView } from "framer-motion"
import { ArrowUp, Menu, MessageSquare, MoreVertical, PenSquare, X } from "lucide-react"
import { useEffect, useRef, type ReactNode } from "react"
import { usePrefersReducedMotion } from "../usePrefersReducedMotion.ts"
import { DemoShell } from "./DemoShell.tsx"
import { MyaAvatar } from "./MyaAvatar.tsx"
import { useDemoStep } from "./useDemoStep.ts"

const suggestions = [
  "How to check my lead performance?",
  "How to request reviews?",
  "Where are my account settings?",
]

const leads = [
  { name: "Alex Rivera", detail: "Waiting on a reply · 2 days" },
  { name: "Jordan Lee", detail: "Waiting on a reply" },
  { name: "Sam Patel", detail: "Waiting on a reply" },
]

const statuses = ["In Success Center", "Ask Mya open", "Question", "Thinking", "Account", "Confirm", "Confirmed"]

export function CopilotDemo() {
  const shellRef = useRef<HTMLDivElement>(null)
  const messagesRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { amount: 0.35 })
  const reduced = usePrefersReducedMotion()
  const step = useDemoStep(6, inView, reduced, 1200)
  const open = step >= 1
  const confirmed = step >= 6

  useEffect(() => {
    const messages = messagesRef.current
    if (!messages) return
    messages.scrollTop = messages.scrollHeight
  }, [step])

  return (
    <DemoShell shellRef={shellRef} label="Ask Mya" status={statuses[step] ?? "In Success Center"} variant="site">
      <div className="relative h-[560px] overflow-hidden bg-[#f5f7f8]">
        <div className="flex items-center gap-1.5 border-b border-[#e4e8ea] bg-white px-3 py-2">
          <span className="size-2 rounded-full bg-[#e06c5c]" />
          <span className="size-2 rounded-full bg-[#e0b15c]" />
          <span className="size-2 rounded-full bg-[#6cbf7a]" />
          <p className="ml-2 flex-1 truncate rounded-md bg-[#f3f5f6] px-2 py-1 text-[10px] text-[#6b7378]">
            Success Center · Leads (CRM)
          </p>
        </div>

        <div className="flex h-10 items-center justify-between border-b border-[#e6e8eb] bg-white px-3">
          <img
            src={`${import.meta.env.BASE_URL}logos/myadvice.svg`}
            alt=""
            className="h-4 w-auto"
          />
          <p className="text-[10px] text-[#667085]">Take Actions</p>
        </div>

        <div className="flex h-[calc(100%-4.75rem)]">
          {open ? null : (
            <aside className="hidden w-[7.5rem] shrink-0 border-r border-[#e6e8eb] bg-white px-2 py-3 sm:block">
              <p className="px-1 text-[9px] tracking-[0.12em] text-[#98a0a8] uppercase">Take Actions</p>
              <ul className="mt-2 space-y-1">
                {["Leads (CRM)", "Reviews", "Social"].map((item) => (
                  <li
                    key={item}
                    className={`truncate rounded-md px-1.5 py-1 text-[10px] ${
                      item === "Leads (CRM)" ? "bg-[#e8f6fc] font-medium text-[#0077ab]" : "text-[#667085]"
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div className={`min-w-0 flex-1 px-3 py-3 ${open ? "pr-2" : ""}`}>
            <p className="text-[10px] text-[#667085]">Take Actions · CRM</p>
            <p className="mt-1 text-sm font-medium text-[#1c1915]">
              <span className="sm:hidden">CRM</span>
              <span className="hidden sm:inline">Customer Relationship Management</span>
            </p>
            <p className="mt-0.5 hidden text-[10px] text-[#667085] sm:block">
              Manage leads, people, and conversations in one place
            </p>
            <div className="mt-3 truncate rounded-md border border-[#e6e8eb] bg-white px-2 py-1.5 text-[10px] text-[#98a0a8]">
              Search by name, email, phone, or ID
            </div>
            <ul className="mt-2 space-y-1.5">
              {leads.map((lead) => (
                <li key={lead.name} className="rounded-lg border border-[#e6e8eb] bg-white px-2.5 py-2">
                  <p className="text-[11px] font-medium text-[#1c1915]">{lead.name}</p>
                  <p className="mt-0.5 text-[10px] text-[#667085]">{lead.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          {open ? (
            <motion.div
              initial={reduced ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="flex w-[min(78%,280px)] shrink-0 flex-col border-l border-[#e6e8eb] bg-white shadow-[-8px_0_24px_rgba(40,41,44,0.08)]"
            >
              <div className="flex items-center justify-between border-b border-[#eee] px-2.5 py-2">
                <div className="flex items-center gap-1.5 text-[#333]">
                  <Menu size={14} strokeWidth={1.75} color="#666" />
                  <MyaAvatar className="size-5" />
                  <p className="text-xs font-medium">Mya</p>
                </div>
                <div className="flex items-center gap-1.5 text-[#666]">
                  <PenSquare size={13} strokeWidth={1.75} />
                  <MoreVertical size={13} strokeWidth={1.75} />
                  <X size={14} strokeWidth={1.75} />
                </div>
              </div>

              <div ref={messagesRef} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2.5 py-2.5">
                {step < 2 ? (
                  <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                    <MyaAvatar className="size-12 shadow-[0_0_0_4px_rgba(74,123,247,0.15)]" />
                    <div className="w-full px-1">
                      <p className="text-sm font-semibold text-[#333]">How can I help, you?</p>
                      <p className="mt-1 text-[11px] leading-snug text-[#666]">
                        Responses are based on your account and success center.
                      </p>
                    </div>
                    <div className="flex w-full flex-col gap-1.5">
                      {suggestions.map((question) => (
                        <div
                          key={question}
                          className="flex items-center gap-2 rounded-lg border border-[#e5e5e5] bg-white px-2 py-2 text-left text-[10px] text-[#333]"
                        >
                          <MessageSquare size={12} strokeWidth={1.75} color="#666" />
                          <span>{question}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <User reduced={reduced}>How to check my lead performance?</User>
                    {step === 3 ? <Bot reduced={reduced}>Mya&apos;s on it…</Bot> : null}
                    {step >= 4 ? (
                      <Bot reduced={reduced}>
                        3 leads are waiting on a reply. The oldest, Alex Rivera, has been open for 2 days. This is from
                        your account.
                      </Bot>
                    ) : null}
                    {step >= 5 ? (
                      <motion.div
                        initial={reduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-lg border border-[#d7deea] bg-[#f7f9fc] px-2.5 py-2"
                      >
                        <p className="text-[9px] font-medium tracking-[0.12em] text-[#667085] uppercase">
                          Confirm before sending
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-[#082359]">Send a follow-up to Alex Rivera?</p>
                        <div className="mt-2 flex gap-1.5">
                          <span className="rounded-full border border-[#d7deea] px-2 py-0.5 text-[10px] text-[#667085]">
                            Cancel
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-medium text-white ${
                              confirmed ? "bg-[#082359]" : "bg-[#009CDE]"
                            }`}
                          >
                            {confirmed ? "Confirmed" : "Confirm"}
                          </span>
                        </div>
                      </motion.div>
                    ) : null}
                    {step >= 6 ? <Bot reduced={reduced}>Nothing was sent until you confirmed.</Bot> : null}
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 border-t border-[#eee] px-2.5 py-2">
                <p className="flex-1 text-[10px] text-[#aaa]">Ask Mya anything...</p>
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#009CDE] text-white">
                  <ArrowUp size={12} strokeWidth={2} />
                </span>
              </div>
            </motion.div>
          ) : null}
        </div>

        {open ? null : (
          <MyaAvatar className="absolute right-3 bottom-3 size-11 shadow-[0_4px_16px_rgba(0,0,0,0.16)]" />
        )}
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
      className="flex items-end gap-1.5 self-start"
    >
      <MyaAvatar className="size-5 shrink-0" />
      <p className="max-w-[88%] rounded-2xl rounded-bl-md bg-[#f5f5f5] px-2.5 py-1.5 text-[11px] leading-snug text-[#333]">
        {children}
      </p>
    </motion.div>
  )
}

function User({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  return (
    <motion.p
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-[92%] self-end rounded-2xl rounded-br-md bg-[#009CDE] px-2.5 py-1.5 text-[11px] leading-snug text-white"
    >
      {children}
    </motion.p>
  )
}
