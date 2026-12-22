import { motion, useInView } from "framer-motion"
import { ArrowUp, Mic, MoreVertical, Paperclip, RotateCcw, Smile, X } from "lucide-react"
import { useEffect, useRef, type ReactNode } from "react"
import { usePrefersReducedMotion } from "../usePrefersReducedMotion.ts"
import { DemoShell } from "./DemoShell.tsx"
import { MyaAvatar } from "./MyaAvatar.tsx"
import { useDemoStep } from "./useDemoStep.ts"

const statuses = ["On the site", "Chat open", "Question", "Typing", "Answer", "Details", "Lead sent"]

export function ChatDemo() {
  const shellRef = useRef<HTMLDivElement>(null)
  const messagesRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { amount: 0.35 })
  const reduced = usePrefersReducedMotion()
  const step = useDemoStep(6, inView, reduced, 1200)
  const open = step >= 1

  useEffect(() => {
    const messages = messagesRef.current
    if (!messages) return
    messages.scrollTop = messages.scrollHeight
  }, [step])

  return (
    <DemoShell shellRef={shellRef} label="Mya Chat" status={statuses[step] ?? "On the site"} variant="site">
      <div className="relative h-[560px] overflow-hidden bg-[#f4f7f8]">
        <div className="flex items-center gap-1.5 border-b border-[#e4e8ea] bg-white px-3 py-2">
          <span className="size-2 rounded-full bg-[#e06c5c]" />
          <span className="size-2 rounded-full bg-[#e0b15c]" />
          <span className="size-2 rounded-full bg-[#6cbf7a]" />
          <p className="ml-2 flex-1 truncate rounded-md bg-[#f3f5f6] px-2 py-1 text-[10px] text-[#6b7378]">
            northlinedental.com
          </p>
        </div>

        <div className="px-4 pt-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[#1c3d4a]">Northline Dental</p>
            <p className="hidden text-[10px] text-[#5d727a] sm:block">Services · New patients · Contact</p>
          </div>
          <div className="mt-4 rounded-2xl bg-[#1c3d4a] px-4 py-5 text-white">
            <p className="text-[10px] tracking-[0.16em] text-white/70 uppercase">New patients</p>
            <p className="mt-2 font-serif text-2xl leading-tight">Book a visit this week.</p>
            <p className="mt-2 max-w-[16rem] text-xs leading-relaxed text-white/80">
              Family dentistry, cleanings, and same-week appointments.
            </p>
            <span className="mt-4 inline-flex rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#1c3d4a]">
              Request a visit
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Cleanings", "Implants", "Emergency"].map((item) => (
              <div key={item} className="rounded-xl border border-[#e4e8ea] bg-white px-2 py-3">
                <p className="text-[11px] font-medium text-[#1c3d4a]">{item}</p>
                <p className="mt-1 text-[10px] leading-snug text-[#6b7378]">Available this week</p>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-[#e4e8ea] bg-white px-3 py-3">
              <p className="text-[11px] font-medium text-[#1c3d4a]">Weekday hours</p>
              <p className="mt-1 text-[10px] leading-snug text-[#6b7378]">Monday to Friday, mornings open for new patients.</p>
            </div>
            <div className="rounded-xl border border-[#e4e8ea] bg-white px-3 py-3">
              <p className="text-[11px] font-medium text-[#1c3d4a]">Visit the office</p>
              <p className="mt-1 text-[10px] leading-snug text-[#6b7378]">Call or send your details and the front desk will follow up.</p>
            </div>
          </div>
        </div>

        {open ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute right-3 bottom-3 flex h-[360px] w-[min(calc(100%-2.75rem),280px)] flex-col overflow-hidden rounded-xl bg-white shadow-[0_8px_28px_rgba(28,61,74,0.22)]"
          >
            <div className="flex items-center justify-between bg-[#34373B] px-3 py-2.5 text-white">
              <div className="flex items-center gap-2">
                <MyaAvatar className="size-7" />
                <div>
                  <p className="text-sm font-medium leading-none">Mya</p>
                  <p className="mt-1 text-[11px] text-white/70">AI Assistant</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <RotateCcw size={14} strokeWidth={1.75} />
                <MoreVertical size={14} strokeWidth={1.75} />
                <X size={16} strokeWidth={1.75} />
              </div>
            </div>

            <div ref={messagesRef} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto bg-[#f6f8fc] px-3 py-3">
              <p className="text-[11px] leading-snug text-[#5c6570]">
                This chat is provided by MyAdvice. Messages are recorded. See our Privacy Policy.
              </p>

              <Bot reduced={reduced}>Hi. I can answer questions about this practice. What would you like to know?</Bot>

              {step >= 2 ? (
                <Visitor reduced={reduced} sent={step < 5}>
                  Can I book a new-patient consultation?
                </Visitor>
              ) : null}

              {step === 3 ? <Typing /> : null}

              {step >= 4 ? (
                <Bot reduced={reduced}>
                  Yes. Weekday mornings are open. I can send your name, email, and phone to the practice so they can
                  follow up.
                </Bot>
              ) : null}

              {step >= 5 ? (
                <Visitor reduced={reduced} sent>
                  Alex Rivera · alex@email.com · 555-0148
                </Visitor>
              ) : null}

              {step >= 6 ? <Bot reduced={reduced}>Thanks, Alex. I sent this to the practice.</Bot> : null}
            </div>

            <div className="bg-[#f6f8fc] px-2 pt-1 pb-2">
              <div className="rounded-lg border border-black/10 bg-white px-2 py-1.5">
                <p className="text-[11px] text-black/35">Message...</p>
                <div className="mt-1.5 flex items-center justify-between text-[#6b7378]">
                  <div className="flex items-center gap-2">
                    <Paperclip size={13} strokeWidth={1.75} />
                    <Smile size={13} strokeWidth={1.75} />
                    <Mic size={13} strokeWidth={1.75} />
                  </div>
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#34373B] text-white">
                    <ArrowUp size={13} strokeWidth={2} />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="absolute right-4 bottom-4 flex items-end gap-2">
            <p className="max-w-[11rem] rounded-[10px] bg-white px-3 py-2 text-xs leading-snug text-[#2e2e2e] shadow-[0_4px_16px_rgba(0,0,0,0.16)]">
              Hi, I can help with appointments.
            </p>
            <MyaAvatar className="size-12 shadow-[0_4px_16px_rgba(0,0,0,0.18)]" />
          </div>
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
      className="flex items-end gap-2"
    >
      <MyaAvatar className="mb-0.5 size-5 shrink-0" />
      <p className="max-w-[85%] rounded-[20px] rounded-tl-sm bg-white px-2.5 py-2 text-[11px] leading-snug text-[#082359] shadow-[0_1px_2px_rgba(8,35,89,0.06)]">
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
      <p className="max-w-[85%] rounded-[20px] rounded-br-sm bg-[#e2ecff] px-2.5 py-2 text-[11px] leading-snug text-[#082359]">
        {children}
      </p>
      {sent ? <p className="mt-1 text-[10px] text-black/25">Sent</p> : null}
    </motion.div>
  )
}

function Typing() {
  return (
    <div className="flex items-end gap-2">
      <MyaAvatar className="mb-0.5 size-5 shrink-0" />
      <p className="flex items-center gap-1 rounded-[20px] rounded-tl-sm bg-white px-3 py-2.5">
        <span className="size-1.5 rounded-full bg-[#082359]/40" />
        <span className="size-1.5 rounded-full bg-[#082359]/40" />
        <span className="size-1.5 rounded-full bg-[#082359]/40" />
      </p>
    </div>
  )
}
