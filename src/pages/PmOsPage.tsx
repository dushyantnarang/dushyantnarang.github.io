import { Artifacts } from "../components/pmos/Artifacts.tsx"
import { Closing } from "../components/pmos/Closing.tsx"
import { Intro } from "../components/pmos/Intro.tsx"
import { Layers } from "../components/pmos/Layers.tsx"
import { Walkthrough } from "../components/pmos/Walkthrough.tsx"
import { WeekJobs } from "../components/pmos/WeekJobs.tsx"
import { Nav } from "../components/Nav.tsx"

export function PmOsPage() {
  return (
    <>
      <Nav />
      <main>
        <Intro />
        <WeekJobs />
        <Layers />
        <Walkthrough />
        <Artifacts />
        <Closing />
      </main>
    </>
  )
}
