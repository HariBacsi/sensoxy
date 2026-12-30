'use client'

import { useId, useState } from 'react'
import { ChevronDown, CircleCheck, Tag } from 'lucide-react'
import { ActionLink } from '@/components/actions'
import { brigadeEmailUrl, formatHuf, priceList } from '@/lib/site'
import { cn } from '@/lib/utils'

export function PricingList() {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm shadow-primary/5">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-mist/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:px-8 sm:py-6"
      >
        <span className="flex items-center gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Tag className="size-5" aria-hidden />
          </span>
          <span>
            <span className="block font-display text-lg font-bold text-primary sm:text-xl">
              Kattintson ide kedvezményes árainkért
            </span>
            <span className="mt-0.5 block text-sm text-muted-foreground">
              Önkéntes tűzoltó egyesületeknek járó áraink
            </span>
          </span>
        </span>
        <ChevronDown
          aria-hidden
          className={cn(
            'size-5 shrink-0 text-accent transition-transform duration-300',
            open && 'rotate-180',
          )}
        />
      </button>

      <div
        id={panelId}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border px-5 py-6 sm:px-8 sm:py-7">
            <table className="hidden w-full text-left text-sm md:table">
              <caption className="sr-only">
                Kedvezményes árlista önkéntes tűzoltó egyesületeknek
              </caption>
              <thead>
                <tr className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  <th scope="col" className="pb-3 pr-4 font-semibold">
                    Szolgáltatás
                  </th>
                  <th scope="col" className="px-4 pb-3 text-right font-semibold">
                    Listaár
                  </th>
                  <th scope="col" className="pb-3 pl-4 text-right font-semibold text-accent">
                    Tűzoltóságoknak
                  </th>
                </tr>
              </thead>
              <tbody>
                {priceList.map((item) => (
                  <tr key={item.id} className="border-t border-border align-top">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <span className="block font-semibold text-primary">{item.name}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">{item.detail}</span>
                    </th>
                    <td className="whitespace-nowrap px-4 py-4 text-right text-muted-foreground">
                      <span className="line-through">{formatHuf(item.listPrice)}</span>
                    </td>
                    <td className="whitespace-nowrap py-4 pl-4 text-right">
                      <span className="font-display text-lg font-bold text-accent">
                        {formatHuf(item.brigadePrice)}
                      </span>
                      <span className="block text-xs text-muted-foreground">/ {item.unit}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <ul className="flex flex-col divide-y divide-border md:hidden">
              {priceList.map((item) => (
                <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-semibold text-primary">{item.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <div>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Listaár
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        {formatHuf(item.listPrice)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent">
                        Tűzoltóságoknak
                      </span>
                      <span className="font-display text-xl font-bold leading-tight text-accent">
                        {formatHuf(item.brigadePrice)}
                      </span>
                      <span className="block text-xs text-muted-foreground">/ {item.unit}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-4 rounded-xl bg-mist px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2.5 text-sm text-foreground/85">
                <CircleCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                A kedvezmény az önkéntes tűzoltó egyesületek és önkéntes tűzoltóságok részére
                érvényes.
              </p>
              <ActionLink href={brigadeEmailUrl} className="h-10 shrink-0 px-4 text-xs">
                Árajánlatot kérek
              </ActionLink>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Az árak tájékoztató jellegűek, ÁFA-val értendők. A végleges árat az eszközök típusa,
              darabszáma és állapota alapján, felmérés után adjuk meg.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
