import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/kode-mono'
import '@fontsource/space-mono/400.css'
import '@fontsource/space-mono/700.css'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')
if (!root) throw new Error('Brak elementu #root w index.html')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
