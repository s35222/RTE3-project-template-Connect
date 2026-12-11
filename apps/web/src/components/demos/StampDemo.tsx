import { Stamp } from '../ui/Stamp'

export function StampDemo() {
  return (
    <div className='flex flex-wrap items-center gap-10 p-4'>
      <Stamp>Grafika · rok 2–3</Stamp>
      <Stamp variant='applied'>18.11.2026 · 15:30</Stamp>
      <Stamp className='-rotate-3'>Informatyka · rok 1</Stamp>
    </div>
  )
}
