import type { Metadata } from 'next'
import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { BrigadeBanner } from '@/components/home/brigade-banner'
import { Hero } from '@/components/home/hero'
import { Services } from '@/components/home/services'
import { WhyUs } from '@/components/home/why-us'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SkipLink } from '@/components/skip-link'

export const metadata: Metadata = {
  title: 'Légzésvédelmi és gázkészülék-technikai szakszerviz',
  description:
    'Hordozható gázkészülékek, légzőkészülékek, tüdőautomaták és légzésvédelmi eszközök felülvizsgálata, karbantartása és javítása. Kedvezményes árak önkéntes tűzoltó egyesületeknek.',
}

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <SiteHeader page="home" />
      <main id="tartalom">
        <Hero />
        <Services />
        <BrigadeBanner />
        <WhyUs />
        <AboutSection />
        <ContactSection
          title="Lépjen kapcsolatba velünk!"
          description="Kérjen ajánlatot, vagy érdeklődjön szolgáltatásainkról – szívesen segítünk."
        />
      </main>
      <SiteFooter />
    </>
  )
}
