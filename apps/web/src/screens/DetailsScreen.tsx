import { FlyerDetails } from '../components/FlyerDetails'
import { Button } from '../components/ui/Button'
import { getFlyer } from '../data/api'
import type { ScreenProps } from '../types'

export function DetailsScreen({ selectedId, onNavigate }: ScreenProps) {
  const flyer = selectedId ? getFlyer(selectedId) : undefined

  return (
    <main className='relative min-h-screen'>
      <img
        src='/images/tlum-zoom.jpg'
        alt=''
        className='fixed inset-0 -z-20 h-full w-full object-cover grayscale'
      />
      <div className='fixed inset-0 -z-10 bg-bg-inverse opacity-60' />

      <div className='mx-auto flex max-w-app flex-col items-start gap-10 px-10 py-8'>
        <Button variant='secondary' onClick={() => onNavigate('home')}>
          ← Wróć do tablicy
        </Button>

        {flyer ? (
          <div className='flex w-full justify-center'>
            <FlyerDetails
              flyer={flyer}
              onApply={(id) => onNavigate('apply', id)}
              onMessage={(id) => console.log('wiadomości są poza główną ścieżką', id)}
            />
          </div>
        ) : (
          <div className='flex max-w-md flex-col gap-2 border-2 border-border-default bg-bg-surface p-6'>
            <h2 className='font-heading text-h2'>Nie ma takiego ogłoszenia.</h2>
            <p className='text-text-secondary'>Mogło zostać usunięte. Wróć do tablicy.</p>
          </div>
        )}
      </div>
    </main>
  )
}
