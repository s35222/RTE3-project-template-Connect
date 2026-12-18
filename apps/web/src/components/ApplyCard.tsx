import { Button } from './ui/Button'

export interface ApplyCardProps {
  /** Tytuł ogłoszenia */
  title: string
  /** Autor i dane ogłoszenia (np. "Jan Kowalski · Zarządzanie · rok 2") */
  authorMeta: string
  /** Imię w odmianie celownika do nagłówka (np. "JANOWI") */
  recipientDative: string
  /** Imię do akapitu informacyjnego (np. "Jan") */
  recipientFirstName: string
  /** Inicjały użytkownika w czerwonym kwadracie */
  applicantInitials: string
  /** Nazwa użytkownika */
  applicantName: string
  /** Podpis pod nazwą użytkownika */
  applicantMeta: string
  /** Link do portfolio */
  portfolioUrl: string
  /** Akcje */
  onClose?: () => void
  onCancel?: () => void
  onChangePortfolio?: () => void
  onSubmit?: () => void
}

export function ApplyCard({
  title,
  authorMeta,
  recipientDative,
  recipientFirstName,
  applicantInitials,
  applicantName,
  applicantMeta,
  portfolioUrl,
  onClose,
  onCancel,
  onChangePortfolio,
  onSubmit,
}: ApplyCardProps) {
  return (
    <div className='relative w-full max-w-[640px] -rotate-[1deg] border-[3px] border-border-accent bg-bg-surface shadow-[8px_8px_0_0_var(--color-shadow-accent)]'>
      {/* Czerwony nagłówek */}
      <header className='flex items-center justify-between bg-bg-accent px-6 py-4 text-text-inverse'>
        <h2 className='font-heading text-h2 font-bold uppercase tracking-wider'>ZGŁOŚ SIĘ</h2>

        <button
          type='button'
          onClick={onClose}
          className='cursor-pointer border border-border-inverse px-3 py-1.5 font-sans text-etykieta uppercase text-text-inverse transition-colors hover:bg-bg-surface hover:text-text-accent'
        >
          × ZAMKNIJ
        </button>
      </header>

      {/* Główna treść */}
      <div className='p-6 sm:p-8'>
        {/* Sekcja: Do ogłoszenia */}
        <div>
          <p className='font-sans text-etykieta uppercase text-text-accent'>DO OGŁOSZENIA</p>
          <h3 className='mt-1 font-heading text-h2 font-bold text-text-primary'>{title}</h3>
          <p className='mt-1 font-sans text-tekst-bazowy text-text-secondary'>{authorMeta}</p>
        </div>

        <hr className='my-6 border-0 border-t border-dashed border-border-default' />

        {/* Sekcja: Wyślemy ... */}
        <div>
          <p className='mb-3 font-sans text-etykieta uppercase text-text-accent'>
            WYŚLEMY {recipientDative}
          </p>

          {/* Karta profilu */}
          <div className='flex items-center gap-4 border border-border-default bg-bg-surface p-4'>
            <div className='flex h-12 w-12 shrink-0 items-center justify-center bg-bg-accent font-heading text-tekst-pogrubiony text-text-inverse shadow-twardy-m'>
              {applicantInitials}
            </div>
            <div>
              <p className='font-heading text-h2 leading-tight text-text-primary'>
                {applicantName}
              </p>
              <p className='mt-0.5 font-sans text-tekst-bazowy text-text-secondary'>
                {applicantMeta}
              </p>
            </div>
          </div>

          {/* Karta portfolio */}
          <div className='mt-3 flex items-center justify-between gap-4 border border-border-default bg-bg-surface p-4'>
            <div>
              <p className='font-sans text-etykieta uppercase text-text-secondary'>PORTFOLIO</p>
              <p className='mt-1 font-sans text-tekst-pogrubiony text-text-primary'>
                {portfolioUrl}
              </p>
            </div>

            <button
              type='button'
              onClick={onChangePortfolio}
              className='cursor-pointer font-sans text-tekst-pogrubiony text-text-accent hover:underline'
            >
              Zmień
            </button>
          </div>

          {/* Opis informacyjny */}
          <p className='mt-6 font-sans text-tekst-bazowy text-text-secondary'>
            {recipientFirstName} od razu zobaczy Twoje zgłoszenie. Status sprawdzisz w Moich
            zgłoszeniach, a rozmowę możesz zacząć kiedy chcesz w Wiadomościach.
          </p>
        </div>
      </div>

      {/* Stopka z przyciskami */}
      <footer className='flex items-center justify-between gap-4 border-t border-dashed border-border-default px-6 py-5 sm:px-8'>
        <Button variant='secondary' onClick={onCancel}>
          ANULUJ
        </Button>

        <Button variant='primary' onClick={onSubmit}>
          WYŚLIJ ZGŁOSZENIE →
        </Button>
      </footer>
    </div>
  )
}
