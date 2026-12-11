import { Chip } from '../ui/Chip'

export function ChipDemo() {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-wrap items-center gap-4'>
        <Chip>Jasny</Chip>
        <Chip variant='active'>Aktywny</Chip>
        <Chip variant='dark'>Ciemny</Chip>
      </div>
      <div className='flex flex-wrap items-center gap-4'>
        <Chip disabled>Wyłączony</Chip>
        <Chip variant='active' disabled>
          Wyłączony
        </Chip>
        <Chip variant='dark' disabled>
          Wyłączony
        </Chip>
      </div>
    </div>
  )
}
