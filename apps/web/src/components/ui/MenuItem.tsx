import type { ComponentProps } from 'react'

type Badge = 'none' | 'count' | 'status'

type MenuItemProps = ComponentProps<'button'> & {
  badge?: Badge
  badgeText?: string
}

export function MenuItem({
  badge = 'none',
  badgeText,
  type = 'button',
  className = '',
  children,
  ...props
}: MenuItemProps) {
  return (
    <button
      type={type}
      className={`flex h-12 w-full items-center justify-between border-b border-border-subtle bg-bg-surface px-4 text-left text-tekst-pogrubiony text-text-primary ${className}`}
      {...props}
    >
      {children}
      {badge === 'count' && (
        <span className='flex size-6 items-center justify-center bg-bg-accent text-etykieta uppercase text-text-inverse'>
          {badgeText}
        </span>
      )}
      {badge === 'status' && (
        <span className='border-2 border-border-default px-2 py-0.5 text-etykieta uppercase text-text-primary'>
          {badgeText}
        </span>
      )}
    </button>
  )
}
