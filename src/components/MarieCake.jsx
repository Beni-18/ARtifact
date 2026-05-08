import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './MarieCake.module.css'

/* ── Little cake SVG ────────────────────────────────── */
function CakeSVG() {
  return (
    <svg viewBox="0 0 54 52" width="54" height="52" xmlns="http://www.w3.org/2000/svg">
      {/* Candle */}
      <rect x="25" y="4" width="4" height="12" rx="2" fill="#F5E8C0" />
      {/* Flame */}
      <path d="M27 4 Q24 1 25 -2 Q27 0 29 -2 Q30 1 27 4Z" fill="#FF8C00" />
      <path d="M27 4 Q25.5 2 26 0 Q27 1 28 0 Q28.5 2 27 4Z" fill="#FFD700" />
      {/* Top tier */}
      <rect x="14" y="16" width="26" height="12" rx="4" fill="#F9C6D0" />
      {/* Top tier frosting drip */}
      {[16,20,24,28,32,36].map(x => (
        <ellipse key={x} cx={x} cy="17" rx="2" ry="2.5" fill="#fff" opacity="0.8" />
      ))}
      {/* Decorations on top tier */}
      <circle cx="20" cy="22" r="2" fill="#E8505A" />
      <circle cx="27" cy="22" r="2" fill="#C4622D" />
      <circle cx="34" cy="22" r="2" fill="#E8505A" />
      {/* Bottom tier */}
      <rect x="8" y="28" width="38" height="16" rx="5" fill="#F5A0B0" />
      {/* Bottom frosting */}
      {[10,14,18,22,26,30,34,38,42].map(x => (
        <ellipse key={x} cx={x} cy="29" rx="2.2" ry="2.8" fill="#fff" opacity="0.75" />
      ))}
      {/* Roses on bottom tier */}
      <circle cx="15" cy="36" r="4" fill="#E8505A" />
      <circle cx="15" cy="36" r="2.5" fill="#F06070" />
      <circle cx="15" cy="36" r="1.2" fill="#FF8090" />
      <circle cx="27" cy="36" r="4" fill="#C4622D" />
      <circle cx="27" cy="36" r="2.5" fill="#D4723D" />
      <circle cx="27" cy="36" r="1.2" fill="#E4824D" />
      <circle cx="39" cy="36" r="4" fill="#E8505A" />
      <circle cx="39" cy="36" r="2.5" fill="#F06070" />
      <circle cx="39" cy="36" r="1.2" fill="#FF8090" />
      {/* Plate */}
      <ellipse cx="27" cy="44" rx="24" ry="4" fill="#E8E0D4" />
      <ellipse cx="27" cy="44" rx="20" ry="3" fill="#F0EAE0" />
    </svg>
  )
}

/* ── Marie chibi ────────────────────────────────────── */
function MarieSVG() {
  const SKIN = '#F5D5B5', SKIN_D = '#E0B890', DARK = '#1A1A18'
  return (
    <svg viewBox="0 0 80 110" width="62" height="85" xmlns="http://www.w3.org/2000/svg">
      {/* Dress — huge panniers */}
      <path d="M0 60 Q10 55 20 52 L60 52 Q70 55 80 60 L76 104 L4 104 Z" fill="#C4A8D8" />
      {/* Dress ruffle layers */}
      <path d="M4 104 Q27 96 52 104" stroke="#A888C0" strokeWidth="2" fill="none" />
      <path d="M8 88 Q27 82 72 88" stroke="#A888C0" strokeWidth="1.5" fill="none" />
      <path d="M6 72 Q27 68 74 72" stroke="#A888C0" strokeWidth="1.5" fill="none" />
      {/* Gold trim */}
      <path d="M0 60 Q40 57 80 60" stroke="#D4AF37" strokeWidth="2.5" fill="none" />
      {/* Bodice */}
      <rect x="22" y="46" width="36" height="14" rx="4" fill="#9A78B8" />
      {/* Corset lace */}
      <path d="M30 46 L30 60 M34 46 L34 60 M38 46 L38 60 M42 46 L42 60 M46 46 L46 60 M50 46 L50 60"
        stroke="#D4AF37" strokeWidth="0.8" opacity="0.6" />
      <path d="M30 48 L50 48 M30 52 L50 52 M30 56 L50 56"
        stroke="#D4AF37" strokeWidth="0.8" opacity="0.5" />
      {/* Arms */}
      <rect x="4"  y="46" width="18" height="16" rx="8" fill="#9A78B8" />
      <rect x="58" y="46" width="18" height="16" rx="8" fill="#9A78B8" />
      <circle cx="12" cy="62" r="5.5" fill={SKIN} />
      <circle cx="68" cy="62" r="5.5" fill={SKIN} />
      {/* Little piece of cake in hand */}
      <rect x="60" y="54" width="12" height="8" rx="2" fill="#F9C6D0" />
      <path d="M60 54 L72 54" stroke="#fff" strokeWidth="1.5" opacity="0.7" />
      <ellipse cx="66" cy="56" rx="2" ry="2" fill="#E8505A" />
      {/* Neck */}
      <rect x="33" y="40" width="14" height="10" rx="5" fill={SKIN} />
      {/* Head */}
      <circle cx="40" cy="30" r="22" fill={SKIN} />
      <circle cx="18" cy="32" r="5.5" fill={SKIN_D} />
      <circle cx="62" cy="32" r="5.5" fill={SKIN_D} />
      {/* Sly knowing eyes */}
      <ellipse cx="30" cy="29" rx="4.5" ry="4.5" fill={DARK} />
      <ellipse cx="50" cy="29" rx="4.5" ry="4.5" fill={DARK} />
      <circle cx="31.5" cy="27" r="1.8" fill="#fff" />
      <circle cx="51.5" cy="27" r="1.8" fill="#fff" />
      {/* Thin refined eyebrows */}
      <path d="M25 23 Q30 21 35 22.5" stroke={DARK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M45 22.5 Q50 21 55 23" stroke={DARK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Smirk */}
      <path d="M32 40 Q40 46 48 40" fill="#D4805A" />
      <path d="M34 40 Q40 44 46 40" fill="#E89070" />
      {/* Beauty mark */}
      <circle cx="48" cy="38" r="1.5" fill="#2A1A10" />
      <ellipse cx="22" cy="38" rx="5" ry="2.5" fill="rgba(210,150,120,0.3)" />
      <ellipse cx="58" cy="38" rx="5" ry="2.5" fill="rgba(210,150,120,0.3)" />
      {/* Powdered wig — ENORMOUS */}
      <ellipse cx="40" cy="16" rx="30" ry="20" fill="#F5F0E8" />
      <ellipse cx="40" cy="12" rx="26" ry="16" fill="#FAF8F2" />
      {/* Wig curls */}
      {[-18,-10,0,10,18].map((dx, i) => (
        <ellipse key={i} cx={40+dx} cy={i%2===0?8:6} rx="6" ry="8" fill="#F0EAE0" opacity="0.8" />
      ))}
      {/* Wig side ringlets */}
      <ellipse cx="14" cy="28" rx="5" ry="10" fill="#F5F0E8" />
      <ellipse cx="66" cy="28" rx="5" ry="10" fill="#F5F0E8" />
      {/* Tiny crown on wig */}
      <path d="M28 8 L30 2 L34 7 L40 1 L46 7 L50 2 L52 8 Z" fill="#D4AF37" />
      <rect x="28" y="8" width="24" height="4" rx="1" fill="#D4AF37" />
      {/* Crown gems */}
      <circle cx="34" cy="6" r="1.5" fill="#E8505A" />
      <circle cx="40" cy="3" r="2" fill="#4A8BBA" />
      <circle cx="46" cy="6" r="1.5" fill="#4A8A2A" />
    </svg>
  )
}

const LINES = [
  { text: '"Let them eat cake!"', sub: 'She almost certainly never said this. Historians attribute it to Marie-Thérèse, decades earlier. Poor Marie just had bad PR.' },
  { text: '"I only said they should try the brioche. It\'s RIGHT THERE."', sub: 'Brioche is also extremely expensive bread. Not helpful, Marie.' },
  { text: '"Everyone is so upset. Have you tried the petit fours? They are quite good."', sub: 'She was genuinely confused. She grew up in a palace. She had no idea bread was unaffordable.' },
  { text: '"The Revolution is probably just a phase."', sub: 'It was not a phase. She was executed in 1793. The cake had nothing to do with it.' },
  { text: '"At least my hair looks spectacular."', sub: 'Genuinely true. Her hairstyles were architecturally ambitious and occasionally contained model ships. This part is real.' },
]

const rnd = (min, max) => Math.random() * (max - min) + min

export default function MarieCake() {
  const [visible,    setVisible]    = useState(false)
  const [open,       setOpen]       = useState(false)
  const [lineIdx,    setLineIdx]    = useState(0)
  const [pos,        setPos]        = useState({ bottom: 6, right: 6 })
  const [popupStyle, setPopupStyle] = useState({})
  const cakeRef  = useRef(null)
  const timerRef = useRef(null)

  const scheduleNext = useCallback(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setPos({
        bottom: rnd(5, 20),
        right:  rnd(5, 20),
      })
      setVisible(true)
      setOpen(false)
      setLineIdx(0)
    }, rnd(30000, 60000))
  }, [])

  useEffect(() => {
    scheduleNext()
    return () => clearTimeout(timerRef.current)
  }, [scheduleNext])

  const handleCakeClick = useCallback((e) => {
    e.stopPropagation()
    if (open) return
    // Position popup above & to the left of the cake
    const rect = cakeRef.current?.getBoundingClientRect()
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
    setOpen(true)
  }, [open])

  const handleNext = useCallback((e) => {
    e.stopPropagation()
    if (lineIdx < LINES.length - 1) {
      setLineIdx(i => i + 1)
    } else {
      setVisible(false)
      setOpen(false)
      scheduleNext()
    }
  }, [lineIdx, scheduleNext])

  const handleClose = useCallback((e) => {
    e.stopPropagation()
    setVisible(false)
    setOpen(false)
    scheduleNext()
  }, [scheduleNext])

  if (!visible) return null

  const line = LINES[lineIdx]

  return (
    <>
      {/* ── Cake icon in corner ──────────────────────── */}
      <div
        ref={cakeRef}
        className={`${styles.cakeBtn} ${open ? styles.cakeBtnOpen : ''}`}
        style={{ bottom: `${pos.bottom}%`, right: `${pos.right}%` }}
        onClick={handleCakeClick}
        role="button"
        tabIndex={0}
        title="Qu'ils mangent de la brioche…"
        aria-label="A cake — click it"
      >
        <CakeSVG />
        {!open && <div className={styles.cakeHint} aria-hidden>🎂</div>}
      </div>

      {/* ── Marie popup ─────────────────────────────── */}
      {open && (
        <div className={styles.popup} style={popupStyle} onClick={e => e.stopPropagation()}>
          <div className={styles.marieWrap}><MarieSVG /></div>

          <div className={styles.bubble}>
            <button className={styles.close} onClick={handleClose} aria-label="Close">×</button>

            <div className={styles.bubbleHeader}>
              <span className={styles.name}>Marie Antoinette</span>
              <span className={styles.year}>Versailles, ~1789</span>
            </div>

            <p className={styles.speech} key={lineIdx}>{line.text}</p>

            <p className={styles.correction}>
              <span className={styles.correctionLabel}>Historian's note:</span> {line.sub}
            </p>

            <div className={styles.footer}>
              <span className={styles.pager}>{lineIdx + 1} / {LINES.length}</span>
              <button className={styles.next} onClick={handleNext}>
                {lineIdx < LINES.length - 1 ? 'Next →' : 'Vive la France →'}
              </button>
            </div>
            <div className={styles.tail} aria-hidden />
          </div>
        </div>
      )}
    </>
  )
}
