import type { Metadata } from 'next'
import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { BrigadeBenefits } from '@/components/fire-departments/brigade-benefits'
import { BrigadeHero } from '@/components/fire-departments/brigade-hero'
import { PricingList } from '@/components/fire-departments/pricing-list'
import { SectionIntro } from '@/components/section-intro'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SkipLink } from '@/components/skip-link'
import { brigadeEmailUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Tűzoltóságoknak – kedvezményes szerviz önkéntes tűzoltó egyesületeknek',
  description:
    'Az önkéntes tűzoltó egyesületeknek kedvezményes áron biztosítjuk légzésvédelmi és gázkészülék-technikai szolgáltatásainkat. Kattintson ide kedvezményes árainkért, vagy kérjen ajánlatot e-mailben.',
}

export default function FireDepartmentsPage() {
  return (
    <>
      <SkipLink />
      <SiteHeader page="brigades" />
      <main id="tartalom">
        <BrigadeHero />
        <BrigadeBenefits />

        <section
          id="arak"
          aria-labelledby="arak-cim"
          className="scroll-mt-24 bg-mist/60 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              titleId="arak-cim"
              eyebrow="Áraink"
              title="Kedvezményes áraink"
              description="Összegyűjtöttük, mennyiért vállaljuk az önkéntes tűzoltó egyesületek eszközeinek felülvizsgálatát. Nyissa meg az árlistát egy kattintással."
            />
            <div className="mt-10">
              <PricingList />
            </div>
          </div>
        </section>

        <AboutSection />

        <ContactSection
          eyebrow="Ajánlatkérés"
          title="Kérjen árajánlatot!"
          description="Írjon nekünk e-mailt, vagy hívjon minket az alábbi számok egyikén – az önkéntes tűzoltó egyesületeknek járó kedvezményt már az első válaszban érvényesítjük. Az árajánlat az alábbi elérhetőségeken kérhető."
          mailHref={brigadeEmailUrl}
        />
      </main>
      <SiteFooter />
    </>
  )
}
