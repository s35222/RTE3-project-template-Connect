import type { ComponentProps } from 'react'

type AvatarProps = ComponentProps<'span'> & {
  initials: string
}

export function Avatar({ initials, className = '', ...props }: AvatarProps) {
  return (
    <span
      className={`inline-flex size-12 shrink-0 items-center justify-center bg-bg-accent text-tekst-duzy uppercase text-text-inverse shadow-twardy-l ${className}`}
      {...props}
    >
      {initials}
    </span>
  )
}
