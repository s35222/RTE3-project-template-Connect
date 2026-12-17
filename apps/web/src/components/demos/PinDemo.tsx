import { Pin } from '../ui/Pin'

export function PinDemo() {
  return (
    <div className='flex flex-wrap items-center gap-6'>
      <Pin />
      <Pin variant='offering' />
      <Pin variant='neutral' />
    </div>
  )
}
