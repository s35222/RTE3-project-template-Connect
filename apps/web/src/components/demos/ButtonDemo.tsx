import { Button } from '../ui/Button'

export function ButtonDemo() {
  return (
    <div className='flex flex-wrap items-center gap-6'>
      <Button>Zgłoś się</Button>
      <Button variant='secondary'>Zgłoś się</Button>
      <Button disabled>Zgłoś się</Button>
    </div>
  )
}
