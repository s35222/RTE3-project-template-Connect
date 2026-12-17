import { useState } from 'react'
import { ApplyCard } from '../components/ApplyCard'

export function ApplyScreen() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-bg-canvas font-sans text-text-primary">
      {/* Górny pasek nawigacji */}
      <header className="flex items-center justify-between border-b-2 border-bg-inverse bg-bg-surface px-6 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="text-tekst-bazowy-bold leading-none"
            aria-label="Menu"
          >
            ≡
          </button>
          <span className="font-heading text-h3 font-bold tracking-tight">
            Connect<span className="text-text-accent">.</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="border border-bg-inverse bg-bg-inverse px-4 py-2 text-przycisk-maly uppercase tracking-widest text-bg-surface shadow-akcent-s"
          >
            + NOWE OGŁOSZENIE
          </button>
          <div className="flex size-9 items-center justify-center bg-bg-accent text-przycisk-maly font-bold text-bg-surface">
            KS
          </div>
        </div>
      </header>

      {/* Główna zawartość strony */}
      <main className="mx-auto max-w-[960px] px-6 py-8">
        <button
          type="button"
          className="mb-8 border border-bg-inverse bg-bg-surface px-4 py-2 text-przycisk-maly uppercase tracking-widest hover:bg-bg-divider"
        >
          ← WRÓĆ DO TABLICY
        </button>

        {/* Karta ogłoszenia w tle */}
        <article className="relative -rotate-[0.5deg] border-2 border-bg-inverse bg-bg-surface shadow-twardy-xl">
          {/* Czerwony pasek ogłoszenia */}
          <div className="flex items-center justify-between border-b-2 border-bg-inverse bg-bg-accent px-6 py-3 text-bg-surface">
            <span className="font-heading text-h3 tracking-widest">SZUKAM</span>
            <div className="flex items-center gap-4">
              <span className="text-etykieta-s uppercase tracking-widest opacity-90">
                #039 · DODANO WCZORAJ
              </span>
              <button
                type="button"
                className="border border-bg-surface bg-bg-surface/10 px-3 py-1 text-przycisk-maly uppercase tracking-widest"
              >
                ZAPISZ
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6 p-8">
            {/* Tytuł i tagi */}
            <div>
              <h1 className="font-heading text-h1 leading-tight">
                Ilustrator do planszówki
              </h1>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Ilustracja', 'Druk', 'Projekt na zaliczenie'].map((tag) => (
                  <span
                    key={tag}
                    className="border border-bg-inverse bg-bg-surface px-2.5 py-1 text-etykieta-s"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Autor i pieczątka */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-4 border border-bg-inverse p-5">
                <div className="flex items-center gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center border border-dashed border-bg-inverse text-etykieta-s uppercase opacity-60">
                    FOTO
                  </div>
                  <div>
                    <p className="text-tekst-duzy font-bold">Jan Kowalski</p>
                    <p className="text-tekst-maly opacity-75">
                      Zarządzanie · rok 2
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="w-fit border border-bg-inverse bg-bg-surface px-4 py-2 text-przycisk-maly uppercase tracking-widest shadow-twardy-xs"
                >
                  PORTFOLIO ↗
                </button>
              </div>

              <div className="flex items-center border border-bg-inverse bg-bg-divider/40 p-5">
                <div className="-rotate-2 border-2 border-bg-accent px-5 py-3 text-text-accent">
                  <span className="block text-etykieta-s uppercase tracking-widest">
                    DLA KOGO
                  </span>
                  <span className="font-heading text-h4 font-bold uppercase tracking-wider">
                    GRAFIKA · ROK 2–3
                  </span>
                </div>
              </div>
            </div>

            <hr className="border-t border-dashed border-bg-inverse/50" />

            {/* Treść ogłoszenia */}
            <div className="flex flex-col gap-4">
              <p className="text-tekst-bazowy leading-relaxed">
                Robimy planszówkę na zaliczenie z Zarządzania. Szukam osoby,
                która narysuje ilustracje kart w jednym, spójnym stylu.
              </p>
              <ul className="flex flex-col gap-2 text-tekst-bazowy">
                <li className="flex items-center gap-2">
                  <span className="size-1.5 shrink-0 bg-bg-accent" />
                  20 ilustracji kart, format 63 × 88 mm
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1.5 shrink-0 bg-bg-accent" />
                  Spójny styl – podeślę referencje i zarys świata gry
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1.5 shrink-0 bg-bg-accent" />
                  Pliki gotowe do druku (PDF, CMYK)
                </li>
              </ul>
            </div>

            {/* Szczegóły (Termin / Forma / W zamian) */}
            <div className="flex flex-wrap gap-3">
              <div className="border border-bg-inverse px-4 py-2">
                <span className="block text-etykieta-s uppercase opacity-60">
                  TERMIN
                </span>
                <span className="text-tekst-bazowy-bold">do 15 stycznia</span>
              </div>
              <div className="border border-bg-inverse px-4 py-2">
                <span className="block text-etykieta-s uppercase opacity-60">
                  FORMA
                </span>
                <span className="text-tekst-bazowy-bold">zdalnie</span>
              </div>
              <div className="border border-bg-inverse px-4 py-2">
                <span className="block text-etykieta-s uppercase opacity-60">
                  W ZAMIAN
                </span>
                <span className="text-tekst-bazowy-bold">
                  portfolio + nazwisko na pudełku
                </span>
              </div>
            </div>
          </div>

          {/* Dolny pasek z przyciskiem ZGŁOŚ SIĘ */}
          <div className="flex flex-wrap items-center justify-end gap-4 border-t border-dashed border-bg-inverse/50 px-8 py-5">
            <button
              type="button"
              className="cursor-pointer border border-bg-inverse bg-bg-surface px-6 py-3 text-przycisk-maly uppercase tracking-widest shadow-twardy-xs"
            >
              NAPISZ DO JANA
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="cursor-pointer bg-bg-accent px-6 py-3 text-przycisk-maly uppercase tracking-widest text-bg-surface shadow-twardy-s transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              ZGŁOŚ SIĘ →
            </button>
          </div>
        </article>
      </main>

      {/* Modal + wyszarzone tło */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg-inverse/75 p-4 backdrop-blur-[2px]"
          onClick={() => setIsModalOpen(false)} // kliknięcie w tło zamyka modal
        >
          <ApplyCard onClose={() => setIsModalOpen(false)} />
        </div>
      )}
    </div>
  )
}