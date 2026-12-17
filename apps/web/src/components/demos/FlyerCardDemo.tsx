import { getFlyers } from '../../data/api'
import { FlyerCard } from '../FlyerCard'

export function FlyerCardDemo() {
  const flyers = getFlyers()

  if (flyers.length === 0) {
    return <p>Brak ogłoszeń</p>
  }

  return (
    <div className='grid grid-cols-3 items-start gap-8 pt-4'>
      {flyers.map((f) => (
        <FlyerCard key={f.id} flyer={f} onSelect={(id) => console.log('wybrano', id)} />
      ))}
    </div>
  )
}
