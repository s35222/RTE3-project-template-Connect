import { ApplyCard } from '../ApplyCard'

export function ApplyCardDemo() {
  return (
    <div className='flex justify-center bg-bg-subtle p-8'>
      <ApplyCard
        title='Ilustrator do planszówki'
        authorMeta='Jan Kowalski · Zarządzanie · rok 2'
        recipientDative='JANOWI'
        recipientFirstName='Jan'
        applicantInitials='KS'
        applicantName='Karol S.'
        applicantMeta='Twój profil · Informatyka'
        portfolioUrl='behance.net/karol-s'
        onClose={() => console.log('Zamknij')}
        onCancel={() => console.log('Anuluj')}
        onChangePortfolio={() => console.log('Zmień portfolio')}
        onSubmit={() => console.log('Wyślij zgłoszenie')}
      />
    </div>
  )
}
