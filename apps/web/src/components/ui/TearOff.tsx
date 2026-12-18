import type { ComponentProps } from 'react'

type TearOffProps = ComponentProps<'button'> & {
  torn?: boolean
}

export function TearOff({ torn = false, type = 'button', className = '', ...props }: TearOffProps) {
  return (
    <button
      type={type}
      disabled={torn}
      className={`inline-flex h-22 w-11.5 items-center justify-center border border-dashed ${torn ? 'cursor-default border-border-muted' : 'cursor-pointer border-border-default bg-bg-surface text-text-primary hover:border-solid hover:bg-bg-accent hover:text-text-inverse focus-visible:border-solid focus-visible:bg-bg-accent focus-visible:text-text-inverse focus-visible:outline-none'} ${className}`}
      {...props}
    >
      {torn ? (
        <span className='sr-only'>Zgłoszenie wysłane</span>
      ) : (
        <span className='-rotate-90 whitespace-nowrap text-etykieta uppercase'>Zgłoś się</span>
      )}
    </button>
  )
}
