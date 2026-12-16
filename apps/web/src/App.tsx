import { useState } from 'react'
import { ComponentsGallery } from './components/ComponentsGallery'
import { TokensGallery } from './components/TokensGallery'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className='flex min-h-screen flex-col items-center gap-6 bg-bg-canvas p-8 text-text-primary'>
      <div className='text-center'>
        <h1 className='font-heading text-h1'>Get started</h1>
        <p className='mt-2 text-text-secondary'>
          Edit <code className='border border-border-subtle bg-bg-surface px-1'>src/App.tsx</code>{' '}
          and save to test Hot Reload
        </p>
      </div>
      <button
        type='button'
        className='border border-border-default bg-action-primary-default px-4 py-2 text-przycisk uppercase text-text-inverse shadow-twardy-s hover:bg-bg-inverse hover:shadow-akcent-m'
        onClick={() => setCount((c) => c + 1)}
      >
        Count is {count}
      </button>

      <TokensGallery />
      <ComponentsGallery />
    </main>
  )
}

export default App
