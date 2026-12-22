import { useEffect, useState } from "react"

export function useDemoStep(
  lastStep: number,
  inView: boolean,
  reduced: boolean,
  interval = 900,
) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduced || !inView) return
    const delay = step >= lastStep ? 2400 : interval
    const timer = window.setTimeout(() => {
      setStep((current) => (current >= lastStep ? 0 : current + 1))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [step, inView, reduced, lastStep, interval])

  return reduced ? lastStep : step
}
