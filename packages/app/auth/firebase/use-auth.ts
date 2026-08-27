import { useSyncExternalStore } from 'react'
import { getCurrentUser, onAuthStateChanged } from './'

export const useAuth = () => {
  return useSyncExternalStore(onAuthStateChanged, getCurrentUser, () => null)
}
