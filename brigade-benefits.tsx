import { ClipboardCheck, Handshake, Timer } from 'lucide-react'

const benefits = [
  {
    icon: Handshake,
    title: 'Kedvezményes szervizárak',
    text: 'Az önkéntes tűzoltó egyesületeknek szolgáltatásainkat kedvezményes áron biztosítjuk.',
  },
  {
    icon: ClipboardCheck,
    title: 'Minden eszköz egy helyen',
    text: 'Hordozható gázkészülékek, légzőkészülékek, tüdőautomaták és légzésvédelmi eszközök egy helyen.',
  },
  {
    icon: Timer,
    title: 'Gyors, tervezhető ügyintézés',
    text: 'Előre egyeztetett időpontok, követhető határidők és személyes kapcsolattartás.',
  },
]

export function BrigadeBenefits() {
  return (
    <section aria-label="Amit az önkéntes tűzoltóságoknak kínálunk" className="bg-background py-16 lg:py-20">
      <ul className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {benefits.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex gap-4 rounded-2xl border border-border bg-card p-6"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-mist text-accent">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-primary">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
