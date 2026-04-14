import { useState, type PropsWithChildren } from 'react'

import { savedUniversityIds } from '../data/mockData'
import { PrototypeContext } from './prototype-context'

export function PrototypeProvider({ children }: PropsWithChildren) {
  const [savedIds, setSavedIds] = useState(savedUniversityIds)

  const toggleSaved = (id: string) => {
    setSavedIds((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    )
  }

  return (
    <PrototypeContext.Provider value={{ savedIds, toggleSaved }}>
      {children}
    </PrototypeContext.Provider>
  )
}
