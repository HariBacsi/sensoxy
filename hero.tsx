import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { ActionLink } from '@/components/actions'
import { quoteEmailUrl } from '@/lib/site'

const focusAreas = [
  'Hordozható gázkészülékek',
  'Légzőkészülékek',
  'Tüdőautomaták',
  'Légzésvédelmi eszközök',
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
      <Image
        src="/images/hero-firefighter.png"
        alt="Tűzoltó védőfelszerelésben kézi gázkészüléket ellenőriz füstös helyszínen"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[70%_30%] opacity-90"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/15"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent"
      />

      <div className="relative mx-auto flex min-h-[84svh] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[78vh] lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="animate-rise inline-flex rounded-full border border-accent-bright/30 bg-white/5 px-4 py-1.5 text-[0.7rem] font-semibold uppercase leading-snug tracking-[0.14em] text-accent-bright backdrop-blur-sm">
            Légzésvédelmi és gázkészülék-technikai szakszerviz
          </p>

          <h1
            className="animate-rise mt-6 text-4xl font-extrabold leading-[1.05] text-balance sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '90ms' }}
          >
            Az eszközök megbízhatósága{' '}
            <span className="text-accent-bright">emberéleteket is jelenthet.</span>
          </h1>

          <p
            className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            A SensOxy System légzésvédelmi és gázkészülék-technikai eszközök felülvizsgálatával,
            karbantartásával és javításával áll ügyfelei rendelkezésére.
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '270ms' }}
          >
            <ActionLink href="#szolgaltatasok" variant="accent">
              Szolgáltatásaink
              <ArrowRight aria-hidden />
            </ActionLink>
            <ActionLink href={quoteEmailUrl} variant="ghost-light">
              Ajánlatkérés
            </ActionLink>
          </div>
        </div>

        <ul
          className="animate-rise mt-14 flex max-w-3xl flex-wrap gap-x-6 gap-y-2.5 border-t border-white/10 pt-6 text-sm text-primary-foreground/75"
          style={{ animationDelay: '360ms' }}
        >
          {focusAreas.map((area) => (
            <li key={area} className="flex items-center gap-2">
              <Check className="size-4 text-accent-bright" aria-hidden />
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
