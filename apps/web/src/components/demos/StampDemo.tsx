import { Stamp } from '../ui/Stamp'

export function StampDemo() {
  return (
    <div className='flex flex-wrap items-center gap-6'>
      <Stamp text='Grafika · rok 2–3' />
      <Stamp variant='applied' text='12.12.2026 · 10:30' />
      <Stamp text='Grafika · rok 2–3' className='-rotate-3' />
    </div>
  )
}
