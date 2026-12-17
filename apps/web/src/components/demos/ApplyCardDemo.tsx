import { ApplyCard } from '../ApplyCard'

export function ApplyCardDemo() {
  return (
    <div className="flex justify-center p-8">
      <ApplyCard onClose={() => alert('Kliknięto zamknij / anuluj')} />
    </div>
  )
}