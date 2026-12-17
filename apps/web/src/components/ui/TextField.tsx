import type { ComponentProps } from 'react'
import { useId } from 'react'

type TextFieldProps = ComponentProps<'input'> & {
  label: string
  error?: string
}

export function TextField({ label, error, className = '', ...props }: TextFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className='flex w-full max-w-90 flex-col gap-1.5'>
      <label htmlFor={id} className='text-etykieta uppercase text-text-primary'>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`h-13 w-full border-2 bg-bg-surface px-4 text-tekst-bazowy text-text-primary placeholder:text-text-secondary focus-visible:border-border-accent focus-visible:shadow-akcent-m focus-visible:outline-none disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-action-disabled disabled:text-text-secondary ${error ? 'border-border-accent' : 'border-border-default'} ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} className='text-tekst-maly text-text-accent'>
          × {error}
        </p>
      )}
    </div>
  )
}
