import { TearOff } from '../ui/TearOff'

export function TearOffDemo() {
  return (
    <div className='flex w-fit gap-6 bg-bg-inverse p-5'>
      <TearOff />
      <TearOff torn />
    </div>
  )
}
