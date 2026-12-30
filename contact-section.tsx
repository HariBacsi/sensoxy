import { ArrowUpRight, Mail, PhoneCall } from 'lucide-react'
import { quoteEmailUrl, site } from '@/lib/site'

export function ContactSection({
  id = 'kapcsolat',
  eyebrow = 'Kapcsolat',
  title,
  description,
  mailHref = quoteEmailUrl,
}: {
  id?: string
  eyebrow?: string
  title: string
  description: string
  mailHref?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-cim`}
      className="scroll-mt-24 bg-primary text-primary-foreground"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <p className="eyebrow text-accent-bright">{eyebrow}</p>
          <h2 id={`${id}-cim`} className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/75">
            {description}
          </p>
        </div>

        <ul className="flex flex-col gap-4">
          <li>
            <a
              href={mailHref}
              target={mailHref.startsWith('http') ? '_blank' : undefined}
              rel={mailHref.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={`E-mail írása: ${site.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-primary-foreground/15 bg-white/[0.04] p-5 transition-colors hover:border-accent-bright/60 hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright sm:p-6"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-bright text-primary">
                <Mail className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
                  E-mail – ajánlatkérés
                </span>
                <span className="mt-1 block truncate font-display text-lg font-bold text-primary-foreground sm:text-xl">
                  {site.email}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-5 shrink-0 text-accent-bright transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </li>
          <li className="grid gap-4 sm:grid-cols-2">
            {site.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="group flex items-center gap-3.5 rounded-2xl border border-primary-foreground/15 bg-white/[0.04] p-5 transition-colors hover:border-accent-bright/60 hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-bright transition-colors group-hover:bg-accent-bright group-hover:text-primary">
                  <PhoneCall className="size-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
                    Telefon
                  </span>
                  <span className="mt-1 block whitespace-nowrap font-display text-lg font-bold text-primary-foreground">
                    {phone.label}
                  </span>
                </span>
              </a>
            ))}
          </li>
        </ul>
      </div>
    </section>
  )
}
