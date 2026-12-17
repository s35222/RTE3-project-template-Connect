import type { Flyer, User } from '../types'
import { currentUser, flyers } from './flyers'

export function getFlyers(): Flyer[] {
  return flyers
}

export function getFlyer(id: string): Flyer | undefined {
  return flyers.find((f) => f.id === id)
}

export function getCurrentUser(): User {
  return currentUser
}
