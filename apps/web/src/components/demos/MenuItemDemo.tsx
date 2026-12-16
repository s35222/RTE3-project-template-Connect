import { MenuItem } from '../ui/MenuItem'

export function MenuItemDemo() {
  return (
    <div className='flex w-80 flex-col'>
      <MenuItem>Wiadomości</MenuItem>
      <MenuItem badge='count' badgeText='3'>
        Wiadomości
      </MenuItem>
      <MenuItem badge='status' badgeText='Nowe'>
        Moje zgłoszenia
      </MenuItem>
    </div>
  )
}
