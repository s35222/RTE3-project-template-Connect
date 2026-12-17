type Variant = 'seeking' | 'offering' | 'neutral'

type PinProps = {
  variant?: Variant
}

const variants: Record<Variant, string> = {
  seeking: 'bg-bg-accent',
  offering: 'bg-bg-inverse',
  neutral: 'bg-bg-surface',
}

const heads: Record<Variant, string> = {
  seeking: 'bg-bg-surface',
  offering: 'bg-bg-surface',
  neutral: 'bg-bg-inverse',
}

export function Pin({ variant = 'seeking' }: PinProps) {
  return (
    <span
      aria-hidden='true'
      className={`inline-flex size-7 items-center justify-center border-2 border-border-default shadow-twardy-s ${variants[variant]}`}
    >
      <span className={`size-2 ${heads[variant]}`} />
    </span>
  )
}
