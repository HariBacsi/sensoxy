import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const base =
  'inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&_svg]:size-4 [&_svg]:shrink-0'

const variants = {
  accent: 'bg-accent text-accent-foreground hover:bg-accent/90',
  'ghost-light':
    'border border-primary-foreground/25 text-primary-foreground hover:border-accent-bright hover:text-accent-bright',
  'ghost-dark': 'border border-border bg-card text-primary hover:border-accent hover:text-accent',
} as const

export type ActionVariant = keyof typeof variants

export function ActionLink({
  href,
  variant = 'accent',
  className,
  children,
}: {
  href: string
  variant?: ActionVariant
  className?: string
  children: ReactNode
}) {
  const classes = cn(base, variants[variant], className)

  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    )
  }

  if (/^(mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
