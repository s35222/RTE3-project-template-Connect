type Variant = 'recipients' | 'applied'

type StampProps = {
  variant?: Variant
  text: string
  className?: string
}

export function Stamp({ variant = 'recipients', text, className = '' }: StampProps) {
  if (variant === 'applied') {
    return (
      <div
        className={`inline-flex flex-col items-center border-2 border-border-accent px-3 py-1.5 text-text-accent ${className}`}
      >
        <p className='font-heading text-h2'>Zgłoszono</p>
        <p className='text-tekst-maly'>{text}</p>
      </div>
    )
  }

  return (
    <div
      className={`inline-flex flex-col items-start gap-0.5 border-2 border-border-accent px-2.5 py-1.5 text-text-accent ${className}`}
    >
      <p className='text-tekst-maly'>Dla kogo</p>
      <p className='text-etykieta uppercase'>{text}</p>
    </div>
  )
}
