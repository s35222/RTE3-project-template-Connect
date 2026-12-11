import { AvatarDemo } from './demos/AvatarDemo'
import { ButtonDemo } from './demos/ButtonDemo'
import { ChatBubbleDemo } from './demos/ChatBubbleDemo'
import { ChipDemo } from './demos/ChipDemo'
import { MenuItemDemo } from './demos/MenuItemDemo'
import { PinDemo } from './demos/PinDemo'
import { StampDemo } from './demos/StampDemo'
import { TextFieldDemo } from './demos/TextFieldDemo'
import { TypeBadgeDemo } from './demos/TypeBadgeDemo'

export function ComponentsGallery() {
  return (
    <section className='flex flex-col gap-8 p-8'>
      <h2>Button</h2>
      <ButtonDemo />

      <h2>Chip</h2>
      <ChipDemo />

      <h2>TypeBadge</h2>
      <TypeBadgeDemo />

      <h2>Pin</h2>
      <PinDemo />

      <h2>Stamp</h2>
      <StampDemo />

      <h2>TextField</h2>
      <TextFieldDemo />

      <h2>Avatar</h2>
      <AvatarDemo />

      <h2>MenuItem</h2>
      <MenuItemDemo />

      <h2>ChatBubble</h2>
      <ChatBubbleDemo />
    </section>
  )
}
