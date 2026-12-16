import { ButtonDemo } from './demos/ButtonDemo'
import { ChipDemo } from './demos/ChipDemo'
import { MenuItemDemo } from './demos/MenuItemDemo'
import { PinDemo } from './demos/PinDemo'
import { StampDemo } from './demos/StampDemo'
import { TearOffDemo } from './demos/TearOffDemo'
import { TextFieldDemo } from './demos/TextFieldDemo'

export function ComponentsGallery() {
  return (
    <section className='flex flex-col gap-8 p-8'>
      <h2>Button</h2>
      <ButtonDemo />

      <h2>Chip</h2>
      <ChipDemo />

      <h2>Pin</h2>
      <PinDemo />

      <h2>Stamp</h2>
      <StampDemo />

      <h2>TextField</h2>
      <TextFieldDemo />

      <h2>TearOff</h2>
      <TearOffDemo />

      <h2>MenuItem</h2>
      <MenuItemDemo />
    </section>
  )
}
