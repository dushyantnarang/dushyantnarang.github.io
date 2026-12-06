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
  { href: "/work", id: "work", label: "Work" },
  { href: "/resume", id: "resume", label: "Resume" },
  { href: "/contact", id: "contact", label: "Contact" },
] as const

export const aboutParagraphs = [
  "I build the AI layer at MyAdvice for healthcare and legal practices. A website assistant answers from each practice's own knowledge. An in-product copilot lets a client ask, look up their account, and raise a support issue. Workflow automation follows up on leads and reviews without a person in the loop.",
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

export const sideProject = {
  index: "04",
  title: "Handovr",
  org: "Independent",
  period: "2026",
  summary:
    "B2B SaaS post-booking operating layer for Indian real estate developers and buyers. Gives developers and buyers shared visibility into construction progress, payments, RERA/OC compliance, and handover. Built solo end-to-end (product, design, and engineering) from an ISB Executive Programme capstone.",
}

export type Role = {
  company: string
  logo: string
  role: string
  period: string
  context: string
  bullets: string[]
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
      "Defined and launched Mya Chat, a multi-tenant AI website assistant using per-client knowledge, configurable behaviour, and CRM-integrated lead workflows. Scaled to 750+ client websites, handling 125,000+ conversations and generating 45,000+ CRM leads.",
      "Own the CRM in Success Center, capturing 16,000+ new leads a month. Built bi-directional email and SMS on SendGrid and Twilio, exchanging 120,000+ messages with leads.",
      "Led the buildout of Ask Mya, shifting Success Center from menu navigation to an AI copilot: clients ask questions, act on leads and reviews, and raise support issues as enriched Zendesk tickets in one conversation. Built on intent classification, RAG, and MCP; owned evaluation, guardrails, and controlled rollout.",
      "Designed and launched a configurable Workflow Automation layer for lead engagement, review responses, and outbound webhooks, supporting scheduled and event-based triggers and running 13,000+ automated actions without staff input.",
      "Owned strategy and roadmap for Take Actions in the Success Center 2.0 rebuild, unifying leads, reviews, social posts, listings and website content into a single workspace.",
    ],
  },
  {
    company: "Pluralsight",
    logo: "pluralsight.svg",
    role: "Product Manager",
    period: "Apr 2023 - Mar 2024",
    context: "An upskilling platform offering expert-led courses and resources to enhance technology skills.",
    bullets: [
      "Directed the roadmap and delivery of Curriculum Workflow, a shared planning system that enabled content teams to create and manage Integrated Learning Experience (ILX) course plans, reducing content delivery time by 25%.",
      "Implemented Content Freshness Review workflows to systematically identify and refresh outdated content, increasing customer satisfaction from 5 to 9 out of 10 within six months.",
      "Designed PS Buddy, a generative AI coding assistant for learners. Defined product requirements, success metrics, prompt behavior, and evaluation criteria, improving lab completion rates by 20%. Showcased at Vista Hackathon 2023.",
    ],
  },
  {
    company: "ElectricPe",
    logo: "electricpe.webp",
    role: "Associate Product Manager",
    period: "Dec 2021 - Apr 2023",
    context: "A digital platform providing access to a network of electric vehicle charging stations and related services.",
    bullets: [
      "Owned the product roadmap for EV charging (consumer) and Charge Point Operator (CPO) apps, leading a cross-functional team of 15+ engineers, QA specialists, and designers across both platforms.",
      "Instrumented product analytics across acquisition, activation, engagement, and retention using Mixpanel, establishing the data foundation for customer discovery and pricing strategy work.",
      "Led customer discovery through user interviews, behavioral analytics, and persona development across commercial and personal EV segments, surfacing product gaps that drove 2x growth in user bookings and consumption (kWh) and 5x growth in user acquisition QoQ.",
      "Designed and launched an EV charging subscription plan using pricing experiments and wallet-share analysis, contributing 60% of monthly recurring revenue and improving customer retention by 35%.",
    ],
  },
  {
    company: "Embibe",
    logo: "embibe.png",
    role: "Product Analyst",
    period: "Sep 2019 - Dec 2021",
    context: "An AI-powered educational platform offering personalized learning and assessment solutions.",
    bullets: [
      "Developed and managed Embibe's Knowledge Graph, tracking key performance indicators to guide ongoing product improvements. Learning outcomes delivered for 2+ million students.",
      "Created and maintained product requirement documents to define product scope, features, and functionality for a content management system used by 150+ academicians.",
      "Collaborated with Engineering and Content teams to resolve data discrepancies and deliver 2.5+ million entities for product launch.",
    ],
  },
]

export const education = [
  {
    school: "Indian School of Business Executive Education",
    logo: "isb-mark.png",
    credential: "Executive Programme in Business Management",
    period: "Sep 2025 - Jun 2026",
  },
  {
    school: "National Institute of Technology, Rourkela",
    logo: "nit-rourkela.png",
    credential: "M.Tech, Electrical Engineering",
    period: "Jul 2017 - May 2019",
  },
  {
    school: "College of Engineering Roorkee",
    logo: "coer.png",
    credential: "B.Tech, Electrical and Electronics Engineering",
    period: "Jul 2012 - May 2016",
  },
]

export const resumeSummary =
  "Product manager with 7 years in product across B2B SaaS, platform, and consumer apps, now building AI products for healthcare practice growth at MyAdvice. Experienced leading end-to-end product development, with recent work spanning conversational AI and workflow automation. Shipped an AI website assistant that turns about 36% of conversations into leads, and an automation layer built for the 22,000+ leads and reviews clients receive each month. Partners with stakeholders to turn support and usage signals into scoped releases, with evaluation, privacy, and governance built in."

export const skillGroups = [
  {
    label: "Certifications",
    items:
      "Certified Scrum Product Owner (Scrum Alliance), Product Management Certification Course (Pendo x Mind the Product), The Data Science Course: Complete Data Science Bootcamp (Udemy)",
  },
  {
    label: "Analytics and visualization",
    items: "Google Analytics, Mixpanel, Pendo, Python, SQL, Looker Studio",
  },
  {
    label: "Generative AI and LLMs",
    items:
      "Conversational AI, RAG, automation pipelines, OpenAI APIs, Cursor, Codex, knowledge systems, evals, MCP integrations, prompt engineering",
  },
  {
    label: "Tools and frameworks",
    items:
      "AWS, Confluence, Figma, Git, Google Sheets, Jira, Kanban, Miro, MS Office, Notion, n8n, Obsidian, Scrum, Stitch",
  },
  {
    label: "Techniques",
    items:
      "A/B testing, agile, backlog refinement, competitive analysis, feature prioritization, market research, product lifecycle management, requirements gathering, sprint planning, stakeholder management, user acceptance testing, user stories, wireframing",
  },
]
