export const profile = {
  name: "Dushyant Narang",
  role: "Product Manager",
  location: "Bengaluru, India",
  email: "dushyantnarang@gmail.com",
  linkedin: "https://www.linkedin.com/in/dushyantnarang/",
  linkedinLabel: "linkedin.com/in/dushyantnarang",
  headline:
    "Product manager shipping conversational AI, in-product copilots, and workflow automation for healthcare practice growth.",
}

export const navItems = [
  { href: "/about", id: "about", label: "About" },
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#education", id: "education", label: "Education" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const

export const aboutParagraphs = [
  "I'm a product manager with 7 years across B2B SaaS, platform, and consumer apps. I now build AI products for healthcare practice growth at MyAdvice: conversational assistants, an in-product copilot, and workflow automation.",
  "Mya Chat, the website assistant I launched, has handled 125,000+ conversations and captured 45,000+ CRM leads, about 36% of those chats. The automation layer is built for the 22,000+ leads and reviews clients receive each month. I turn support and usage signals into scoped releases, with evaluation, privacy, and governance built in.",
  "Before MyAdvice I was a product manager at Pluralsight. Curriculum Workflow cut content delivery time by 25%, and PS Buddy, a generative AI coding assistant for learners, improved lab completion by 20%. At ElectricPe I owned the consumer and operator charging apps. A charging subscription contributed 60% of monthly recurring revenue and improved retention by 35%. At Embibe I managed a knowledge graph that delivered learning outcomes for 2+ million students.",
  "I am in the Executive Programme in Business Management at the Indian School of Business. I have an M.Tech in Electrical Engineering from NIT Rourkela and a B.Tech in Electrical and Electronics Engineering from the College of Engineering Roorkee.",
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

export type DemoKind = "chat" | "copilot" | "workflow"

export type CaseStudy = {
  id: string
  index: string
  title: string
  org: string
  period: string
  demo: DemoKind
  job: string
  decision: string
  outcome: string
  stats?: { value: string; label: string }[]
  points?: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: "mya-chat",
    index: "01",
    title: "Mya Chat",
    org: "MyAdvice",
    period: "2024 - present",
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
    index: "02",
    title: "Ask Mya",
    org: "MyAdvice",
    period: "2024 - present",
    demo: "copilot",
    job: "Let a client ask a question, pull account context, and raise a support issue with that context attached.",
    decision:
      "Defined a routed assistant that confirms before it writes: answer from help content, look up the account, then escalate after the client confirms.",
    outcome:
      "Ask Mya is in production behind account-level controls, with an evaluation suite, response guardrails, and a controlled rollout.",
    points: [
      "Answers grounded in Help Center content",
      "Account-aware lookup before a recommendation",
      "Support tickets created only after confirmation",
    ],
  },
  {
    id: "workflow",
    index: "03",
    title: "Workflow Automation and CRM",
    org: "MyAdvice",
    period: "2024 - present",
    demo: "workflow",
    job: "Follow up on leads and reviews without a person in the loop, and keep every email and SMS on the lead record.",
    decision:
      "Scheduled and event-based triggers cover lead engagement, review responses, and outbound webhooks. Email and SMS stay on the lead through SendGrid and Twilio.",
    outcome:
      "The CRM captures 16,000+ new leads a month. Bi-directional email and SMS have exchanged 120,000+ messages. Automations have run 13,000+ actions.",
    stats: [
      { value: "16,000+", label: "Leads a month" },
      { value: "120,000+", label: "Messages exchanged" },
      { value: "13,000+", label: "Automated actions" },
    ],
  },
]

export const sideProject = {
  index: "04",
  title: "Handovr",
  org: "Independent",
  period: "2026",
  summary:
    "A post-booking operating layer for Indian real estate developers and buyers. Shared visibility into construction progress, payments, RERA and occupancy compliance, and handover. Built solo, across product, design, and engineering, as an ISB Executive Programme capstone.",
}

export type Role = {
  company: string
  logo: string
  role: string
  period: string
  context: string
  bullets: string[]
  page?: { href: string; label: string }
}

export const experience: Role[] = [
  {
    company: "MyAdvice",
    logo: "myadvice.svg",
    role: "Product Manager",
    period: "Jul 2024 - Present",
    context:
      "AI-powered practice growth platform for independent healthcare and legal practices - patient acquisition, follow-up, conversion, and reputation on one system.",
    bullets: [
      "Launched Mya Chat, a multi-tenant website assistant with per-client knowledge and CRM lead capture. Scaled to 750+ websites, 125,000+ conversations, and 45,000+ CRM leads.",
      "Own the CRM, which captures 16,000+ new leads a month, and bi-directional email and SMS that have exchanged 120,000+ messages.",
      "Led Ask Mya, an AI copilot for questions, lead and review actions, and enriched support tickets. Owned evaluation, guardrails, and a controlled rollout.",
      "Launched workflow automation for lead engagement, review responses, and outbound webhooks. 13,000+ actions have run without staff input.",
      "Owned the Take Actions roadmap in the Success Center 2.0 rebuild, bringing leads, reviews, social posts, listings, and website content into one workspace.",
    ],
  },
  {
    company: "Pluralsight",
    logo: "pluralsight.svg",
    role: "Product Manager",
    period: "Apr 2023 - Mar 2024",
    context: "An upskilling platform offering expert-led courses and resources to enhance technology skills.",
    page: { href: "/work/ps-buddy", label: "PS Buddy" },
    bullets: [
      "Directed Curriculum Workflow, a shared planning system for integrated course plans, cutting content delivery time by 25%.",
      "Shipped content freshness reviews that raised satisfaction from 5 to 9 out of 10 within six months.",
      "Defined PS Buddy, a generative AI coding assistant, including prompt behavior and evaluation. Lab completion rose 20%.",
    ],
  },
  {
    company: "ElectricPe",
    logo: "electricpe.webp",
    role: "Associate Product Manager",
    period: "Dec 2021 - Apr 2023",
    context: "A digital platform providing access to a network of electric vehicle charging stations and related services.",
    bullets: [
      "Owned the roadmap for the consumer charging app and the operator app, with a cross-functional team of 15+.",
      "Set up acquisition, activation, engagement, and retention analytics, then used interviews and that data to drive 2x bookings and energy use and 5x quarterly acquisition growth.",
      "Launched a charging subscription that contributed 60% of monthly recurring revenue and improved retention by 35%.",
    ],
  },
  {
    company: "Embibe",
    logo: "embibe.svg",
    role: "Product Analyst",
    period: "Sep 2019 - Dec 2021",
    context: "An AI-powered educational platform offering personalized learning and assessment solutions.",
    bullets: [
      "Managed the knowledge graph that delivered learning outcomes for 2+ million students.",
      "Wrote the requirements for a content management system used by 150+ academicians.",
      "Partnered with engineering and content to deliver 2.5+ million entities for launch.",
    ],
  },
]

export const education = [
  {
    school: "Indian School of Business",
    credential: "Executive Programme in Business Management",
    period: "Sep 2025 - Jun 2026",
  },
  {
    school: "National Institute of Technology, Rourkela",
    credential: "M.Tech, Electrical Engineering",
    period: "Jul 2017 - May 2019",
  },
  {
    school: "College of Engineering Roorkee",
    credential: "B.Tech, Electrical and Electronics Engineering",
    period: "Jul 2012 - May 2016",
  },
]

export const credentials = [
  "Certified Scrum Product Owner, Scrum Alliance",
  "Product Management Certification, Pendo and Mind the Product",
]
