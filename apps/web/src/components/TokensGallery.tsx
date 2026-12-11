const bgColors = [
  'bg-bg-canvas',
  'bg-bg-surface',
  'bg-bg-subtle',
  'bg-bg-highlight',
  'bg-bg-inverse',
  'bg-bg-inverse-subtle',
  'bg-bg-accent',
  'bg-bg-error',
  'bg-bg-disabled',
  'bg-bg-divider',
  'bg-bg-skeleton',
]

const textColors = [
  'text-text-primary',
  'text-text-secondary',
  'text-text-muted',
  'text-text-inverse',
  'text-text-accent',
  'text-text-accent-inverse',
  'text-text-error',
  'text-text-disabled',
]

const borderColors = [
  'border-border-default',
  'border-border-subtle',
  'border-border-muted',
  'border-border-secondary',
  'border-border-accent',
  'border-border-accent-strong',
  'border-border-error',
  'border-border-inverse',
]

const actionColors = [
  'bg-action-primary',
  'bg-action-primary-hover',
  'bg-action-secondary',
  'bg-action-secondary-hover',
  'bg-action-dark',
  'bg-action-dark-hover',
  'bg-action-disabled',
]

const shadows = [
  'shadow-twardy-xs',
  'shadow-twardy-s',
  'shadow-twardy-m',
  'shadow-twardy-l',
  'shadow-twardy-xl',
  'shadow-akcent-s',
  'shadow-akcent-m',
  'shadow-akcent-l',
  'shadow-akcent-xl',
  'shadow-akcent-2xl',
]

export function TokensGallery() {
  return (
    <section className='mx-auto flex max-w-app flex-col gap-12 p-8'>
      <div>
        <h2 className='mb-4'>Kolory – Tła (bg)</h2>
        <div className='flex flex-wrap gap-4'>
          {bgColors.map((cls) => (
            <div key={cls} className='flex flex-col gap-1'>
              <div className={`size-16 border border-border-default ${cls}`} />
              <span className='text-tekst-maly'>{cls}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className='mb-4'>Kolory – Akcje (action)</h2>
        <div className='flex flex-wrap gap-4'>
          {actionColors.map((cls) => (
            <div key={cls} className='flex flex-col gap-1'>
              <div className={`size-16 border border-border-default ${cls}`} />
              <span className='text-tekst-maly'>{cls}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className='mb-4'>Kolory – Obrysy (border)</h2>
        <div className='flex flex-wrap gap-4'>
          {borderColors.map((cls) => (
            <div key={cls} className='flex flex-col gap-1'>
              <div className={`size-16 border-2 bg-bg-surface ${cls}`} />
              <span className='text-tekst-maly'>{cls}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className='mb-4'>Kolory – Tekst (text)</h2>
        <div className='flex flex-wrap gap-4'>
          {textColors.map((cls) => (
            <div
              key={cls}
              className={`border border-border-subtle px-3 py-2 text-tekst-bazowy-bold ${
                cls.includes('inverse') ? 'bg-bg-inverse' : 'bg-bg-surface'
              } ${cls}`}
            >
              {cls}
            </div>
          ))}
        </div>
      </div>

      <div className='flex flex-col gap-3'>
        <h2 className='mb-2'>Typografia</h2>
        <p className='font-heading text-display'>Display – 56/64 (Kode Mono)</p>
        <p className='font-heading text-h1'>Nagłówek H1 – 40/48</p>
        <p className='font-heading text-h2'>Nagłówek H2 – 32/40</p>
        <p className='font-heading text-h3'>Nagłówek H3 – 24/32</p>
        <p className='font-heading text-h4'>Nagłówek H4 – 20/28</p>
        <p className='text-tekst-duzy'>Tekst Duży – 16/26 (Space Mono)</p>
        <p className='text-tekst-bazowy'>Tekst Bazowy – 13/20</p>
        <p className='text-tekst-bazowy-bold'>Tekst Bazowy Pogrubiony – 13/20</p>
        <p className='text-tekst-maly'>Tekst Mały – 11/16</p>
        <p className='uppercase text-etykieta-l'>Etykieta L – 13/20</p>
        <p className='uppercase text-etykieta-m'>Etykieta M – 12/16</p>
        <p className='uppercase text-etykieta-s'>Etykieta S – 10/14</p>
        <p className='uppercase text-przycisk-duzy'>Przycisk Duży – 13/20</p>
        <p className='uppercase text-przycisk-maly'>Przycisk Mały – 11/16</p>
      </div>

      <div>
        <h2 className='mb-4'>Cienie i szerokość kontenera (max-w-app)</h2>
        <div className='flex flex-wrap gap-6'>
          {shadows.map((cls) => (
            <div key={cls} className='flex flex-col gap-2'>
              <div className={`size-24 border border-border-default bg-bg-surface ${cls}`} />
              <span className='text-tekst-maly'>{cls}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
