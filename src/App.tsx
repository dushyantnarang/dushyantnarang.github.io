import { Contact } from "./components/Contact.tsx"
import { Hero } from "./components/Hero.tsx"
import { Nav } from "./components/Nav.tsx"
import { Outcomes } from "./components/Outcomes.tsx"
import { About } from "./pages/About.tsx"
import { Resume } from "./pages/Resume.tsx"
import { WorkPage } from "./pages/WorkPage.tsx"

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, "")
  return path === "" ? "/" : path
}

export default function App() {
  const path = currentPath()

  if (path === "/about") return <About />
  if (path === "/work" || path === "/work/ps-buddy") return <WorkPage />
  if (path === "/resume") return <Resume />

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Outcomes />
      </main>
      <Contact />
    </>
  )
}
