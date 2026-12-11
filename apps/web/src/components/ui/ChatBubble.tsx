import type { ComponentProps } from 'react'

type Variant = 'me' | 'author'

type ChatBubbleProps = ComponentProps<'div'> & {
  variant?: Variant
  meta?: string
}

const bubbles: Record<Variant, string> = {
  me: 'bg-bg-accent text-text-inverse',
  author: 'bg-bg-surface text-text-primary',
}

const metas: Record<Variant, string> = {
  me: 'text-text-inverse',
  author: 'text-text-muted',
}

const tails: Record<Variant, string> = {
  me: 'right-8 fill-bg-accent',
  author: 'left-5 fill-bg-surface',
}

export function ChatBubble({
  variant = 'me',
  meta,
  className = '',
  children,
  ...props
}: ChatBubbleProps) {
  return (
    <div
      className={`relative flex w-full max-w-68 flex-col gap-1.5 border-2 border-border-default p-3 shadow-twardy-m ${bubbles[variant]} ${className}`}
      {...props}
    >
      <p className='text-tekst-bazowy'>{children}</p>
      {meta && <p className={`text-tekst-maly ${metas[variant]}`}>{meta}</p>}
      <svg
        width='16'
        height='14'
        viewBox='0 0 16 14'
        aria-hidden='true'
        className={`absolute top-full ${tails[variant]}`}
      >
        <polygon points='0,0 16,0 8,13' />
        <polyline
          points='0,0 8,13 16,0'
          fill='none'
          strokeWidth='2'
          className='stroke-border-default'
        />
      </svg>
    </div>
  )
}
