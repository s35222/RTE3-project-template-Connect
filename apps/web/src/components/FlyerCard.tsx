import type { Flyer } from '../types'
import { Chip } from './ui/Chip'
import { Pin } from './ui/Pin'
import { Stamp } from './ui/Stamp'
import { TearOff } from './ui/TearOff'

type FlyerCardProps = {
  flyer: Flyer
  onSelect: (id: string) => void
}

const TABS = ['tab-1', 'tab-2', 'tab-3', 'tab-4', 'tab-5', 'tab-6']

function applicationsLabel(count: number) {
  if (count === 0) return 'Bądź pierwszy'
  if (count === 1) return '1 zgłoszenie'
  if (count < 5) return `${count} zgłoszenia`
  return `${count} zgłoszeń`
}

export function FlyerCard({ flyer, onSelect }: FlyerCardProps) {
  const isSeeking = flyer.type === 'seeking'
  const torn = Math.min(flyer.applications, TABS.length)

  return (
    <article className='relative flex w-full max-w-xs flex-col border-2 border-border-default bg-bg-surface shadow-twardy-m'>
      <div className='absolute -top-3.5 left-1/2 -translate-x-1/2'>
        <Pin variant={flyer.type} />
      </div>

      <div
        className={`flex items-center justify-between px-4 py-2 ${isSeeking ? 'bg-bg-accent' : 'bg-bg-inverse'}`}
      >
        <Chip variant={flyer.type}>{isSeeking ? 'Szukam' : 'Oferuję'}</Chip>
        <span className='text-etykieta text-text-inverse'>#{flyer.number}</span>
      </div>

      <div className='flex flex-1 flex-col gap-3 p-4'>
        <h2 className='group relative font-heading text-h2 text-text-primary'>
          <span className='line-clamp-2 group-hover:text-text-accent'>{flyer.title}</span>
          <button
            type='button'
            onClick={() => onSelect(flyer.id)}
            aria-label={`Zobacz ogłoszenie: ${flyer.title}`}
            className='absolute inset-0 cursor-pointer'
          />
        </h2>
        <p className='line-clamp-3 text-text-secondary'>{flyer.summary}</p>
        <p className='truncate text-tekst-maly text-text-muted'>
          {flyer.author} · {flyer.addedAt}
        </p>
        <Stamp text={flyer.recipients} className='-rotate-2 self-start' />
        <p className='text-etykieta uppercase text-text-accent'>
          {applicationsLabel(flyer.applications)}
        </p>
      </div>

      <div className='flex justify-between gap-1 bg-bg-inverse px-2 pb-2 pt-2'>
        {TABS.map((tab, i) => (
          <TearOff
            key={tab}
            torn={i < torn}
            aria-label={`Zgłoś się do: ${flyer.title}`}
            onClick={() => onSelect(flyer.id)}
          />
        ))}
      </div>
    </article>
  )
}
