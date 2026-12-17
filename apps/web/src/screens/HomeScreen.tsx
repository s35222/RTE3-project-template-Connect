import { useState } from 'react'
import { FlyerCard } from '../components/FlyerCard'
import { Chip } from '../components/ui/Chip'
import { TextField } from '../components/ui/TextField'
import { getFlyers } from '../data/api'
import type { FlyerType, ScreenProps } from '../types'

type TypeFilter = 'all' | FlyerType

export function HomeScreen({ onNavigate }: ScreenProps) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<TypeFilter>('all')
  const [category, setCategory] = useState<string | null>(null)

  const all = getFlyers()
  const categories = [...new Set(all.map((f) => f.category))]

  const text = query.trim().toLowerCase()
  const flyers = all.filter(
    (f) =>
      (type === 'all' || f.type === type) &&
      (category === null || f.category === category) &&
      (text === '' ||
        f.title.toLowerCase().includes(text) ||
        f.summary.toLowerCase().includes(text) ||
        f.tags.some((t) => t.toLowerCase().includes(text))),
  )

  return (
    <main className='relative min-h-screen'>
      <img
        src='/images/tlum-pasy.jpg'
        alt=''
        className='fixed inset-0 -z-20 h-full w-full object-cover grayscale'
      />
      <div className='fixed inset-0 -z-10 bg-bg-inverse opacity-60' />

      <div className='mx-auto flex max-w-app flex-col gap-8 px-10 py-12'>
        <h1 className='flex flex-col items-start font-heading text-h1 text-text-inverse'>
          <span className='bg-bg-inverse px-3'>Kogo dziś</span>
          <span className='bg-bg-accent px-3'>szukasz?</span>
        </h1>

        <div className='flex max-w-2xl flex-col gap-4 border-2 border-border-default bg-bg-surface p-4 shadow-twardy-m'>
          <TextField
            label='Kogo szukasz?'
            placeholder='grafik, notatki, game dev…'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div className='flex flex-wrap gap-2'>
            <Chip
              variant={type === 'all' ? 'filterSelected' : 'filter'}
              onClick={() => setType('all')}
            >
              Wszystkie
            </Chip>
            <Chip
              variant={type === 'seeking' ? 'filterSelected' : 'filter'}
              onClick={() => setType('seeking')}
            >
              Szukam
            </Chip>
            <Chip
              variant={type === 'offering' ? 'filterSelected' : 'filter'}
              onClick={() => setType('offering')}
            >
              Oferuję
            </Chip>
          </div>

          <div className='flex flex-wrap gap-2'>
            {categories.map((c) => (
              <Chip
                key={c}
                variant={category === c ? 'filterSelected' : 'filter'}
                onClick={() => setCategory(category === c ? null : c)}
              >
                {c}
              </Chip>
            ))}
          </div>
        </div>

        <div className='mt-12 flex items-end justify-between'>
          <div className='flex flex-col gap-2'>
            <p className='text-etykieta uppercase text-text-accent'>Tablica ogłoszeń</p>
            <h2 className='font-heading text-h1 text-text-inverse'>Coś ci wpadło w oko?</h2>
          </div>
          <p className='text-tekst-maly text-text-inverse'>
            Pokazano {flyers.length} z {all.length} ogłoszeń
          </p>
        </div>

        {flyers.length === 0 && (
          <div className='flex max-w-md flex-col gap-2 border-2 border-border-default bg-bg-surface p-6'>
            <h2 className='font-heading text-h2 text-text-primary'>Nic tu nie pasuje.</h2>
            <p className='text-tekst-bazowy text-text-secondary'>
              Zmień wpisane słowo albo odznacz filtry.
            </p>
          </div>
        )}

        <div className='grid grid-cols-4 items-start gap-8'>
          {flyers.map((f) => (
            <FlyerCard key={f.id} flyer={f} onSelect={(id) => onNavigate('details', id)} />
          ))}
        </div>
      </div>
    </main>
  )
}
