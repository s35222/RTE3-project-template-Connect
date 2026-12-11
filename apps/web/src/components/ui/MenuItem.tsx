import type { ComponentProps } from 'react'

type Variant = 'none' | 'count' | 'status'

type MenuItemProps = ComponentProps<'button'> & {
  number: string
  variant?: Variant
  badge?: string
}

const badges: Record<Exclude<Variant, 'none'>, string> = {
  count: 'bg-bg-accent px-2 py-0.5 text-etykieta-m text-text-inverse',
  status: 'bg-bg-highlight px-2 py-1 text-etykieta-s text-text-primary',
}

export function MenuItem({
  number,
  variant = 'none',
  badge,
  type = 'button',
  className = '',
  children,
  ...props
}: MenuItemProps) {
  return (
    <button
      type={type}
      className={`flex w-full items-center justify-between gap-4 border-b border-border-subtle bg-bg-surface px-6 py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-accent disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      <span className='flex items-center gap-3'>
        <span className='text-etykieta-s uppercase text-text-accent'>{number}</span>
        <span className='font-heading text-h3 text-text-primary'>{children}</span>
      </span>
      {variant !== 'none' && badge && (
        <span className={`shrink-0 uppercase ${badges[variant]}`}>{badge}</span>
      )}
    </button>
  )
}
