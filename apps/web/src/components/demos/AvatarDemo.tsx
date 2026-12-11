import { Avatar } from '../ui/Avatar'

export function AvatarDemo() {
  return (
    <div className='flex flex-wrap items-center gap-8'>
      <Avatar initials='KS' />
      <Avatar initials='JB' />
    </div>
  )
}
