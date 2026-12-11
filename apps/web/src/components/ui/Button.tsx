import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary' | 'dark'
type Size = 'lg' | 'sm'

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
  size?: Size
}

const variants: Record<Variant, string> = {
  primary:
    'bg-action-primary text-text-inverse enabled:hover:bg-action-primary-hover disabled:bg-action-disabled',
  secondary:
    'border-2 border-border-default bg-action-secondary text-text-primary enabled:hover:bg-action-secondary-hover disabled:border-border-subtle disabled:bg-action-disabled',
  dark: 'border border-border-inverse bg-action-dark text-text-inverse enabled:hover:bg-action-dark-hover disabled:border-border-secondary',
}

const sizes: Record<Size, string> = {
  lg: 'px-6 py-3 text-przycisk-duzy',
  sm: 'px-3 py-1.5 text-przycisk-maly',
}

const shadows: Record<Variant, Record<Size, string>> = {
  primary: {
    lg: 'shadow-twardy-l enabled:hover:shadow-twardy-m',
    sm: 'shadow-twardy-m enabled:hover:shadow-twardy-s',
  },
  secondary: {
    lg: 'shadow-twardy-l enabled:hover:shadow-twardy-m',
    sm: 'shadow-twardy-m enabled:hover:shadow-twardy-s',
  },
  dark: {
    lg: 'shadow-akcent-l enabled:hover:shadow-akcent-m',
    sm: 'shadow-akcent-m enabled:hover:shadow-akcent-s',
  },
}

export function Button({
  variant = 'primary',
  size = 'lg',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent disabled:cursor-not-allowed disabled:text-text-disabled disabled:shadow-none ${variants[variant]} ${sizes[size]} ${shadows[variant][size]} ${className}`}
      {...props}
    />
  )
}
