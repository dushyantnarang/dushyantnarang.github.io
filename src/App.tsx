import { Contact } from "./components/Contact.tsx"
import { Education } from "./components/Education.tsx"
import { Experience } from "./components/Experience.tsx"
import { Hero } from "./components/Hero.tsx"
import { Nav } from "./components/Nav.tsx"
import { Outcomes } from "./components/Outcomes.tsx"
import { Work } from "./components/Work.tsx"

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Outcomes />
        <Work />
        <Experience />
        <Education />
      </main>
      <Contact />
    </>
  )
}
