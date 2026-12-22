export const profile = {
  name: "Dushyant Narang",
  role: "Product Manager",
  location: "Bengaluru, India",
  email: "dushyantnarang@gmail.com",
  linkedin: "https://www.linkedin.com/in/dushyantnarang/",
  linkedinLabel: "linkedin.com/in/dushyantnarang",
  github: "https://github.com/dushyantnarang",
  githubLabel: "github.com/dushyantnarang",
  headline:
    "Product manager shipping conversational AI, Ask Mya, and workflow automation for healthcare and legal practices.",
}

export const navItems = [
  { href: "/work", id: "work", label: "Work" },
  { href: "/pm-os", id: "pm-os", label: "PM OS" },
  { href: "/contact", id: "contact", label: "Contact" },
] as const

export const aboutParagraphs = [
  "I build the AI layer at MyAdvice for healthcare and legal practices. Mya Chat answers visitors from each practice's own knowledge. Ask Mya lets a client ask about their own account, act on leads and reviews, and raise a support issue in the same conversation. Workflow automation follows up on leads and reviews without a person in the loop.",
  "Before that, at Pluralsight, I worked on how curriculum teams turn research into course plans, and I defined PS Buddy, a generative AI assistant that sits with a learner inside a lab.",
  "Before that, at ElectricPe, I owned the consumer charging app and the operator app. The job was discovery with drivers and charge-point operators, and a subscription that gave the service a reason to stay.",
  "I started in product at Embibe, an AI learning platform, on the knowledge graph and the content system academicians used to build what students studied.",
]

export const outcomes = [
  {
    value: "36%",
    label: "Chat-to-lead",
    caption: "Share of Mya Chat conversations captured as CRM leads",
  },
  {
    value: "45,000+",
    label: "CRM leads",
    caption: "Leads created from 125,000+ Mya Chat conversations",
  },
  {
    value: "16,000+",
    label: "Leads a month",
    caption: "New leads entering the CRM",
  },
  {
    value: "13,000+",
    label: "Automated actions",
    caption: "Lead follow-ups, review replies, and form runs",
  },
]

export type DemoKind = "chat" | "copilot"

export type CaseStudy = {
  id: string
  title: string
  demo?: DemoKind
  image?: string
  imageAlt?: string
  job: string
  decision: string
  outcome: string
  stats?: { value: string; label: string }[]
  points?: string[]
}

export type WorkGroup = {
  id: string
  company: string
  period: string
  studies: CaseStudy[]
}

export const workGroups: WorkGroup[] = [
  {
    id: "myadvice",
    company: "MyAdvice",
    period: "2024 - present",
    studies: [
      {
        id: "mya-chat",
        title: "Mya Chat",
        demo: "chat",
        job: "Answer from each practice's own knowledge, then capture a CRM lead while the visitor is still on the site.",
        decision:
          "Prioritized conversational lead capture. Visitors leave the script, and a static form cannot answer the question or recover the lead.",
        outcome:
          "Live on 750+ client websites. 125,000+ conversations have produced 45,000+ CRM leads: about 36% of chats captured as leads.",
        stats: [
          { value: "750+", label: "Client websites" },
          { value: "125,000+", label: "Conversations" },
          { value: "36%", label: "Chat-to-lead" },
        ],
      },
      {
        id: "ask-mya",
        title: "Ask Mya",
        demo: "copilot",
        job: "Let a client ask a question, pull account context, and raise a support issue with that context attached.",
        decision:
          "Defined a routed assistant that confirms before it writes: answer from help content, look up the account, then escalate after the client confirms.",
        outcome:
          "A client asks about their own leads instead of clicking through Success Center. The answer comes from that account, and a follow-up is sent only after they confirm it.",
        points: [
          "One question replaces a path through menus",
          "The answer is that practice's leads, not a generic article",
          "Nothing is sent until the client confirms",
        ],
      },
    ],
  },
  {
    id: "pluralsight",
    company: "Pluralsight",
    period: "2023 - 2024",
    studies: [
      {
        id: "ps-buddy",
        title: "PS Buddy",
        image: "ps-buddy.gif",
        imageAlt: "PS Buddy answering a learner inside a Pluralsight lab",
        job: "Help a learner finish a coding lab when they get stuck on the exercise.",
        decision:
          "Defined PS Buddy as a generative AI coding assistant, with the requirements, success metrics, prompt behavior, and evaluation criteria set before the build.",
        outcome: "Lab completion rose 20%. Shown at Vista Hackathon 2023.",
      },
    ],
  },
]

export const experience = [
  { company: "MyAdvice", logo: "myadvice.svg" },
  { company: "Pluralsight", logo: "pluralsight.svg" },
  { company: "ElectricPe", logo: "electricpe.webp" },
  { company: "Embibe", logo: "embibe.png" },
]
