import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { ActionLink } from '@/components/actions'

export function BrigadeBanner() {
  return (
    <section
      aria-labelledby="tuzoltosagok-cim"
      className="relative bg-navy-deep text-primary-foreground"
    >
      <div className="grid lg:grid-cols-12">
        <div className="relative min-h-64 sm:min-h-80 lg:col-span-5 lg:min-h-full">
          <Image
            src="/images/volunteer-brigade.png"
            alt="Két önkéntes tűzoltó a tűzoltóautó mellett áll egy vidéki tűzoltószertár előtt"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[50%_40%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-navy-deep"
          />
        </div>

        <div className="flex flex-col justify-center px-4 py-14 sm:px-8 lg:col-span-7 lg:px-16 lg:py-20">
          <p className="eyebrow text-accent-bright">Kiemelt figyelem</p>
          <h2
            id="tuzoltosagok-cim"
            className="mt-3 max-w-xl text-3xl font-bold text-balance sm:text-4xl"
          >
            Kiemelt figyelem az{' '}
            <span className="text-accent-bright">önkéntes tűzoltó egyesületeknek!</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            Tudjuk, hogy az önkéntes tűzoltók milyen nehéz helyzetben dolgoznak: saját
            szabadidejükből, sokszor szűkös anyagi keretek között végeznek életmentő munkát. Ezért
            az önkéntes tűzoltó egyesületeknek kedvezményes áron biztosítjuk légzésvédelmi és
            gázkészülék-technikai szolgáltatásainkat, hogy a felszerelésük mindig megbízható legyen,
            amikor a legnagyobb szükség van rá.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ActionLink href="/tuzoltosagoknak" variant="accent">
              Áraink tűzoltóságoknak
              <ArrowRight aria-hidden />
            </ActionLink>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="absolute right-6 top-6 inline-flex -rotate-6 items-center rounded-xl bg-accent-bright px-4 py-2.5 font-display text-base font-extrabold leading-tight text-primary shadow-lg shadow-black/30 sm:right-10 sm:top-8 sm:px-5 sm:py-3 sm:text-xl lg:right-12"
      >
        Együtt a biztonságért!
      </p>
    </section>
  )
}
