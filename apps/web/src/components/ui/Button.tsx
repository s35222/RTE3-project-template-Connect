import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary'

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
}

const variants: Record<Variant, string> = {
  primary:
    'bg-action-primary-default text-text-inverse enabled:hover:bg-bg-inverse focus-visible:bg-bg-inverse',
  secondary: 'bg-action-secondary-default text-text-primary',
}

export function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex h-11 items-center justify-center whitespace-nowrap border-2 border-border-default px-6 text-przycisk uppercase shadow-twardy-m enabled:cursor-pointer enabled:hover:shadow-akcent-m focus-visible:shadow-akcent-m focus-visible:outline-none disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-action-disabled disabled:text-text-secondary disabled:shadow-none ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
