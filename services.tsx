import { Activity, Gauge, ShieldCheck, Wind } from 'lucide-react'
import { SectionIntro } from '@/components/section-intro'

const services = [
  { icon: Gauge, title: 'Hordozható gázkészülékek', text: 'Felülvizsgálat és javítás' },
  { icon: Wind, title: 'Légzőkészülékek', text: 'Felülvizsgálat és javítás' },
  { icon: Activity, title: 'Tüdőautomaták', text: 'Felülvizsgálat és javítás' },
  { icon: ShieldCheck, title: 'Légzésvédelmi eszközök', text: 'Műszaki ellenőrzés' },
]

export function Services() {
  return (
    <section
      id="szolgaltatasok"
      aria-labelledby="szolgaltatasok-cim"
      className="scroll-mt-24 bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          titleId="szolgaltatasok-cim"
          title="Szolgáltatásaink"
          description="Négy fő terület, egy helyen – a felülvizsgálattól a javításig, gyártói előírások szerint."
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => (
            <li key={title} className="group bg-card p-7 transition-colors hover:bg-mist lg:p-8">
              <span className="flex size-13 items-center justify-center rounded-xl bg-mist text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-primary">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
