import { experience } from "../content.ts"

export function CompanyLogos({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Companies" className={`flex flex-wrap items-center gap-x-12 gap-y-6 ${className}`}>
      {experience.map((company) => (
        <li key={company.company}>
          <img
            src={`${import.meta.env.BASE_URL}logos/${company.logo}`}
            alt={company.company}
            className="h-8 w-auto max-w-[10rem] object-contain object-left"
          />
        </li>
      ))}
    </ul>
  )
}
