import type { Flyer, User } from '../types'
import { Button } from './ui/Button'
import { Chip } from './ui/Chip'
import { Pin } from './ui/Pin'

type ApplyCardProps = {
  flyer: Flyer
  user: User
  sent?: boolean
  onCancel: () => void
  onSubmit: () => void
  onBack: () => void
  onMessage: () => void
}

export function ApplyCard({
  flyer,
  user,
  sent = false,
  onCancel,
  onSubmit,
  onBack,
  onMessage,
}: ApplyCardProps) {
  const firstName = flyer.author.split(' ')[0]

  // Wersja po wysłaniu: „Gotowe.”
  if (sent) {
    return (
      <article className='relative flex w-full max-w-md flex-col border-2 border-border-default bg-bg-surface shadow-twardy-m'>
        <div className='absolute -top-3.5 left-1/2 -translate-x-1/2'>
          <Pin variant='neutral' />
        </div>
        <p className='bg-bg-inverse px-6 py-4 text-etykieta uppercase text-text-inverse'>
          Zgłoszenie wysłane
        </p>
        <div className='flex flex-col gap-4 p-6'>
          <h2 className='font-heading text-h1'>
            Gotowe<span className='text-text-accent'>.</span>
          </h2>
          <p className='text-text-secondary'>
            {flyer.author} dostaje Twoje zgłoszenie razem z profilem i portfolio.
          </p>
          <p className='flex items-center gap-2 text-etykieta uppercase'>
            Status <span className='bg-bg-highlight px-2 py-1'>Wysłane</span>
          </p>
          <p className='text-tekst-maly text-text-secondary'>
            Gdy autor wybierze osobę do projektu, zobaczysz to w Moich zgłoszeniach.
          </p>
          <Button onClick={onBack} className='w-full'>
            Wróć na tablicę →
          </Button>
          <Button variant='secondary' onClick={onMessage} className='w-full'>
            Napisz do autora
          </Button>
        </div>
      </article>
    )
  }

  // Wersja przed wysłaniem: „Zgłoś się”
  return (
    <article className='relative flex w-full max-w-xl flex-col border-2 border-border-default bg-bg-surface shadow-akcent-m'>
      <div className='absolute -top-3.5 left-1/2 -translate-x-1/2'>
        <Pin variant='neutral' />
      </div>

      <div className='flex items-center justify-between gap-4 bg-bg-accent px-6 py-5'>
        <h2 className='font-heading text-h1 text-text-inverse'>Zgłoś się</h2>
        <Button variant='secondary' onClick={onCancel}>
          × Zamknij
        </Button>
      </div>

      <div className='flex flex-col gap-4 p-6'>
        <div className='flex flex-col gap-1'>
          <p className='text-etykieta uppercase text-text-accent'>Do ogłoszenia</p>
          <p className='line-clamp-2 font-heading text-h2'>{flyer.title}</p>
          <p className='truncate text-tekst-maly text-text-secondary'>
            {flyer.author} · {flyer.authorInfo}
          </p>
        </div>

        <div className='flex flex-col gap-3 border-t border-border-subtle pt-4'>
          <p className='text-etykieta uppercase text-text-accent'>Wyślemy autorowi</p>

          <div className='flex items-center gap-3 border border-border-muted bg-bg-subtle p-3'>
            <Chip variant='avatar'>{user.initials}</Chip>
            <div className='min-w-0'>
              <p className='truncate text-tekst-pogrubiony'>{user.name}</p>
              <p className='truncate text-tekst-maly text-text-secondary'>
                Twój profil · {user.info}
              </p>
            </div>
          </div>

          <div className='flex flex-col gap-1 border border-border-muted bg-bg-subtle p-3'>
            <p className='text-etykieta uppercase text-text-secondary'>Portfolio</p>
            <p className='truncate text-tekst-pogrubiony'>{user.portfolio}</p>
          </div>

          <p className='text-tekst-maly text-text-secondary'>
            {firstName} od razu zobaczy Twoje zgłoszenie. Status sprawdzisz w Moich zgłoszeniach, a
            rozmowę zaczniesz w Wiadomościach.
          </p>
        </div>
      </div>

      <div className='flex flex-wrap justify-between gap-4 border-t border-border-subtle px-6 py-4'>
        <Button variant='secondary' onClick={onCancel}>
          Anuluj
        </Button>
        <Button onClick={onSubmit}>Wyślij zgłoszenie →</Button>
      </div>
    </article>
  )
}
