import Image from 'next/image'
import { ArrowRight, Tag } from 'lucide-react'
import { ActionLink } from '@/components/actions'
import { brigadeEmailUrl } from '@/lib/site'

export function BrigadeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
      <Image
        src="/images/volunteer-brigade.png"
        alt="Önkéntes tűzoltók a tűzoltóautó mellett egy vidéki tűzoltószertár előtt"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[62%_45%] opacity-45"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/92 to-navy-deep/55"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-accent-bright/30 bg-white/5 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-accent-bright backdrop-blur-sm">
            <Tag className="size-3.5" aria-hidden />
            Tűzoltóságoknak
          </p>

          <h1
            className="animate-rise mt-6 text-3xl font-extrabold leading-[1.08] text-balance sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '90ms' }}
          >
            Kiemelt figyelem az{' '}
            <span className="text-accent-bright">önkéntes tűzoltó egyesületeknek!</span>
          </h1>

          <p
            className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            Tudjuk, hogy az önkéntes tűzoltók milyen nehéz helyzetben vannak: saját szabadidejükből,
            sokszor szűkös anyagi keretek között végeznek életmentő munkát. Ezért számotokra
            kedvezményes áron biztosítjuk légzésvédelmi és gázkészülék-technikai szolgáltatásainkat,
            hogy a munkátokat még biztonságosabban végezhessétek.
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '270ms' }}
          >
            <ActionLink href="#arak" variant="accent">
              Kedvezményes áraink
              <ArrowRight aria-hidden />
            </ActionLink>
            <ActionLink href={brigadeEmailUrl} variant="ghost-light">
              Ajánlatot kérek
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
