import { Hero } from "./components/Hero.tsx"
import { Nav } from "./components/Nav.tsx"
import { ContactPage } from "./pages/ContactPage.tsx"
import { Resume } from "./pages/Resume.tsx"
import { WorkPage } from "./pages/WorkPage.tsx"

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, "")
  return path === "" ? "/" : path
}

export default function App() {
  const path = currentPath()

  if (path === "/work" || path === "/work/ps-buddy") return <WorkPage />
  if (path === "/resume") return <Resume />
  if (path === "/contact") return <ContactPage />

  return (
    <>
      <Nav />
      <main>
        <Hero />
      </main>
    </>
  )
}
