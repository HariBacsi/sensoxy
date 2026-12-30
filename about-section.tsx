import Image from 'next/image'
import { Check } from 'lucide-react'
import { SectionIntro } from '@/components/section-intro'

const highlights = [
  'Gyártói előírások szerinti felülvizsgálat',
  'Karbantartás és javítás egy helyen',
  'Átlátható, előre egyeztetett árak',
  'Kedvezmény önkéntes tűzoltó egyesületeknek',
]

export function AboutSection({ id = 'rolunk' }: { id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-cim`} className="scroll-mt-24 bg-background pb-20 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/service-bench.png"
              alt="Légzőkészülék álarc, sűrített levegős palack és nyomásmérő a szervizasztalon"
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionIntro
            align="left"
            eyebrow="Rólunk"
            titleId={`${id}-cim`}
            title={
              <>
                Szakértelem, amire a bevetésen is{' '}
                <span className="text-accent">számíthat</span>
              </>
            }
          />
          <p className="mt-5 text-base leading-relaxed text-foreground/80">
            A SensOxy System légzésvédelmi eszközökkel és hordozható gázkészülékekkel foglalkozó
            biztonságtechnikai vállalkozás. Felülvizsgálatot, karbantartást és javítást végzünk –
            legyen szó hordozható gázkészülékről, sűrített levegős légzőkészülékről, tüdőautomatáról
            vagy egyéb légzésvédelmi eszközről.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            Hiszünk abban, hogy a felszerelés csak akkor ér valamit, ha a legrosszabb pillanatban is
            működik. Ezért precíz, gyártói előírások szerinti munkával, átlátható árazással és az
            önkéntes tűzoltóságok számára kedvezményes feltételekkel állunk ügyfeleink
            rendelkezésére.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-foreground">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="size-3" aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
