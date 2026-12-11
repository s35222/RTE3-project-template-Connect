import { MenuItem } from '../ui/MenuItem'

export function MenuItemDemo() {
  return (
    <div className='flex max-w-110 flex-col'>
      <MenuItem number='01'>Tablica</MenuItem>
      <MenuItem number='02' variant='count' badge='2'>
        Wiadomości
      </MenuItem>
      <MenuItem number='03' variant='status' badge='1 nowy status'>
        Moje zgłoszenia
      </MenuItem>
      <MenuItem number='04' disabled>
        Zapisane
      </MenuItem>
    </div>
  )
}
