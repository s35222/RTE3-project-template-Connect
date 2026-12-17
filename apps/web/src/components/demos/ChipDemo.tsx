import { Chip } from '../ui/Chip'

export function ChipDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <Chip>Grafika</Chip>
      <Chip variant='filterSelected'>Grafika</Chip>
      <Chip variant='seeking'>Szukam</Chip>
      <Chip variant='offering'>Oferuję</Chip>
      <Chip variant='avatar'>KS</Chip>
    </div>
  )
}
