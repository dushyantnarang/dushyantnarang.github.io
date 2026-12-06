import { Contact } from "./components/Contact.tsx"
import { Education } from "./components/Education.tsx"
import { Experience } from "./components/Experience.tsx"
import { Hero } from "./components/Hero.tsx"
import { Nav } from "./components/Nav.tsx"
import { Outcomes } from "./components/Outcomes.tsx"
import { Work } from "./components/Work.tsx"
import { About } from "./pages/About.tsx"
import { PsBuddy } from "./pages/PsBuddy.tsx"

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, "")
  return path === "" ? "/" : path
}

export default function App() {
  const path = currentPath()

  if (path === "/about") return <About />
  if (path === "/work/ps-buddy") return <PsBuddy />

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
