import { useState } from 'react'
import { ApplyCard } from '../components/ApplyCard'
import { Button } from '../components/ui/Button'
import { Stamp } from '../components/ui/Stamp'
import { getCurrentUser, getFlyer } from '../data/api'
import type { ScreenProps } from '../types'

export function ApplyScreen({ selectedId, onNavigate }: ScreenProps) {
  const [sent, setSent] = useState(false)
  const [sentAt, setSentAt] = useState('')

  const flyer = selectedId ? getFlyer(selectedId) : undefined
  const user = getCurrentUser()

  function handleSubmit() {
    const now = new Date()
    setSentAt(
      `${now.toLocaleDateString('pl-PL')} · ${now.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })}`,
    )
    setSent(true)
  }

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
          <div className='flex w-full flex-wrap items-start justify-center gap-12'>
            <ApplyCard
              flyer={flyer}
              user={user}
              sent={sent}
              onCancel={() => onNavigate('details', flyer.id)}
              onSubmit={handleSubmit}
              onBack={() => onNavigate('home')}
              onMessage={() => console.log('wiadomości są poza główną ścieżką', flyer.id)}
            />
            {sent && (
              <div className='bg-bg-surface p-6 shadow-twardy-m'>
                <Stamp variant='applied' text={sentAt} className='-rotate-6' />
              </div>
            )}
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
