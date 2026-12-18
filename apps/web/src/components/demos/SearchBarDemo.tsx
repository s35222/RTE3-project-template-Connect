import { useState } from 'react'
import { getFlyers } from '../../data/api'
import { emptyFilters, matchesFilters, SearchBar } from '../SearchBar'

export function SearchBarDemo() {
  const [filters, setFilters] = useState(emptyFilters)

  const flyers = getFlyers()
  const categories = [...new Set(flyers.map((flyer) => flyer.category))]
  const results = flyers.filter((flyer) => matchesFilters(flyer, filters))

  return (
    <div className='flex flex-col gap-4'>
      <SearchBar filters={filters} categories={categories} onChange={setFilters} />
      {results.length === 0 ? (
        <p>Brak ogłoszeń</p>
      ) : (
        <ul className='flex flex-col gap-1'>
          {results.map((flyer) => (
            <li key={flyer.id} className='truncate'>
              {flyer.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
