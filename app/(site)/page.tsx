import { HeroPage } from "@/features/hero/hero"

import CasesPage from "@/features/cases/cases"
import { ServicesPage } from "@/features/services/services-page"
import ApproachPage from "@/features/approach/approach-page"
import ContactsSection from "@/features/contact/contact-page"

export default function Home() {
  return (
    <div>
      <HeroPage />
      <div className="mx-auto py-28">
        <ServicesPage />
        <ApproachPage />
        <CasesPage />
        <ContactsSection />
      </div>
    </div>
  )
}
