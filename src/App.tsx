import { Hero } from "./components/Hero.tsx"
import { Nav } from "./components/Nav.tsx"
import { ContactPage } from "./pages/ContactPage.tsx"
import { MyaChatStory } from "./pages/MyaChatStory.tsx"
import { PmOsPage } from "./pages/PmOsPage.tsx"
import { WorkPage } from "./pages/WorkPage.tsx"

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, "")
  return path === "" ? "/" : path
}

export default function App() {
  const path = currentPath()

  if (path === "/work/mya-chat") return <MyaChatStory />
  if (path === "/work" || path === "/work/ps-buddy") return <WorkPage />
  if (path === "/pm-os") return <PmOsPage />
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
