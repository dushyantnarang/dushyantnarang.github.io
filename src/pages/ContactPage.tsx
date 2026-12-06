import { Contact } from "../components/Contact.tsx"
import { Nav } from "../components/Nav.tsx"

export function ContactPage() {
  return (
    <>
      <Nav />
      <main className="pt-12">
        <Contact />
      </main>
    </>
  )
}
