import { Pin } from '../ui/Pin'

export function PinDemo() {
  return (
    <div className='flex flex-wrap items-center gap-8 bg-bg-inverse-subtle p-6'>
      <Pin />
      <Pin variant='offering' />
      <Pin variant='neutral' />
    </div>
  )
}
