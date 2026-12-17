export type FlyerType = 'seeking' | 'offering'

export type Flyer = {
  id: string
  type: FlyerType
  number: number
  title: string
  summary: string
  description: string
  points: string[]
  tags: string[]
  category: string
  recipients: string
  author: string
  authorInfo: string
  addedAt: string
  deadline: string
  mode: string
  reward: string
  applications: number
}

export type User = {
  name: string
  initials: string
  info: string
  portfolio: string
}

export type Screen = 'home' | 'details' | 'apply' | 'gallery'

export type ScreenProps = {
  selectedId: string | null
  onNavigate: (screen: Screen, id?: string) => void
}
