import type { User } from '../types'
import { Button } from './ui/Button'
import { Chip } from './ui/Chip'

type NavigationProps = {
  user: User
  onLogoClick: () => void
  onNewFlyerClick: () => void
}

export function Navigation({ user, onLogoClick, onNewFlyerClick }: NavigationProps) {
  return (
    <header className='w-full border-b-2 border-border-default bg-bg-surface'>
      <div className='mx-auto flex h-16 max-w-app items-center justify-between gap-4 px-4 sm:px-8'>
        <button
          type='button'
          onClick={onLogoClick}
          className='shrink-0 font-heading text-h2 text-text-primary'
        >
          Connect<span className='text-text-accent'>.</span>
        </button>

        <div className='flex min-w-0 items-center gap-4'>
          <Button onClick={onNewFlyerClick}>+ Nowe ogłoszenie</Button>
          <span className='shrink-0'>
            <Chip variant='avatar'>{user.initials || '?'}</Chip>
          </span>
        </div>
      </div>
    </header>
  )
}
