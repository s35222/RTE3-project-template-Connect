import type { Flyer } from '../types'
import { Button } from './ui/Button'
import { Chip } from './ui/Chip'
import { Pin } from './ui/Pin'
import { Stamp } from './ui/Stamp'

type FlyerDetailsProps = {
  flyer: Flyer
  onApply: (id: string) => void
  onMessage: (id: string) => void
}

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function FlyerDetails({ flyer, onApply, onMessage }: FlyerDetailsProps) {
  const isSeeking = flyer.type === 'seeking'
  const facts = [
    { label: 'Termin', value: flyer.deadline },
    { label: 'Forma', value: flyer.mode },
    { label: 'W zamian', value: flyer.reward },
  ]

  return (
    <article className='relative flex w-full max-w-4xl flex-col border-2 border-border-default bg-bg-surface shadow-twardy-m'>
      <div className='absolute -top-3.5 left-1/2 -translate-x-1/2'>
        <Pin variant={flyer.type} />
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-8 py-4 text-text-inverse ${isSeeking ? 'bg-bg-accent' : 'bg-bg-inverse'}`}
      >
        <p className='font-heading text-h2 uppercase'>{isSeeking ? 'Szukam' : 'Oferuję'}</p>
        <p className='text-etykieta uppercase'>
          #{String(flyer.number).padStart(3, '0')} · dodano {flyer.addedAt}
        </p>
      </div>

      <div className='flex flex-col gap-7 px-10 pt-9 pb-8'>
        <div className='flex flex-col gap-3'>
          <h1 className='break-words'>{flyer.title}</h1>
          {flyer.tags.length > 0 && (
            <p className='text-tekst-maly text-text-secondary'>{flyer.tags.join(' · ')}</p>
          )}
        </div>

        <div className='grid gap-6 md:grid-cols-2'>
          <div className='flex items-center gap-4 border-2 border-border-default bg-bg-subtle p-5'>
            <Chip variant='avatar'>{initials(flyer.author)}</Chip>
            <div className='min-w-0'>
              <p className='truncate font-heading text-h2'>{flyer.author}</p>
              <p className='truncate text-text-secondary'>{flyer.authorInfo}</p>
            </div>
          </div>
          <div className='flex items-center justify-center border-2 border-border-default bg-bg-highlight p-5'>
            <Stamp text={flyer.recipients} className='rotate-3' />
          </div>
        </div>

        <div className='flex flex-col gap-4 border-t border-dashed border-border-default pt-7'>
          {flyer.description !== '' && <p>{flyer.description}</p>}

          {flyer.points.length > 0 && (
            <ul className='flex flex-col gap-3'>
              {flyer.points.map((point) => (
                <li key={point} className='flex items-center gap-3'>
                  <span aria-hidden='true' className='size-2 shrink-0 bg-bg-accent' />
                  {point}
                </li>
              ))}
            </ul>
          )}

          <dl className='flex flex-wrap gap-3'>
            {facts.map((fact) => (
              <div
                key={fact.label}
                className='flex flex-col gap-0.5 border border-border-default bg-bg-subtle px-3.5 py-2.5'
              >
                <dt className='text-etykieta uppercase text-text-secondary'>{fact.label}</dt>
                <dd className='text-tekst-pogrubiony'>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className='flex flex-wrap justify-end gap-4 border-t border-dashed border-border-default px-10 py-5'>
        <Button variant='secondary' onClick={() => onMessage(flyer.id)}>
          Napisz do autora
        </Button>
        <Button onClick={() => onApply(flyer.id)}>Zgłoś się →</Button>
      </div>
    </article>
  )
}
