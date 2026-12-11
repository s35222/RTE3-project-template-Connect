import type { ComponentProps } from 'react'

type Variant = 'recipients' | 'applied'

type StampProps = ComponentProps<'div'> & {
  variant?: Variant
}

const labels: Record<Variant, string> = {
  recipients: 'Dla kogo',
  applied: 'Zgłoszono',
}

const styles: Record<Variant, { box: string; title: string; text: string }> = {
  recipients: {
    box: 'items-start border-2 px-3',
    title: 'text-etykieta-s',
    text: 'text-tekst-duzy',
  },
  applied: {
    box: 'items-center border-4 px-4 opacity-92',
    title: 'font-heading text-h2',
    text: 'text-etykieta-s',
  },
}

export function Stamp({ variant = 'recipients', className = '', children, ...props }: StampProps) {
  const style = styles[variant]
  return (
    <div
      className={`inline-flex flex-col gap-0.5 border-border-accent py-2 uppercase text-text-accent ${style.box} ${className}`}
      {...props}
    >
      <span className={style.title}>{labels[variant]}</span>
      <span className={style.text}>{children}</span>
    </div>
  )
}
