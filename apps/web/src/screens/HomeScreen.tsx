import { useState } from 'react'
import { FlyerCard } from '../components/FlyerCard'
import { emptyFilters, matchesFilters, SearchBar } from '../components/SearchBar'
import { getFlyers } from '../data/api'
import type { ScreenProps } from '../types'

export function HomeScreen({ onNavigate }: ScreenProps) {
  const [filters, setFilters] = useState(emptyFilters)

  const all = getFlyers()
  const categories = [...new Set(all.map((f) => f.category))]
  const flyers = all.filter((f) => matchesFilters(f, filters))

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

        <SearchBar filters={filters} categories={categories} onChange={setFilters} />

        <div className='mt-12 flex flex-wrap items-end justify-between gap-4'>
          <div className='flex flex-col gap-2'>
            <p className='text-etykieta uppercase text-text-inverse'>Tablica ogłoszeń</p>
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

        <div className='grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3'>
          {flyers.map((f) => (
            <FlyerCard key={f.id} flyer={f} onSelect={(id) => onNavigate('details', id)} />
          ))}
        </div>
      </div>
    </main>
  )
}
