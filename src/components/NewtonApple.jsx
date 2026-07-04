import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './NewtonApple.module.css'
import { acquireEgg, releaseEgg } from '../utils/easterEggLock'

function AppleSVG() {
  return (
    <svg viewBox="0 0 44 52" width="44" height="52" xmlns="http://www.w3.org/2000/svg">
      {/* Stem */}
      <path d="M22 8 Q25 2 30 1" stroke="#5A3010" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Leaf */}
      <ellipse cx="28" cy="4" rx="7" ry="4" fill="#4A8A2A" transform="rotate(-30 28 4)" />
      <path d="M24 6 Q28 3 32 5" stroke="#3A7020" strokeWidth="1" fill="none" />
      {/* Apple body */}
      <path d="M8 20 Q6 10 14 10 Q18 8 22 10 Q26 8 30 10 Q38 10 36 20 Q38 36 22 44 Q6 36 8 20Z"
        fill="#D62A2A" />
      {/* Highlight */}
      <ellipse cx="16" cy="18" rx="5" ry="6" fill="rgba(255,255,255,0.22)" transform="rotate(-20 16 18)" />
      <ellipse cx="14" cy="16" rx="2" ry="3" fill="rgba(255,255,255,0.35)" transform="rotate(-20 14 16)" />
      {/* Shadow */}
      <path d="M8 26 Q6 36 22 44 Q38 36 36 26" fill="rgba(0,0,0,0.08)" />
    </svg>
  )
}

const rnd = (min, max) => Math.random() * (max - min) + min

export default function NewtonApple() {
  const [apple,   setApple]   = useState(null)   // { x, startY, fallDur }
  const [caught,  setCaught]  = useState(false)
  const [showMsg, setShowMsg] = useState(false)
  const timerRef = useRef(null)
  const appleRef = useRef(null)

  const scheduleNext = useCallback((isFirst = false) => {
    clearTimeout(timerRef.current)
    // First appearance: 4–8 min · subsequent: 15–25 min  (only one egg at a time)
    const delay = isFirst ? rnd(240000, 480000) : rnd(900000, 1500000)
    timerRef.current = setTimeout(() => {
      if (!acquireEgg('newton')) {
        // Retry in 2–4 min if another egg is active
        scheduleNext(false)
        return
      }
      setApple({ x: rnd(8, 85), fallDur: rnd(3.2, 5.0) })
      setCaught(false)
    }, delay)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    scheduleNext(true)
    return () => clearTimeout(timerRef.current)
  }, [scheduleNext])

  // When apple reaches bottom without being caught — miss
  const handleAnimEnd = useCallback(() => {
    if (!caught) {
      setApple(null)
      releaseEgg('newton')
      scheduleNext()
    }
  }, [caught, scheduleNext])

  // Click catches the apple → gravity visual
  const handleClick = useCallback((e) => {
    e.stopPropagation()
    if (caught) return
    setCaught(true)
    setShowMsg(true)

    // Apply the gravity squish to #root
    const root = document.getElementById('root')
    if (root) {
      root.classList.add('gravity-hit')
      setTimeout(() => root.classList.remove('gravity-hit'), 900)
    }

    // Hide everything after message display
    setTimeout(() => {
      setShowMsg(false)
      setApple(null)
      releaseEgg('newton')
      scheduleNext()
    }, 4200)
  }, [caught, scheduleNext])

  if (!apple) return null

  return (
    <>
      {/* ── Falling apple ───────────────────────────────── */}
      <div
        ref={appleRef}
        className={`${styles.apple} ${caught ? styles.caught : ''}`}
        style={{
          left: `${apple.x}%`,
          animationDuration: `${apple.fallDur}s`,
        }}
        onClick={handleClick}
        onAnimationEnd={handleAnimEnd}
        role="button"
        aria-label="A falling apple — catch it!"
        tabIndex={0}
      >
        <AppleSVG />
      </div>

      {/* ── "You discovered gravity!" toast ─────────────── */}
      {showMsg && (
        <div className={styles.toast}>
          <div className={styles.toastIcon}>🍎</div>
          <div className={styles.toastBody}>
            <p className={styles.toastTitle}>You discovered gravity!</p>
            <p className={styles.toastSub}>
              Sir Isaac Newton (allegedly) had this same idea in 1666.<br />
              He went on to write the laws of motion.<br />
              <span className={styles.toastQuip}>You just clicked a button. Still impressive.</span>
            </p>
          </div>
          <button
            className={styles.toastClose}
            onClick={() => { setShowMsg(false); setApple(null); releaseEgg('newton'); scheduleNext() }}
            aria-label="Close"
          >×</button>
        </div>
      )}
    </>
  )
}
