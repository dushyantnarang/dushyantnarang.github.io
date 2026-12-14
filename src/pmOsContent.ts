import {
  Compass,
  FileText,
  FolderTree,
  Inbox,
  ListChecks,
  Plug,
  Rocket,
  ScrollText,
  UserCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react"

export const pmOsIntro = {
  eyebrow: "PM operating system",
  title: "How I run product work from a folder of markdown files",
  lede: "A vault, a short rulebook, and a set of skills that keep context across every project I own, and ask before they act.",
  paragraphs: [
    "A product manager's week is spread across support tickets, customer calls, specs, sprint tickets, launches, and a dozen tools. The context lives in people's heads and in six apps, so every task starts with a search.",
    "I keep that work in one Obsidian vault and let an AI agent work inside it. The agent is only as useful as what it is given, so the system separates four things: the context it reads, the rules it always follows, the skills it runs on request, and the tools that reach live systems.",
    "One principle sits on top of all four. The agent proposes and I decide. Nothing goes into a shared system, or out to a person, without my approval.",
  ],
}

export const pmOsStats = [
  { value: "20+", label: "Skills" },
  { value: "7", label: "Always-on rules" },
  { value: "7", label: "Connected tools" },
]

export type WeekJob = {
  id: string
  icon: LucideIcon
  job: string
  moment: string
  skills: string[]
  does: string
  gate: string
}

export const weekJobs: WeekJob[] = [
  {
    id: "capture",
    icon: Inbox,
    job: "Capture what clients are saying",
    moment: "Signals arrive as support tickets, call summaries, and forwarded emails.",
    skills: ["weekly-signal-digest"],
    does: "Pulls a week of input from four sources, drops duplicates and noise, groups the rest into themes, and drafts log entries.",
    gate: "I approve each row before it is logged.",
  },
  {
    id: "decide",
    icon: Compass,
    job: "Decide what to build next",
    moment: "Ideas pile up on a company board, and the notes about them drift from it.",
    skills: ["backlog-grooming"],
    does: "Compares my backlog with the live idea board, flags drift, stale ideas, and items ready to submit.",
    gate: "No file changes until I confirm each recommendation.",
  },
  {
    id: "specify",
    icon: FileText,
    job: "Write the spec",
    moment: "A PRD has to be consistent with the last one, and with what the product does today.",
    skills: ["prd-generation", "user-story-generation"],
    does: "Drafts PRDs, then user stories with acceptance criteria and edge cases, in a fixed structure: goals, user stories, workflows, constraints.",
    gate: "The PRD stays the single source of truth. I review every draft.",
  },
  {
    id: "plan",
    icon: ListChecks,
    job: "Plan the sprint",
    moment: "Tickets written from memory describe behavior that no longer exists.",
    skills: ["sprint-planning"],
    does: "Drafts tickets in a planning doc, checks each idea against the product code, then writes self-contained tickets.",
    gate: "No ticket is created until I approve the draft.",
  },
  {
    id: "meetings",
    icon: Users,
    job: "Run the meetings",
    moment: "Transcripts are long, and the action items are buried in them.",
    skills: ["meeting-notes"],
    does: "Turns a transcript into a structured note with decisions and action items, and archives old notes after settling open items.",
    gate: "An open item gets a home before its note is archived.",
  },
  {
    id: "launch",
    icon: Rocket,
    job: "Launch and teach",
    moment: "A release needs a help article, training material, an FAQ, and announcements.",
    skills: ["product-launch"],
    does: "Builds the launch package from one source: help article, training deck, internal FAQ, and draft communications.",
    gate: "Everything is a draft. Nothing is sent.",
  },
]

export type Layer = {
  id: string
  icon: LucideIcon
  name: string
  what: string
  example: string
  why: string
}

export const layers: Layer[] = [
  {
    id: "context",
    icon: FolderTree,
    name: "Context",
    what: "The vault. Projects, areas, resources, and tasks, with one canonical home for every fact.",
    example: "Each project has a PRD and a dated Notes log.",
    why: "The agent reads before it writes, so it starts from the facts I start from.",
  },
  {
    id: "rules",
    icon: ScrollText,
    name: "Rules",
    what: "Constraints that apply to every chat. Short, because they load every time.",
    example: "Never send an email unless I say send it in that message.",
    why: "If breaking it causes a bad outcome, it is a rule.",
  },
  {
    id: "skills",
    icon: Workflow,
    name: "Skills",
    what: "Procedures I trigger by phrase. Each has a trigger, steps, an output format, and constraints.",
    example: "The phrase \"weekly signal digest\" runs a seven-step procedure.",
    why: "If it is a workflow, it is a skill.",
  },
  {
    id: "tools",
    icon: Plug,
    name: "Tools",
    what: "Connectors to live systems: issue tracker, docs, mail, calendar, product analytics, database, design, and the product code.",
    example: "Read the live board first, then draft changes.",
    why: "Reading is cheap and reversible. Writing is neither.",
  },
  {
    id: "you",
    icon: UserCheck,
    name: "You",
    what: "The approval gates. I set priorities, confirm every write to a shared system, and decide what gets sent.",
    example: "The agent proposes six rows. I take four.",
    why: "Judgment stays with the person who answers for the outcome.",
  },
]

export type SystemStep = {
  lane: string
  title: string
  detail: string
}

export const systemSteps: SystemStep[] = [
  { lane: "You", title: "Ask", detail: "\"weekly signal digest\"" },
  {
    lane: "Context",
    title: "Read what is already logged",
    detail: "The signal log and the backlog, so duplicates are skipped.",
  },
  {
    lane: "Rule",
    title: "Apply the constraints",
    detail: "Read only on every source. No email is sent, no ticket is created.",
  },
  {
    lane: "Skill",
    title: "Run the digest procedure",
    detail: "Drop noise, group themes, draft log entries.",
  },
  {
    lane: "Tool",
    title: "Pull the week",
    detail: "Inbox, support escalations, new ideas, product feedback.",
  },
  {
    lane: "You",
    title: "Approve",
    detail: "Six rows proposed. I take four and edit one.",
  },
  {
    lane: "Context",
    title: "Write",
    detail: "Four rows land in the log, in date order.",
  },
]

export const systemDemoNote = "Illustrative run. The numbers are examples."

export type Artifact = {
  id: string
  title: string
  file: string
  caption: string
  body: string
}

export const artifacts: Artifact[] = [
  {
    id: "skill",
    title: "A skill",
    file: "skills/weekly-signal-digest/SKILL.md",
    caption: "A trigger, ordered steps, and constraints. The approval gate is written into the procedure.",
    body: `---
name: weekly-signal-digest
description: Collect the week's product signals,
  group them into themes, and propose log entries.
  Nothing is written until the user approves.
---

## Steps
1. Read what is already logged
2. Pull the sources in parallel
3. Drop duplicates and noise
4. Cluster into themes (at most 8 rows)
5. Draft the rows
6. Present the digest, ask which to add
7. Write only the approved rows

## Constraints
- Write nothing until the user approves rows
- Read only on mail, tickets, and analytics
- Capture raw signals. Do not score or rank
- Use only facts present in the source`,
  },
  {
    id: "rule",
    title: "A rule",
    file: ".cursor/rules/vault-context.mdc",
    caption: "Memory with a gate: the agent proposes what the vault should remember and writes it only after a yes.",
    body: `# Vault context

When a chat produces something the vault should
remember, propose the change and wait. Write it
only after the user confirms.

## What counts
A decision, a corrected fact, a person, a term,
a constraint, or an open question that will
matter in a later session. Skip chatter and
one-off drafts.

## What to do
1. Self-heal: the fact corrects an existing note.
   Name the file and the exact replacement.
2. Capture: the fact is new and has one clear
   home. Propose that file.
3. Undefined: a name or term is not in the vault.
   Stop and ask. Do not invent it.
4. Links: if no note matches, treat it as
   undefined and ask.`,
  },
  {
    id: "layout",
    title: "The layout",
    file: "vault/",
    caption: "Rules load every chat, so there are seven. Skills load on request, so there are twenty.",
    body: `AGENTS.md                who the agent is, how it routes
.cursor/
  rules/                 always on (7)
    vault-conventions
    vault-context
    no-autonomous-email
    task-management
    jira-defaults
    pendo-defaults
    mysql-defaults
  skills/                on request (20)
    weekly-signal-digest
    backlog-grooming
    prd-generation
    sprint-planning
    meeting-notes
    product-launch
    vault-sync-check
    ... 13 more
00_Notes/   01_Tasks/   02_Projects/
03_Areas/   04_Resources/   05_Code/`,
  },
  {
    id: "log",
    title: "A log entry",
    file: "03_Areas/Roadmap/Signal Log.md",
    caption: "Raw capture in a fixed shape. No scoring, because scoring belongs to the company board.",
    body: `2026-12-02  |  Internal Observation
Two notification styles appear in the app, and
one disappears before it can be read.
Linked: [[App UX]]

2026-11-25  |  Customer / Rep Signal
Clients ask why a listing score dropped with no
change on their side.
Linked: [[Listings]]

Example entries. Source types: Business Request,
Customer / Rep Signal, Industry Trend,
Internal Observation, Pendo / Data.`,
  },
]
