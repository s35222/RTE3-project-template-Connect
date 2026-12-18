import type { FormEvent } from 'react'
import type { Flyer, FlyerType } from '../types'
import { Button } from './ui/Button'
import { Chip } from './ui/Chip'
import { TextField } from './ui/TextField'

export type TypeFilter = 'all' | FlyerType

export type SearchFilters = {
  query: string
  type: TypeFilter
  category: string | null
}

export const emptyFilters: SearchFilters = { query: '', type: 'all', category: null }

// Sprawdza, czy ogłoszenie pasuje do wybranych filtrów (przyda się na ekranie głównym)
export function matchesFilters(flyer: Flyer, filters: SearchFilters) {
  const text = `${flyer.title} ${flyer.summary} ${flyer.tags.join(' ')}`.toLowerCase()
  const matchesQuery = text.includes(filters.query.trim().toLowerCase())
  const matchesType = filters.type === 'all' || flyer.type === filters.type
  const matchesCategory = filters.category === null || flyer.category === filters.category
  return matchesQuery && matchesType && matchesCategory
}

const typeOptions: TypeFilter[] = ['all', 'seeking', 'offering']

const typeLabels: Record<TypeFilter, string> = {
  all: 'Wszystkie',
  seeking: 'Szukam',
  offering: 'Oferuję',
}

type SearchBarProps = {
  filters: SearchFilters
  categories: string[]
  onChange: (filters: SearchFilters) => void
}

export function SearchBar({ filters, categories, onChange }: SearchBarProps) {
  const hasFilters = filters.query !== '' || filters.type !== 'all' || filters.category !== null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Lista filtruje się od razu przy pisaniu, więc formularz nie musi nic wysyłać
    event.preventDefault()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='flex w-full max-w-3xl flex-col gap-4 border-2 border-border-default bg-bg-surface p-6 shadow-twardy-m'
    >
      <div className='flex flex-wrap items-end gap-4'>
        <TextField
          label='Kogo szukasz?'
          type='search'
          placeholder='grafik, notatki, game dev…'
          value={filters.query}
          onChange={(event) => onChange({ ...filters, query: event.target.value })}
        />
        <Button type='submit'>Szukaj</Button>
      </div>

      <div className='flex flex-wrap items-center gap-2'>
        {typeOptions.map((type) => (
          <Chip
            key={type}
            variant={filters.type === type ? 'filterSelected' : 'filter'}
            onClick={() => onChange({ ...filters, type })}
          >
            {typeLabels[type]}
          </Chip>
        ))}

        {categories.length > 0 && (
          <span aria-hidden='true' className='mx-2 h-6 w-px bg-bg-divider' />
        )}

        {categories.map((category) => (
          <Chip
            key={category}
            variant={filters.category === category ? 'filterSelected' : 'filter'}
            onClick={() =>
              onChange({ ...filters, category: filters.category === category ? null : category })
            }
          >
            {category}
          </Chip>
        ))}
      </div>

      {hasFilters && (
        <div>
          <Button variant='secondary' onClick={() => onChange(emptyFilters)}>
            Wyczyść filtry
          </Button>
        </div>
      )}
    </form>
  )
}
