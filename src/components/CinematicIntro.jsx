import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './CinematicIntro.module.css'

/* ── Historical title cards per monument ─────────────────
   These flash between image cuts — Marvel-style fact slams.
─────────────────────────────────────────────────────── */
const HIST = {
  'taj-mahal':         ['1631 AD', '20,000 ARTISANS', '22 YEARS'],
  'colosseum':         ['70–80 AD', '50,000 SPECTATORS', '4 YEARS'],
  'angkor-wat':        ['12TH CENTURY', '37 YEARS', '3,000 APSARAS'],
  'konark-sun-temple': ['1250 AD', '12,000 WORKERS', '24 STONE WHEELS'],
  'india-gate':        ['1931 AD', '70,000 SOLDIERS HONOURED', '13,300 NAMES'],
  'machu-picchu':      ['~1450 AD', '2,430 M ABOVE SEA LEVEL', 'LOST FOR 400 YEARS'],
  'parthenon':         ['447–432 BC', '15,000 TONNES OF MARBLE', '2,500 YEARS OLD'],
  'chichen-itza':      ['~900 AD', '365 STEPS', 'BUILT BY THE MAYA'],
  'stonehenge':        ['~3000 BC', '1,500 YEARS TO BUILD', '200 MILES CARRIED'],
  'great-wall':        ['221 BC – 1644 AD', '21,196 KM LONG', '1 MILLION WORKERS'],
  'hagia-sophia':      ['537 AD', '5 YEARS · 4 MONTHS', '31 M FLOATING DOME'],
  'st-giles':          ['1124 AD', '900 YEARS OLD', 'HEART OF EDINBURGH'],
  'eiffel-tower':      ['1889 AD', '2.5 MILLION RIVETS', '18,038 METAL PARTS'],
}

/* ── Image cuts (crop + zoom positions) ─────────────── */
const IMG_CUTS = [
  { pos: 'center 8%',   scale: 1.85 },
  { pos: 'right 35%',   scale: 2.0  },
  { pos: 'center 88%',  scale: 1.75 },
  { pos: 'left 45%',    scale: 1.90 },
]

/* Timing constants */
const IMG_DUR   = 220  // ms each image cut is held
const CARD_DUR  = 210  // ms each text card is held
const FLASH_DUR = 22   // ms white flash between framesx
const TITLE_DUR = 1200 // ms the monument title is held before navigating

const delay = ms => new Promise(r => setTimeout(r, ms))

/* Build the full sequence: image, card, image, card, image, card, wide image */
function buildSequence(monumentId) {
  const cards = HIST[monumentId] || ['ANCIENT', 'TIMELESS', 'WONDER']
  return [
    { type: 'image', cut: 0 },
    { type: 'card',  text: cards[0] },
    { type: 'image', cut: 1 },
    { type: 'card',  text: cards[1] },
    { type: 'image', cut: 2 },
    { type: 'card',  text: cards[2] },
    { type: 'image', cut: 3 },  // final wide reveal before title
  ]
}

/* Preload all monument images so cuts are instant */
function usePreloadImages(urls) {
  useEffect(() => {
    urls.forEach(src => { const img = new Image(); img.src = src })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}

export default function CinematicIntro({ monument, onDone }) {
  const navigate = useNavigate()
  const sequence = buildSequence(monument.id)

  // Preload all 4 images upfront so there's no flicker between cuts
  usePreloadImages(monument.images ?? [monument.image])

  const [frameIdx,   setFrameIdx]   = useState(0)
  const [flash,      setFlash]      = useState(false)
  const [phase,      setPhase]      = useState('sequence') // 'sequence' | 'title' | 'exit'

  useEffect(() => {
    let cancelled = false

    async function run() {
      for (let i = 0; i < sequence.length; i++) {
        if (cancelled) return
        setFrameIdx(i)
        setFlash(false)
        const dur = sequence[i].type === 'image' ? IMG_DUR : CARD_DUR
        await delay(dur)
        if (cancelled) return
        if (i < sequence.length - 1) {
          setFlash(true)
          await delay(FLASH_DUR)
        }
      }

      if (cancelled) return
      setPhase('title')
      await delay(TITLE_DUR)
      if (cancelled) return
      setPhase('exit')
      await delay(380)
      if (!cancelled) { navigate(`/monument/${monument.id}`); onDone() }
    }

    run()
    return () => { cancelled = true }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const frame = sequence[frameIdx]

  return (
    <div className={`${styles.root} ${phase === 'exit' ? styles.exit : ''}`}>

      {/* ── Image layer (always present, visible during image frames) ── */}
      <div className={`${styles.imgWrap} ${frame.type === 'card' ? styles.imgHidden : ''}`}>
        {frame.type === 'image' && (
          <img
            src={(monument.images ?? [])[frame.cut] ?? monument.image}
            alt=""
            className={styles.img}
            key={`img-${frame.cut}`}
            style={{
              objectPosition: IMG_CUTS[frame.cut].pos,
              transform:      `scale(${IMG_CUTS[frame.cut].scale})`,
              transition:     'none',
            }}
          />
        )}
        <div className={styles.grain}   aria-hidden />
        <div className={styles.vignette} aria-hidden />
      </div>

      {/* ── Text title card (black frame with historical fact) ─── */}
      {frame.type === 'card' && (
        <div className={styles.card} key={`card-${frameIdx}`}>
          <div className={styles.cardRule}  aria-hidden />
          <p className={styles.cardText}>{frame.text}</p>
        </div>
      )}

      {/* ── Cut flash ─────────────────────────────────────────── */}
      {flash && <div className={styles.flash} aria-hidden />}

      {/* ── Title phase — monument name slams in ──────────────── */}
      {phase !== 'sequence' && (
        <div className={styles.titleWrap}>
          <div className={styles.titleRule} aria-hidden />
          <p className={styles.titleMeta}>
            {monument.country}&ensp;·&ensp;{monument.era}
          </p>
          <h1 className={styles.title}>
            {monument.name.split('').map((char, i) => (
              <span
                key={i}
                className={styles.titleChar}
                style={{ animationDelay: `${i * 26}ms` }}
              >
                {char === ' ' ? ' ' : char}
              </span>
            ))}
          </h1>
          <p className={styles.titleTagline}>{monument.tagline}</p>
        </div>
      )}

      {/* ── Skip ──────────────────────────────────────────────── */}
      <button
        className={styles.skip}
        onClick={() => { navigate(`/monument/${monument.id}`); onDone() }}
      >
        Skip
      </button>
    </div>
  )
}
