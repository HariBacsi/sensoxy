import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({
  tone = 'light',
  className,
}: {
  tone?: 'light' | 'dark'
  className?: string
}) {
  const onDark = tone === 'dark'

  return (
    <Link
      href="/"
      aria-label="SensOxy System – főoldal"
      className={cn('inline-flex shrink-0 flex-col leading-none', className)}
    >
      <span
        className={cn(
          'font-display text-2xl font-extrabold leading-none tracking-[0.14em] sm:text-[1.65rem]',
          onDark ? 'text-white' : 'text-primary',
        )}
      >
        SENS<span className={onDark ? 'text-accent-bright' : 'text-accent'}>OXY</span>
      </span>
      <span className="mt-1.5 flex items-center gap-2">
        <span
          aria-hidden
          className={cn('h-px flex-1', onDark ? 'bg-accent-bright/60' : 'bg-accent/60')}
        />
        <span
          className={cn(
            'pl-[0.42em] text-[0.58rem] font-semibold uppercase leading-none tracking-[0.42em]',
            onDark ? 'text-accent-bright' : 'text-accent',
          )}
        >
          System
        </span>
        <span
          aria-hidden
          className={cn('h-px flex-1', onDark ? 'bg-accent-bright/60' : 'bg-accent/60')}
        />
      </span>
    </Link>
  )
}
