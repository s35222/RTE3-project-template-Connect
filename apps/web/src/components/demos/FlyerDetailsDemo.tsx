import { getFlyers } from '../../data/api'
import { FlyerDetails } from '../FlyerDetails'

export function FlyerDetailsDemo() {
  const flyers = getFlyers()

  if (flyers.length === 0) {
    return <p>Brak ogłoszeń</p>
  }

  // Pokazujemy jedno zwykłe ogłoszenie i jedno „trudne” (ostatnie w danych)
  const examples = [flyers[2], flyers[flyers.length - 1]]

  return (
    <div className='flex flex-col gap-12 pt-4'>
      {examples.map((flyer) => (
        <FlyerDetails
          key={flyer.id}
          flyer={flyer}
          onApply={(id) => console.log('zgłoś się', id)}
          onMessage={(id) => console.log('napisz', id)}
        />
      ))}
    </div>
  )
}
