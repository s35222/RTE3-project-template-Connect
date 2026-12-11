import type { ComponentProps } from 'react'

type Variant = 'seeking' | 'offering'

type TypeBadgeProps = ComponentProps<'span'> & {
  variant?: Variant
}

const variants: Record<Variant, string> = {
  seeking: 'bg-bg-accent',
  offering: 'bg-bg-inverse',
}

const labels: Record<Variant, string> = {
  seeking: 'Szukam',
  offering: 'Oferuję',
}

export function TypeBadge({
  variant = 'seeking',
  className = '',
  children,
  ...props
}: TypeBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 text-etykieta-s uppercase text-text-inverse ${variants[variant]} ${className}`}
      {...props}
    >
      {children ?? labels[variant]}
    </span>
  )
}
