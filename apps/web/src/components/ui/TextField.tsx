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
    <div className='flex w-full flex-col gap-1.5'>
      <label htmlFor={id} className='text-etykieta-m uppercase text-text-primary'>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`h-13 w-full border-2 px-4 text-tekst-duzy text-text-primary caret-text-accent outline-none placeholder:text-text-muted focus:border-border-accent focus:shadow-akcent-m disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-bg-disabled disabled:text-text-disabled ${
          error ? 'border-border-error bg-bg-error' : 'border-border-default bg-bg-surface'
        } ${className}`}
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
