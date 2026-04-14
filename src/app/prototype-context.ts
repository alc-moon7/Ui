import { createContext } from 'react'

export type PrototypeContextValue = {
  savedIds: string[]
  toggleSaved: (id: string) => void
}

export const PrototypeContext = createContext<PrototypeContextValue | null>(null)
