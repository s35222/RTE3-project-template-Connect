import { getCurrentUser, getFlyers } from '../../data/api'
import { ApplyCard } from '../ApplyCard'

export function ApplyCardDemo() {
  const flyers = getFlyers()
  const user = getCurrentUser()

  if (flyers.length === 0) {
    return <p>Brak ogłoszeń</p>
  }

  // Zwykłe ogłoszenie i „trudne” (bardzo długi tytuł)
  const flyer = flyers[2]
  const longFlyer = flyers[flyers.length - 1]

  const actions = {
    onCancel: () => console.log('anuluj'),
    onSubmit: () => console.log('wyślij'),
    onBack: () => console.log('wróć na tablicę'),
    onMessage: () => console.log('napisz'),
  }

  return (
    <div className='flex flex-wrap items-start gap-12 pt-4'>
      <ApplyCard flyer={flyer} user={user} {...actions} />
      <ApplyCard flyer={longFlyer} user={user} {...actions} />
      <ApplyCard flyer={flyer} user={user} sent {...actions} />
    </div>
  )
}
