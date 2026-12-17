import { useState } from 'react'
import { ApplyScreen } from './screens/ApplyScreen'
import { DetailsScreen } from './screens/DetailsScreen'
import { GalleryScreen } from './screens/GalleryScreen'
import { HomeScreen } from './screens/HomeScreen'
import type { Screen } from './types'

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  function navigate(next: Screen, id?: string) {
    setScreen(next)
    if (id) {
      setSelectedId(id)
    }
    window.scrollTo(0, 0)
  }

  const screenProps = { selectedId, onNavigate: navigate }

  return (
    <>
      <p>Tu będzie Navigation</p>
      {screen === 'home' && <HomeScreen {...screenProps} />}
      {screen === 'details' && <DetailsScreen {...screenProps} />}
      {screen === 'apply' && <ApplyScreen {...screenProps} />}
      {screen === 'gallery' && <GalleryScreen />}
    </>
  )
}

export default App
