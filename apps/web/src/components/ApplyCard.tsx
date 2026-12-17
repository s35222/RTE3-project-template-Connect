interface ApplyCardProps {
  onClose?: () => void
}

export function ApplyCard({ onClose }: ApplyCardProps) {
  return (
    <div
      className="w-full max-w-[600px] rotate-[0.5deg] border-2 border-bg-inverse bg-bg-surface font-sans text-text-primary shadow-akcent-l"
      onClick={(e) => e.stopPropagation()} // żeby kliknięcie w sam modal go nie zamykało
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b-2 border-bg-inverse bg-bg-accent px-6 py-4 text-bg-surface">
        <h2 className="m-0 font-heading text-h2 uppercase tracking-wider">
          ZGŁOŚ SIĘ
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer border border-bg-surface px-3 py-1.5 text-przycisk-maly uppercase tracking-widest transition-colors hover:bg-bg-surface hover:text-text-accent"
        >
          × ZAMKNIJ
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-6 p-6">
        {/* Sekcja ogłoszenia */}
        <div>
          <span className="mb-1 block text-etykieta-s uppercase tracking-widest text-text-accent">
            DO OGŁOSZENIA
          </span>
          <h3 className="font-heading text-h3 leading-tight">
            Ilustrator do planszówki
          </h3>
          <p className="mt-1 text-tekst-maly opacity-80">
            Jan Kowalski · Zarządzanie · rok 2
          </p>
        </div>

        <hr className="border-t border-dashed border-bg-inverse/50" />

        {/* Sekcja danych */}
        <div className="flex flex-col gap-3">
          <span className="block text-etykieta-s uppercase tracking-widest text-text-accent">
            WYŚLEMY JANOWI
          </span>

          {/* Profil */}
          <div className="flex items-center gap-4 border border-bg-inverse bg-bg-surface p-4">
            <div className="flex size-12 shrink-0 items-center justify-center bg-bg-accent text-przycisk-duzy text-bg-surface">
              KS
            </div>
            <div>
              <p className="text-tekst-bazowy-bold">Karol S.</p>
              <p className="text-tekst-maly opacity-75">
                Twój profil · Informatyka
              </p>
            </div>
          </div>

          {/* Portfolio */}
          <div className="flex items-center justify-between border border-bg-inverse bg-bg-surface p-4">
            <div>
              <span className="mb-0.5 block text-etykieta-s uppercase tracking-widest opacity-60">
                PORTFOLIO
              </span>
              <p className="text-tekst-bazowy-bold">behance.net/karol-s</p>
            </div>
            <button
              type="button"
              className="cursor-pointer text-tekst-maly font-bold text-text-accent hover:underline"
            >
              Zmień
            </button>
          </div>
        </div>

        {/* Opis */}
        <p className="text-tekst-maly leading-relaxed opacity-85">
          Jan od razu zobaczy Twoje zgłoszenie. Status sprawdzisz w Moich
          zgłoszeniach, a rozmowę możesz zacząć kiedy chcesz w Wiadomościach.
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-dashed border-bg-inverse/50 px-6 py-5">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer border border-bg-inverse bg-bg-surface px-6 py-3 text-przycisk-maly uppercase tracking-widest shadow-twardy-s transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          ANULUJ
        </button>
        <button
          type="button"
          className="cursor-pointer bg-bg-accent px-6 py-3 text-przycisk-maly uppercase tracking-widest text-bg-surface shadow-twardy-s transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          WYŚLIJ ZGŁOSZENIE →
        </button>
      </div>
    </div>
  )
}