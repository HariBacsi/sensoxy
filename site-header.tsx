'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, Phone, X } from 'lucide-react'
import { ActionLink } from '@/components/actions'
import { Logo } from '@/components/logo'
import { quoteEmailUrl, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export type PageKey = 'home' | 'brigades'

const NAV_ITEMS: { label: string; href: Record<PageKey, string>; page?: PageKey }[] = [
  { label: 'Főoldal', href: { home: '/', brigades: '/' }, page: 'home' },
  { label: 'Szolgáltatásaink', href: { home: '#szolgaltatasok', brigades: '/#szolgaltatasok' } },
  {
    label: 'Tűzoltóságoknak',
    href: { home: '/tuzoltosagoknak', brigades: '/tuzoltosagoknak' },
    page: 'brigades',
  },
  { label: 'Rólunk', href: { home: '#rolunk', brigades: '#rolunk' } },
  { label: 'Kapcsolat', href: { home: '#kapcsolat', brigades: '#kapcsolat' } },
]

export function SiteHeader({ page }: { page: PageKey }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Főnavigáció" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const active = item.page === page
              return (
                <li key={item.label}>
                  <Link
                    href={item.href[page]}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-block py-2 text-sm font-medium transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
                      active ? 'text-accent' : 'text-foreground/80',
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent"
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.phones[0].href}
            className="hidden items-center gap-2 whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent xl:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            {site.phones[0].label}
          </a>
          <ActionLink
            href={quoteEmailUrl}
            className="h-10 px-5 text-xs uppercase tracking-[0.08em]"
          >
            Ajánlatkérés
          </ActionLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobil-menu"
          aria-label={open ? 'Menü bezárása' : 'Menü megnyitása'}
          className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      <div
        id="mobil-menu"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
      >
        <nav aria-label="Mobil navigáció" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = item.page === page
              return (
                <li key={item.label}>
                  <Link
                    href={item.href[page]}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block border-b border-border/70 py-3.5 text-base font-medium',
                      active ? 'text-accent' : 'text-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="mt-5 flex flex-col gap-3">
            <ActionLink href={quoteEmailUrl} className="w-full">
              Ajánlatkérés e-mailben
            </ActionLink>
            <a
              href={site.phones[0].href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-card text-sm font-semibold text-primary"
            >
              <Phone className="size-4" aria-hidden />
              {site.phones[0].label}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
