import Link from 'next/link'
import { Logo } from '@/components/logo'
import { quoteEmailUrl, site } from '@/lib/site'

const footerLinks = [
  { label: 'Szolgáltatásaink', href: '/#szolgaltatasok' },
  { label: 'Tűzoltóságoknak', href: '/tuzoltosagoknak' },
  { label: 'Kapcsolat', href: '/#kapcsolat' },
  { label: 'Ajánlatkérés', href: quoteEmailUrl },
]

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground/75">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Logo tone="dark" />
          <p className="font-display text-lg font-medium tracking-wide text-primary-foreground/90">
            {site.tagline}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Minden jog fenntartva.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) =>
              /^(mailto:|https?:)/.test(link.href) ? (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="transition-colors hover:text-accent-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ) : (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-accent-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </footer>
  )
}
