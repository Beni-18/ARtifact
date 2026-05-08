import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './GuillotineEgg.module.css'
import { acquireEgg, releaseEgg } from '../utils/easterEggLock'

/* ── Probability per monument ──────────────────────────────
   Guillotine is most at home near French/European monuments.
─────────────────────────────────────────────────────────── */
const PROB = {
  'eiffel-tower':  0.95,  // C'est la France!
  'colosseum':     0.50,  // Rome loved a good public spectacle
  'parthenon':     0.42,  // Democracy… and its limits
  'hagia-sophia':  0.38,  // Ottoman executions, Ottoman empire
  'st-giles':      0.42,  // Edinburgh's bloody history
  'stonehenge':    0.28,  // Possibly ritual sacrifice territory
  // Asia / Americas default → 0.12
}

/* ── Marie's dialogue lines ────────────────────────────── */
const LINES = [
  {
    text: 'Mon Dieu! These tourists are everywhere. In my day only the aristocracy got to ruin everything.',
    note: 'Marie spent roughly €3 million per year (adjusted) on fashion and parties while France went bankrupt.',
  },
  {
    text: '"Let them eat cake?" I said no such thing. Though, between you and me, brioche IS superior to bread.',
    note: 'The quote was likely Rousseau\'s invention — written in his Confessions when Marie was only 9 years old.',
  },
  {
    text: 'The Revolution was a terrible misunderstanding. I was very popular! …Don\'t ask the peasants.',
    note: 'She was widely nicknamed "Madame Déficit" and "l\'Autrichienne." Popularity: contested.',
  },
  {
    text: 'A guillotine is such a rude way to end a dinner party. No manners at all, the Revolutionaries.',
    note: 'Dr. Guillotin promoted it as a humane equaliser. Marie was executed 16 October 1793, aged 37.',
  },
  {
    text: 'At least my hair was magnificent. They widened DOORWAYS just to accommodate my wigs. A legacy!',
    note: 'Hairdresser Léonard created "pouf" styles up to 60 cm tall. Court architecture suffered accordingly.',
  },
]

const rnd = (min, max) => Math.random() * (max - min) + min

/* ─────────────────────────────────────────────────────────
   SVG: Guillotine Frame (static — posts, crossbeam, lunette)
───────────────────────────────────────────────────────── */
function GuillotineFrame() {
  return (
    <svg viewBox="0 0 90 182" width="90" height="182" xmlns="http://www.w3.org/2000/svg">
      {/* Left post */}
      <rect x="7"  y="12" width="14" height="152" rx="3" fill="#7B4C28" />
      <rect x="9"  y="12" width="4"  height="152" rx="2" fill="#9B6C40" opacity="0.45" />
      {/* Right post */}
      <rect x="69" y="12" width="14" height="152" rx="3" fill="#7B4C28" />
      <rect x="71" y="12" width="4"  height="152" rx="2" fill="#9B6C40" opacity="0.45" />
      {/* Top crossbeam */}
      <rect x="3"  y="8"  width="84" height="13"  rx="4" fill="#5B3418" />
      <rect x="3"  y="8"  width="84" height="6"   rx="3" fill="#7B5030" opacity="0.55" />
      {/* Inner guide rails */}
      <rect x="18" y="21" width="5"  height="118" rx="1.5" fill="#4A2A10" />
      <rect x="67" y="21" width="5"  height="118" rx="1.5" fill="#4A2A10" />
      {/* Lunette plank */}
      <rect x="22" y="136" width="46" height="16" rx="3" fill="#5B3418" />
      <path d="M24 136 Q45 128 66 136" fill="#6B3A18" />
      {/* Neck cut-out */}
      <ellipse cx="45" cy="140" rx="14" ry="9" fill="#1A0804" />
      {/* Basket */}
      <rect x="26" y="160" width="38" height="14" rx="6" fill="#7A4E2A" />
      <ellipse cx="45" cy="174" rx="20" ry="8" fill="#8B5E3C" />
      <line x1="34" y1="161" x2="31" y2="172" stroke="#5B3418" strokeWidth="1.5" />
      <line x1="45" y1="161" x2="45" y2="173" stroke="#5B3418" strokeWidth="1.5" />
      <line x1="56" y1="161" x2="59" y2="172" stroke="#5B3418" strokeWidth="1.5" />
    </svg>
  )
}

/* ── Blade SVG ──────────────────────────────────────────── */
function Blade() {
  return (
    <svg viewBox="0 0 54 52" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bladeG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#D8E0EC" />
          <stop offset="55%"  stopColor="#A8B0C0" />
          <stop offset="100%" stopColor="#686E7A" />
        </linearGradient>
      </defs>
      {/* Weight block */}
      <rect x="1" y="1" width="52" height="10" rx="2" fill="#909AA8" />
      <rect x="1" y="1" width="52" height="5"  rx="2" fill="#C0CAD8" opacity="0.6" />
      {/* Angled blade */}
      <polygon points="1,11 53,11 53,24 1,44" fill="url(#bladeG)" />
      {/* Cutting edge sheen */}
      <line x1="2"  y1="43" x2="52" y2="24" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
      <line x1="2"  y1="41" x2="52" y2="22" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
      {/* Bolt holes */}
      <circle cx="10" cy="6" r="2.5" fill="#606870" />
      <circle cx="44" cy="6" r="2.5" fill="#606870" />
    </svg>
  )
}

/* ── Marie Antoinette chibi SVG ─────────────────────────── */
function Marie() {
  const SKIN = '#F5DEB3', SKIN_D = '#DEAD90'
  return (
    <svg viewBox="0 0 80 122" width="64" height="98" xmlns="http://www.w3.org/2000/svg">
      {/* ── Enormous powdered wig ── */}
      <ellipse cx="40" cy="24" rx="34" ry="26" fill="#F0EBF8" />
      <ellipse cx="18" cy="32" rx="14" ry="20" fill="#EDE6F5" />
      <ellipse cx="62" cy="32" rx="14" ry="20" fill="#EDE6F5" />
      <ellipse cx="40" cy="10" rx="22" ry="13" fill="#F8F4FF" />
      <circle cx="10" cy="36" r="7"  fill="#E8E0F0" />
      <circle cx="18" cy="48" r="5"  fill="#EDE6F5" />
      <circle cx="70" cy="36" r="7"  fill="#E8E0F0" />
      <circle cx="62" cy="48" r="5"  fill="#EDE6F5" />
      {/* Wig ornament */}
      <circle cx="40" cy="5"  r="3"  fill="#D4AF37" />
      <path d="M34 3 Q40 0 46 3" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
      {/* ── Face ── */}
      <circle cx="40" cy="46" r="18" fill={SKIN} />
      <circle cx="23" cy="49" r="7"  fill={SKIN_D} />
      <circle cx="57" cy="49" r="7"  fill={SKIN_D} />
      {/* Eyes */}
      <ellipse cx="33" cy="44" rx="4"   ry="4.5" fill="#3A2818" />
      <ellipse cx="47" cy="44" rx="4"   ry="4.5" fill="#3A2818" />
      <circle  cx="31" cy="42" r="1.5" fill="#fff" />
      <circle  cx="45" cy="42" r="1.5" fill="#fff" />
      {/* Eyebrows */}
      <path d="M29 37 Q33 34 37 36" stroke="#8B6040" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M43 36 Q47 34 51 37" stroke="#8B6040" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Smirk */}
      <path d="M34 54 Q40 60 46 54" fill="#C06060" />
      <path d="M35 54 Q40 59 45 54" fill="#E08080" />
      {/* Blush */}
      <ellipse cx="26" cy="52" rx="6" ry="4" fill="rgba(220,100,120,0.22)" />
      <ellipse cx="54" cy="52" rx="6" ry="4" fill="rgba(220,100,120,0.22)" />
      {/* Neck */}
      <rect x="34" y="61" width="12" height="10" rx="6" fill={SKIN} />
      {/* ── Dress ── */}
      <path d="M15 72 Q7 94 10 120 L70 120 Q73 94 65 72 Q52 79 40 79 Q28 79 15 72Z" fill="#9B4B9A" />
      <path d="M15 72 Q28 79 40 79 Q52 79 65 72 L61 69 Q40 76 19 69Z" fill="#7B3B7A" />
      {/* Bodice trim */}
      <path d="M26 70 Q40 76 54 70 L54 78 Q40 84 26 78Z" fill="#B05BAA" />
      {/* Gold buttons */}
      <rect x="37" y="79" width="6" height="28" rx="3" fill="#D4AF37" opacity="0.65" />
      {[86, 96, 106].map(y => <circle key={y} cx="40" cy={y} r="2.5" fill="#D4AF37" />)}
      {/* Arms */}
      <rect x="3"  y="73" width="14" height="24" rx="7" fill="#9B4B9A" />
      <rect x="63" y="73" width="14" height="24" rx="7" fill="#9B4B9A" />
      <circle cx="10" cy="97" r="7" fill={SKIN} />
      <circle cx="70" cy="97" r="7" fill={SKIN} />
      {/* Cake slice in right hand */}
      <polygon points="58,88 77,78 82,97 58,99" fill="#F5E6C8" />
      <polygon points="58,88 82,78 82,85 58,94"  fill="#E8C888" />
      <rect    x="58" y="78" width="24" height="7" rx="2" fill="#F0D0A0" />
      <path d="M58 78 Q70 74 82 78" stroke="#F8F0E0" strokeWidth="2" fill="none" />
      <circle cx="70" cy="76" r="2.5" fill="#E84870" />
      {/* Shoes */}
      <rect x="26" y="110" width="12" height="12" rx="6" fill="#7B3B7A" />
      <rect x="42" y="110" width="12" height="12" rx="6" fill="#7B3B7A" />
      <ellipse cx="32" cy="121" rx="9" ry="4" fill="#2A1030" />
      <ellipse cx="48" cy="121" rx="9" ry="4" fill="#2A1030" />
    </svg>
  )
}

/* ─────────────────────────────────────────────────────────
   Main component
───────────────────────────────────────────────────────── */
export default function GuillotineEgg({ monument }) {
  // phases: idle → appearing → ready → falling → marie → dialogue → done
  const [phase,      setPhase]      = useState('idle')
  const [lineIdx,    setLineIdx]    = useState(0)
  const [popupStyle, setPopupStyle] = useState({})
  const marieRef  = useRef(null)
  const timersRef = useRef([])

  useEffect(() => {
    const prob = PROB[monument.id] ?? 0.12
    if (Math.random() > prob) return   // skip this visit

    const mainTimer = setTimeout(() => {
      if (!acquireEgg('guillotine')) return   // another egg is showing

      setPhase('appearing')

      const t1 = setTimeout(() => setPhase('ready'),   1100)
      const t2 = setTimeout(() => setPhase('falling'), 3500)
      const t3 = setTimeout(() => setPhase('marie'),   4000)
      timersRef.current = [t1, t2, t3]
    }, rnd(18000, 55000))

    return () => {
      clearTimeout(mainTimer)
      timersRef.current.forEach(clearTimeout)
    }
  }, [monument.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleMarieClick = useCallback((e) => {
    e.stopPropagation()
    if (phase !== 'marie') return
    const rect = marieRef.current?.getBoundingClientRect()
    if (rect) {
      const cx          = rect.left + rect.width / 2
      const clampedLeft = Math.max(200, Math.min(cx, window.innerWidth - 200))
      setPopupStyle({
        position:  'fixed',
        left:      `${clampedLeft}px`,
        bottom:    `${window.innerHeight - rect.top + 10}px`,
        transform: 'translateX(-50%)',
        zIndex:    9998,
      })
    }
    setLineIdx(0)
    setPhase('dialogue')
  }, [phase])

  const handleNext = useCallback((e) => {
    e.stopPropagation()
    if (lineIdx < LINES.length - 1) {
      setLineIdx(i => i + 1)
    } else {
      releaseEgg('guillotine')
      setPhase('done')
    }
  }, [lineIdx])

  const handleClose = useCallback((e) => {
    e.stopPropagation()
    releaseEgg('guillotine')
    setPhase('done')
  }, [])

  if (phase === 'idle' || phase === 'done') return null

  const bladeFallen = phase === 'marie' || phase === 'dialogue'
  const isDialogue  = phase === 'dialogue'
  const line        = LINES[lineIdx]

  return (
    <>
      {/* ── Guillotine + Marie ─────────────────────────── */}
      <div className={`${styles.stage} ${styles[`phase_${phase}`] ?? ''}`}>

        {/* Marie sits beside the guillotine after blade falls */}
        {bladeFallen && (
          <div
            ref={marieRef}
            className={`${styles.marieWrap} ${phase === 'marie' ? styles.marieClickable : ''}`}
            onClick={handleMarieClick}
            role={phase === 'marie' ? 'button' : undefined}
            aria-label={phase === 'marie' ? 'Click Marie Antoinette' : undefined}
          >
            <Marie />
            {phase === 'marie' && <span className={styles.hint} aria-hidden>✦</span>}
          </div>
        )}

        {/* Guillotine frame + animated blade */}
        <div className={styles.frameWrap}>
          <GuillotineFrame />

          {/* Rope (visible only while blade is at top) */}
          {!bladeFallen && phase !== 'falling' && (
            <div className={styles.rope} aria-hidden />
          )}

          {/* Blade */}
          <div
            className={[
              styles.blade,
              phase === 'falling'  ? styles.bladeFalling : '',
              bladeFallen          ? styles.bladeFallen  : '',
            ].join(' ')}
          >
            <Blade />
          </div>
        </div>
      </div>

      {/* ── Dialogue popup ─────────────────────────────── */}
      {isDialogue && (
        <div
          className={styles.popup}
          style={popupStyle}
          onClick={e => e.stopPropagation()}
        >
          <div className={styles.popupMarie}><Marie /></div>

          <div className={styles.bubble}>
            <button className={styles.close} onClick={handleClose} aria-label="Close">×</button>

            <div className={styles.bubbleHeader}>
              <span className={styles.name}>Marie Antoinette</span>
              <span className={styles.year}>Palace of Versailles, 1789</span>
            </div>

            <p className={styles.speech} key={lineIdx}>{line.text}</p>

            {line.note && (
              <p className={styles.correction}>
                <span className={styles.corrLabel}>Historian's note:</span> {line.note}
              </p>
            )}

            <div className={styles.footer}>
              <span className={styles.pager}>{lineIdx + 1} / {LINES.length}</span>
              <button className={styles.next} onClick={handleNext}>
                {lineIdx < LINES.length - 1 ? 'Continue →' : 'Off with it →'}
              </button>
            </div>

            <div className={styles.tail} aria-hidden />
          </div>
        </div>
      )}
    </>
  )
}
