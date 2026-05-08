import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const TransitionContext = createContext(null)

export function TransitionProvider({ children }) {
  const navigate   = useNavigate()
  const [overlay, setOverlay] = useState(null) // { imageUrl, originX, originY, phase }
  const timerRef   = useRef([])

  const clear = (ms, fn) => {
    const id = setTimeout(fn, ms)
    timerRef.current.push(id)
    return id
  }

  const startTransition = useCallback((imageUrl, cardRect, path) => {
    // Center of the clicked card in viewport coords
    const originX = cardRect.left + cardRect.width  / 2
    const originY = cardRect.top  + cardRect.height / 2

    // Phase 1: zoom in from card
    setOverlay({ imageUrl, originX, originY, phase: 'enter' })

    // Phase 2: navigate once overlay is covering screen
    clear(520, () => navigate(path))

    // Phase 3: fade out overlay on the new page
    clear(700, () => setOverlay(o => o ? { ...o, phase: 'exit' } : null))

    // Phase 4: remove overlay entirely
    clear(1000, () => setOverlay(null))
  }, [navigate])

  return (
    <TransitionContext.Provider value={{ startTransition }}>
      {children}

      {overlay && (
        <div
          aria-hidden
          className={`zoom-overlay zoom-overlay--${overlay.phase}`}
          style={{
            '--ox': `${overlay.originX}px`,
            '--oy': `${overlay.originY}px`,
            backgroundImage: `url(${overlay.imageUrl})`,
          }}
        />
      )}
    </TransitionContext.Provider>
  )
}

export const useZoomTransition = () => useContext(TransitionContext)
