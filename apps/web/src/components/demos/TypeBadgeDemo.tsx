import { TypeBadge } from '../ui/TypeBadge'

export function TypeBadgeDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <TypeBadge />
      <TypeBadge variant='offering' />
    </div>
  )
}
