import { BadgeCheck, Handshake, Heart, Timer } from 'lucide-react'
import { SectionIntro } from '@/components/section-intro'

const reasons = [
  {
    icon: BadgeCheck,
    title: 'Szakértelem és megbízhatóság',
    text: 'Gyártói előírások szerint, precízen dolgozunk.',
  },
  {
    icon: Timer,
    title: 'Gyors és precíz szolgáltatás',
    text: 'Rövid átfutási idő, előre egyeztetett határidőkkel.',
  },
  {
    icon: Handshake,
    title: 'Kedvező lehetőségek a tűzoltóságoknak',
    text: 'Az önkéntes tűzoltó egyesületeknek kedvezményes áron dolgozunk.',
  },
  {
    icon: Heart,
    title: 'A biztonság iránti elkötelezettség',
    text: 'Mert a felszerelés megbízhatósága életet jelent.',
  },
]

export function WhyUs() {
  return (
    <section
      aria-labelledby="miert-cim"
      className="bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionIntro titleId="miert-cim" title="Miért a SensOxy System?" />

        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-mist text-accent">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-balance text-primary">{title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-16 max-w-3xl rounded-2xl bg-primary px-6 py-10 text-center font-display text-2xl font-semibold text-balance text-primary-foreground sm:px-12 sm:py-12 sm:text-3xl">
          Mert azok biztonsága is fontos,{' '}
          <span className="text-accent-bright">akik másokért dolgoznak.</span>
        </p>
      </div>
    </section>
  )
}
