import { createContext, useCallback, useContext, useState } from 'react'
import CinematicIntro from '../components/CinematicIntro'

const CinematicContext = createContext(null)

export function CinematicProvider({ children }) {
  const [monument, setMonument] = useState(null)

  const trigger = useCallback((m) => setMonument(m), [])
  const clear   = useCallback(() => setMonument(null), [])

  return (
    <CinematicContext.Provider value={{ trigger }}>
      {children}
      {monument && <CinematicIntro monument={monument} onDone={clear} />}
    </CinematicContext.Provider>
  )
}

export const useCinematic = () => useContext(CinematicContext)
