import { ApplyCardDemo } from './demos/ApplyCardDemo'
import { ButtonDemo } from './demos/ButtonDemo'
import { ChipDemo } from './demos/ChipDemo'
import { FlyerCardDemo } from './demos/FlyerCardDemo'
import { FlyerDetailsDemo } from './demos/FlyerDetailsDemo'
import { MenuItemDemo } from './demos/MenuItemDemo'
import { NavigationDemo } from './demos/NavigationDemo'
import { PinDemo } from './demos/PinDemo'
import { SearchBarDemo } from './demos/SearchBarDemo'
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

      <h2>Navigation</h2>
      <NavigationDemo />

      <h2>SearchBar</h2>
      <SearchBarDemo />

      <h2>FlyerCard</h2>
      <FlyerCardDemo />

      <h2>FlyerDetails</h2>
      <FlyerDetailsDemo />

      <h2>ApplyCard</h2>
      <ApplyCardDemo />
    </section>
  )
}
