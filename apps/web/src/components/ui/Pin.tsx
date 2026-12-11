import type { ComponentProps } from 'react'

type Variant = 'seeking' | 'offering' | 'neutral'

type PinProps = ComponentProps<'span'> & {
  variant?: Variant
}

const outer: Record<Variant, string> = {
  seeking: 'border-border-accent',
  offering: 'border-border-subtle',
  neutral: 'border-border-inverse',
}

const inner: Record<Variant, string> = {
  seeking: 'border-border-inverse bg-bg-accent',
  offering: 'border-border-default bg-bg-highlight',
  neutral: 'border-border-inverse bg-bg-inverse',
}

export function Pin({ variant = 'seeking', className = '', ...props }: PinProps) {
  return (
    <span
      aria-hidden='true'
      className={`inline-flex size-7 items-center justify-center border-2 ${outer[variant]} ${className}`}
      {...props}
    >
      <span className={`size-3 border-2 ${inner[variant]}`} />
    </span>
  )
}
