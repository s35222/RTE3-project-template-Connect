import type { ComponentProps } from 'react'

type Variant = 'light' | 'active' | 'dark'

type ChipProps = ComponentProps<'button'> & {
  variant?: Variant
}

const variants: Record<Variant, string> = {
  light: 'border-border-default bg-bg-surface text-text-primary',
  active: 'border-border-default bg-bg-accent text-text-inverse',
  dark: 'border-border-secondary bg-bg-inverse text-text-inverse',
}

export function Chip({ variant = 'light', type = 'button', className = '', ...props }: ChipProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center border px-3 py-2 text-tekst-bazowy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
