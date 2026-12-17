import { getCurrentUser } from '../../data/api'
import { Navigation } from '../Navigation'

export function NavigationDemo() {
  const user = getCurrentUser()

  return (
    <div className='flex flex-col gap-6'>
      <Navigation
        user={user}
        onLogoClick={() => console.log('logo')}
        onNewFlyerClick={() => console.log('nowe ogłoszenie')}
      />
      <Navigation
        user={{ ...user, initials: '' }}
        onLogoClick={() => console.log('logo')}
        onNewFlyerClick={() => console.log('nowe ogłoszenie')}
      />
    </div>
  )
}
