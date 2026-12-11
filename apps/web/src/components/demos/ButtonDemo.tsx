import { Button } from '../ui/Button'

export function ButtonDemo() {
  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-wrap items-center gap-6'>
        <Button>Główny</Button>
        <Button size='sm'>Główny mały</Button>
        <Button disabled>Wyłączony</Button>
        <Button size='sm' disabled>
          Wyłączony
        </Button>
      </div>
      <div className='flex flex-wrap items-center gap-6'>
        <Button variant='secondary'>Drugi</Button>
        <Button variant='secondary' size='sm'>
          Drugi mały
        </Button>
        <Button variant='secondary' disabled>
          Wyłączony
        </Button>
        <Button variant='secondary' size='sm' disabled>
          Wyłączony
        </Button>
      </div>
      <div className='flex flex-wrap items-center gap-6'>
        <Button variant='dark'>Ciemny</Button>
        <Button variant='dark' size='sm'>
          Ciemny mały
        </Button>
        <Button variant='dark' disabled>
          Wyłączony
        </Button>
        <Button variant='dark' size='sm' disabled>
          Wyłączony
        </Button>
      </div>
    </div>
  )
}
