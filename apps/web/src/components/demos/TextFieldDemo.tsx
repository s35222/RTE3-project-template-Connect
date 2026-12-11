import { TextField } from '../ui/TextField'

export function TextFieldDemo() {
  return (
    <div className='flex max-w-120 flex-col gap-6'>
      <TextField label='Szukaj' placeholder='grafik, notatki, game dev…' />
      <TextField label='Z wpisanym tekstem' defaultValue='grafik' />
      <TextField
        label='Z błędem'
        placeholder='grafik, notatki, game dev…'
        error='To pole nie może być puste.'
      />
      <TextField label='Wyłączone' placeholder='grafik, notatki, game dev…' disabled />
    </div>
  )
}
