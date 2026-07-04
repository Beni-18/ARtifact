import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './ColumbusBoat.module.css'
import { acquireEgg, releaseEgg } from '../utils/easterEggLock'

function Ship() {
  return (
    <svg viewBox="0 0 120 80" width="120" height="80" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 50 Q20 70 60 72 Q100 70 110 50 L100 44 L20 44 Z" fill="#8B4A1A" />
      <path d="M20 44 L100 44 L95 50 L25 50 Z" fill="#A05A22" />
      <path d="M18 48 Q60 52 102 48" stroke="#6B3A10" strokeWidth="1.5" fill="none" opacity="0.6" />
      <path d="M12 56 Q60 58 108 56" stroke="#4A8BBA" strokeWidth="2" fill="none" opacity="0.5" />
      <rect x="57" y="4" width="3" height="42" rx="1.5" fill="#5A3010" />
      <rect x="34" y="12" width="2.5" height="34" rx="1.25" fill="#5A3010" />
      <rect x="53" y="10" width="11" height="6" rx="2" fill="#6B4020" />
      <path d="M60 6 Q80 18 76 38 L60 38 Z" fill="#F5F0E8" opacity="0.95" />
      <path d="M60 6 Q42 18 44 38 L60 38 Z" fill="#EDE8DC" opacity="0.95" />
      <path d="M60 6 Q70 22 68 38" stroke="#C8C0B0" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M60 6 Q50 22 52 38" stroke="#C8C0B0" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M35.25 14 Q50 22 48 44 L35.25 44 Z" fill="#F0EBE0" opacity="0.9" />
      <path d="M35.25 14 Q24 22 26 44 L35.25 44 Z" fill="#E8E2D4" opacity="0.9" />
      <line x1="80" y1="16" x2="80" y2="44" stroke="#5A3010" strokeWidth="2" />
      <path d="M80 16 Q100 28 94 44 L80 44 Z" fill="#EDE8DC" opacity="0.85" />
      <rect x="60" y="4" width="14" height="9" rx="1" fill="#8B1A1A" />
      <line x1="67" y1="5" x2="67" y2="12" stroke="#D4AF37" strokeWidth="1.2" />
      <line x1="61" y1="8.5" x2="73" y2="8.5" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M5 58 Q15 54 25 58 Q35 62 45 58" stroke="#7BB8D8" strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M75 58 Q85 54 95 58 Q105 62 115 58" stroke="#7BB8D8" strokeWidth="2" fill="none" opacity="0.6" />
      <circle cx="30" cy="47" r="2.5" fill="#3A2010" />
      <circle cx="50" cy="47" r="2.5" fill="#3A2010" />
      <circle cx="70" cy="47" r="2.5" fill="#3A2010" />
      <circle cx="90" cy="47" r="2.5" fill="#3A2010" />
    </svg>
  )
}

function Columbus() {
  const SKIN = '#F0C090', SKIN_D = '#D4A070', DARK = '#1A1A18'
  return (
    <svg viewBox="0 0 80 110" width="64" height="88" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="50" width="48" height="36" rx="10" fill="#8B1A1A" />
      <rect x="16" y="62" width="48" height="5" rx="2" fill="#D4AF37" opacity="0.7" />
      {[57,65,73].map(y => <circle key={y} cx="40" cy={y} r="2.5" fill="#D4AF37" />)}
      <rect x="24" y="82" width="12" height="22" rx="6" fill="#6B1A1A" />
      <rect x="44" y="82" width="12" height="22" rx="6" fill="#6B1A1A" />
      <ellipse cx="30" cy="103" rx="8" ry="4" fill={DARK} />
      <ellipse cx="50" cy="103" rx="8" ry="4" fill={DARK} />
      <rect x="3" y="52" width="14" height="20" rx="7" fill="#8B1A1A" />
      <rect x="63" y="52" width="14" height="20" rx="7" fill="#8B1A1A" />
      <circle cx="10" cy="72" r="5.5" fill={SKIN} />
      <circle cx="70" cy="72" r="5.5" fill={SKIN} />
      <rect x="2" y="60" width="14" height="11" rx="2" fill="#E8DDB0" />
      <path d="M4 64 Q8 62 12 65 M4 68 Q8 67 12 69" stroke="#8B7040" strokeWidth="0.8" fill="none" />
      <circle cx="8" cy="66" r="1.5" fill="#C4622D" />
      <rect x="32" y="44" width="16" height="10" rx="5" fill={SKIN} />
      <circle cx="40" cy="34" r="23" fill={SKIN} />
      <circle cx="17" cy="36" r="6" fill={SKIN_D} />
      <circle cx="63" cy="36" r="6" fill={SKIN_D} />
      <ellipse cx="30" cy="31" rx="5" ry="5.5" fill={DARK} />
      <ellipse cx="50" cy="31" rx="5" ry="5.5" fill={DARK} />
      <circle cx="27" cy="28" r="2" fill="#fff" />
      <circle cx="47" cy="28" r="2" fill="#fff" />
      <path d="M24 24 Q30 20 36 23" stroke={DARK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M44 23 Q50 20 56 24" stroke={DARK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M29 42 Q40 52 51 42" fill="#C0605A" />
      <path d="M31 42 Q40 48 49 42" fill="#E88080" />
      <ellipse cx="20" cy="42" rx="6" ry="3" fill="rgba(220,100,80,0.28)" />
      <ellipse cx="60" cy="42" rx="6" ry="3" fill="rgba(220,100,80,0.28)" />
      <ellipse cx="40" cy="18" rx="26" ry="7" fill="#1A1A18" />
      <rect x="20" y="6" width="40" height="14" rx="2" fill="#1A1A18" />
      <ellipse cx="40" cy="6" rx="18" ry="4" fill="#222" />
      <path d="M58 10 Q68 2 66 -4" stroke="#F0E0A0" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M58 10 Q70 6 70 0" stroke="#E8D090" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

const LINES = [
  { text: '¡TIERRA! INDIA!! I have found it! Mother of God — INDIA!', sub: null },
  { text: 'Marco Polo wrote that India is warm… and it IS warm here!', sub: 'It is the Bahamas. October.' },
  { text: 'The natives are friendly! Very Indian-looking people!', sub: 'They are Taíno. They have never heard of India.' },
  { text: 'I have proven the Earth is round! GLORY TO SPAIN!', sub: 'The Earth being round was already known. He just didn\'t ask.' },
  { text: 'I will return FOUR MORE TIMES and die believing I found India.', sub: 'He did. Amerigo Vespucci got the continent named after him instead. Rude.' },
]

const rnd = (min, max) => Math.random() * (max - min) + min

export default function ColumbusBoat() {
  const [visible,   setVisible]   = useState(false)
  const [clicked,   setClicked]   = useState(false)
  const [lineIdx,   setLineIdx]   = useState(0)
  const [sailY,     setSailY]     = useState(55)
  const [sailDur,   setSailDur]   = useState(28)
  // Popup position derived from actual ship bounding rect on click
  const [popupStyle, setPopupStyle] = useState({})
  const shipRef  = useRef(null)
  const timerRef = useRef(null)

  const scheduleNext = useCallback((isFirst = false) => {
    clearTimeout(timerRef.current)
    // First appearance: 10–18 min · subsequent: 25–45 min (only one egg at a time)
    const delay = isFirst ? rnd(600000, 1080000) : rnd(1500000, 2700000)
    timerRef.current = setTimeout(() => {
      if (!acquireEgg('columbus')) {
        // Another egg is active — retry in 30–60 s
        scheduleNext(false)
        return
      }
      setVisible(true)
      setClicked(false)
      setLineIdx(0)
      setSailY(rnd(42, 72))
      setSailDur(rnd(24, 34))
    }, delay)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    scheduleNext(true)   // first call — use the shorter initial delay
    return () => clearTimeout(timerRef.current)
  }, [scheduleNext])

  const handleShipClick = useCallback((e) => {
    e.stopPropagation()
    if (clicked) return
    // Capture the ship's real viewport position so popup never overflows
    const rect = shipRef.current?.getBoundingClientRect()
    if (rect) {
      const cx = rect.left + rect.width / 2
      const clampedLeft = Math.max(170, Math.min(cx, window.innerWidth - 170))
      setPopupStyle({
        position: 'fixed',
        left: `${clampedLeft}px`,
        bottom: `${window.innerHeight - rect.top + 12}px`,
        transform: 'translateX(-50%)',
        zIndex: 9998,
      })
    }
    setClicked(true)
  }, [clicked])

  const handleNext = useCallback((e) => {
    e.stopPropagation()
    if (lineIdx < LINES.length - 1) {
      setLineIdx(i => i + 1)
    } else {
      setVisible(false)
      releaseEgg('columbus')
      scheduleNext()
    }
  }, [lineIdx, scheduleNext])

  const handleClose = useCallback((e) => {
    e.stopPropagation()
    setVisible(false)
    releaseEgg('columbus')
    scheduleNext()
  }, [scheduleNext])

  const handleAnimEnd = useCallback(() => {
    if (!clicked) {
      setVisible(false)
      releaseEgg('columbus')
      scheduleNext()
    }
  }, [clicked, scheduleNext])

  if (!visible) return null

  const line = LINES[lineIdx]

  return (
    <>
      {/* ── Ship sails across ─────────────────────────── */}
      <div
        className={styles.shipWrap}
        style={{ top: `${sailY}%`, animationDuration: clicked ? undefined : `${sailDur}s` }}
        ref={shipRef}
        onClick={handleShipClick}
        onAnimationEnd={handleAnimEnd}
        title="¡Psst! Click me!"
        role="button"
        tabIndex={0}
        aria-label="A sailing ship — click it"
      >
        <div className={`${styles.ship} ${clicked ? styles.shipStopped : ''}`}>
          <Ship />
        </div>
        {!clicked && <div className={styles.clickHint} aria-hidden>?</div>}
      </div>

      {/* ── Popup — fixed, positioned from bounding rect ─ */}
      {clicked && (
        <div className={styles.popup} style={popupStyle} onClick={e => e.stopPropagation()}>
          <div className={styles.columbusWrap}><Columbus /></div>

          <div className={styles.bubble}>
            <button className={styles.close} onClick={handleClose} aria-label="Close">×</button>

            <div className={styles.bubbleHeader}>
              <span className={styles.name}>Christopher Columbus</span>
              <span className={styles.year}>Atlantic Ocean, 1492</span>
            </div>

            <p className={styles.speech} key={lineIdx}>{line.text}</p>

            {line.sub && (
              <p className={styles.correction}>
                <span className={styles.correctionLabel}>Reality:</span> {line.sub}
              </p>
            )}

            <div className={styles.footer}>
              <span className={styles.pager}>{lineIdx + 1} / {LINES.length}</span>
              <button className={styles.next} onClick={handleNext}>
                {lineIdx < LINES.length - 1 ? 'Next →' : 'Cast off →'}
              </button>
            </div>
            <div className={styles.tail} aria-hidden />
          </div>
        </div>
      )}
    </>
  )
}
