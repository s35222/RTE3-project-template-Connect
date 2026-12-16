import { TextField } from '../ui/TextField'

export function TextFieldDemo() {
  return (
    <div className='flex flex-wrap items-start gap-6'>
      <TextField label='Kogo szukasz?' placeholder='grafik, ilustrator, game dev…' />
      <TextField
        label='Kogo szukasz?'
        placeholder='grafik, ilustrator, game dev…'
        error='To pole nie może być puste. Wpisz, kogo szukasz.'
      />
      <TextField label='Kogo szukasz?' placeholder='grafik, ilustrator, game dev…' disabled />
    </div>
  )
}
