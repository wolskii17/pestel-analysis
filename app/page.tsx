import Nav from "@/components/nav"
import Hero from "@/components/hero"
import SiteFooter from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col">
      <Nav />
      <Hero />
      <SiteFooter />
    </main>
  )
}
