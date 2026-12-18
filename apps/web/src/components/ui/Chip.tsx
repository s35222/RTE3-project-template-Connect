import type { ReactNode } from 'react'

type Variant = 'filter' | 'filterSelected' | 'seeking' | 'offering' | 'avatar'

type ChipProps = {
  children: ReactNode
  variant?: Variant
  onClick?: () => void
}

const variants: Record<Variant, string> = {
  filter:
    'px-3 bg-bg-surface text-text-primary cursor-pointer hover:border-border-accent hover:text-text-accent focus-visible:border-border-accent focus-visible:text-text-accent focus-visible:outline-none',
  filterSelected:
    'px-3 bg-bg-inverse text-text-inverse cursor-pointer hover:bg-bg-accent focus-visible:bg-bg-accent focus-visible:outline-none',
  seeking: 'px-3 bg-bg-accent text-text-inverse',
  offering: 'px-3 bg-bg-inverse text-text-inverse',
  avatar: 'w-8 bg-bg-accent text-text-inverse',
}

export function Chip({ children, variant = 'filter', onClick }: ChipProps) {
  const classes = `inline-flex h-8 items-center justify-center whitespace-nowrap border-2 border-border-default text-etykieta uppercase ${variants[variant]}`

  // Filtry da się kliknąć, więc są przyciskami. Reszta to zwykłe etykiety.
  if (variant === 'filter' || variant === 'filterSelected') {
    const selected = variant === 'filterSelected'
    return (
      <button type='button' aria-pressed={selected} onClick={onClick} className={classes}>
        {selected && '✓ '}
        {children}
      </button>
    )
  }

  return <span className={classes}>{children}</span>
}
