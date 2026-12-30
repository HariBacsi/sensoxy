import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionIntroProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
  titleId?: string
  className?: string
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  titleId,
  className,
}: SectionIntroProps) {
  const onDark = tone === 'dark'
  const eyebrowClass = cn('eyebrow', onDark && 'text-accent-bright')
  const titleClass = cn(
    'font-bold text-balance',
    onDark ? 'text-primary-foreground' : 'text-primary',
  )
  const descriptionClass = cn(
    'text-base leading-relaxed text-pretty',
    onDark ? 'text-primary-foreground/75' : 'text-muted-foreground',
  )

  if (align === 'left') {
    return (
      <div className={cn('max-w-2xl', className)}>
        {eyebrow && <p className={eyebrowClass}>{eyebrow}</p>}
        <h2 id={titleId} className={cn('mt-3 text-3xl sm:text-4xl', titleClass)}>
          {title}
        </h2>
        {description && <p className={cn('mt-4', descriptionClass)}>{description}</p>}
      </div>
    )
  }

  return (
    <div className={cn('mx-auto flex max-w-3xl flex-col items-center text-center', className)}>
      {eyebrow && <p className={cn('mb-3', eyebrowClass)}>{eyebrow}</p>}
      <div className="flex w-full items-center gap-4 sm:gap-6">
        <span
          aria-hidden
          className={cn('h-px flex-1', onDark ? 'bg-primary-foreground/20' : 'bg-border')}
        />
        <h2 id={titleId} className={cn('text-2xl sm:text-3xl lg:text-4xl', titleClass)}>
          {title}
        </h2>
        <span
          aria-hidden
          className={cn('h-px flex-1', onDark ? 'bg-primary-foreground/20' : 'bg-border')}
        />
      </div>
      {description && <p className={cn('mt-4 max-w-2xl', descriptionClass)}>{description}</p>}
    </div>
  )
}
