import { useCallback, useEffect, useRef, useState } from 'react'
import { getMonument } from '../data/monuments'
import { useCinematic } from '../context/CinematicContext'
import styles from './MonumentTimeline.module.css'

/* Wikimedia images sometimes redirect — pre-resolve to a reliable CDN path */
const resolveImg = (url) => url ?? ''

/* ── Monument data with descriptions + quotes ──────────── */
const TIMELINE = [
  {
    id: 'stonehenge',
    year: '~3000 BC',
    culture: 'Neolithic Britain',
    imgIdx: 2,
    desc: `Nobody knows exactly why. That is the honest answer. Thousands of workers hauled 25-ton sarsen stones from 25 miles away — no wheels, no steel, no project brief on record. The leading theories involve astronomy, ancestor veneration, and a prehistoric pilgrimage site for the sick. What we know for certain: construction took 1,500 years to complete, and Stonehenge has bewildered people for 4,000 years since. Impressive, in both senses.`,
    quote: `"The past is never dead. It's not even past."`,
    quoteBy: 'William Faulkner',
  },
  {
    id: 'parthenon',
    year: '447 BC',
    culture: 'Classical Greece',
    imgIdx: 1,
    desc: `Built to look perfect by appearing slightly imperfect. Every column tilts gently inward and swells subtly at the middle — a trick called entasis — so that from a distance it reads as flawlessly straight. The ancient Greeks understood optical illusions well enough to architect around them. They also understood, apparently, that the best place for their greatest sculpture was a museum in London. The Elgin Marbles remain a sore subject.`,
    quote: `"What you leave behind is not what is engraved in stone monuments, but what is woven into the lives of others."`,
    quoteBy: 'Pericles',
  },
  {
    id: 'great-wall',
    year: '221 BC',
    culture: 'Qin Dynasty China',
    imgIdx: 2,
    desc: `It is not visible from space. This is one of history's more persistent myths — the wall is roughly the width of a highway. What is genuinely staggering is the scale on a human level: 21,000 kilometres of wall, built and rebuilt across 2,000 years by millions of conscripted workers. Estimates suggest 400,000 people died during its construction. Many are buried within the wall itself. A monument that is also, by any reasonable accounting, a tomb.`,
    quote: `"The man who moves a mountain begins by carrying away small stones."`,
    quoteBy: 'Confucius',
  },
  {
    id: 'colosseum',
    year: '70 AD',
    culture: 'Roman Empire',
    imgIdx: 3,
    desc: `Fifty thousand Romans could fill the Colosseum, find their numbered seat, and leave — all within minutes — thanks to a system of 80 numbered entrances and vaulted passageways the Romans called vomitoria. A name that captures the experience vividly. The arena floor could be flooded for naval battles. Beneath it lay elevators, cages, and trapdoors. Rome invented stadium infrastructure. The rest of us have been catching up ever since.`,
    quote: `"Give them bread and circuses and they will never revolt."`,
    quoteBy: 'Juvenal',
  },
  {
    id: 'hagia-sophia',
    year: '537 AD',
    culture: 'Byzantine Empire',
    imgIdx: 2,
    desc: `For 916 years it was the largest cathedral in the world. Then the Ottomans converted it to a mosque. Then Atatürk made it a museum in 1934. Then in 2020, Turkey converted it back to a mosque. The Hagia Sophia has outlived empires and ideologies with the calm indifference of very old architecture. Its dome — 55 metres high, floating without visible support — still leaves structural engineers mildly baffled.`,
    quote: `"Solomon, I have outdone thee."`,
    quoteBy: 'Emperor Justinian I, upon seeing the completed dome',
  },
  {
    id: 'chichen-itza',
    year: '~900 AD',
    culture: 'Maya Civilisation',
    imgIdx: 1,
    desc: `El Castillo has 91 steps on each of its four sides, plus a top platform: 365 total. On the spring and autumn equinoxes, the shadow of the balustrade creates the illusion of a feathered serpent descending the staircase — a shadow show timed to roughly 34 minutes, pinned to the day. The Maya did not accidentally build this. They were tracking celestial mechanics with an accuracy most cultures wouldn't achieve for another five centuries.`,
    quote: `"In lak'ech — I am another you."`,
    quoteBy: 'Maya greeting, carved into the ruins',
  },
  {
    id: 'angkor-wat',
    year: '1113 AD',
    culture: 'Khmer Empire',
    imgIdx: 3,
    desc: `The largest religious monument ever built by humans — larger than Vatican City, larger than any cathedral, temple, or mosque — was swallowed by the Cambodian jungle for centuries, known only to the people living beside it, until French naturalist Henri Mouhot wrote about it in 1860. The Western world behaved as though it had only just happened. Angkor Wat appears on Cambodia's national flag. No other country puts a building on its flag. This one earns it.`,
    quote: `"There is grandeur in this view of life."`,
    quoteBy: 'Charles Darwin',
  },
  {
    id: 'st-giles',
    year: '1124 AD',
    culture: 'Medieval Scotland',
    imgIdx: 2,
    desc: `Edinburgh's High Kirk has seen more drama per square foot than most cities manage per square mile. The Reformation began here, more or less — John Knox preached with the restraint of a thunderstorm, and the city was never quite the same. The distinctive crown steeple has guided sailors up the Firth of Forth for centuries. Inside, the Thistle Chapel took eight years to carve — for a room roughly the size of a large living room. Obsessive or admirable, probably both.`,
    quote: `"Here lieth a man who neither feared nor flattered any flesh."`,
    quoteBy: 'Epitaph of John Knox',
  },
  {
    id: 'konark-sun-temple',
    year: '1250 AD',
    culture: 'Eastern Ganga Dynasty',
    imgIdx: 1,
    desc: `Built as a colossal chariot for the sun god Surya — 24 intricately carved stone wheels, seven stone horses pulling it across the sky. The wheels function as sundials accurate to the minute. The temple was once coastal; the sea has since retreated. The main tower collapsed over centuries. What remains is enough to make you wonder how astonishing the whole thing must have been. The Portuguese called it the Black Pagoda and used it as a navigation landmark. From the sea, they couldn't miss it.`,
    quote: `"Even the ruins make one feel ashamed of one's ability to admire."`,
    quoteBy: 'Rabindranath Tagore, on Konark',
  },
  {
    id: 'machu-picchu',
    year: '~1450 AD',
    culture: 'Inca Empire',
    imgIdx: 3,
    desc: `At 2,430 metres above sea level, the Inca built a city of 150 buildings, fitted stone blocks without mortar so precisely that you cannot slide a piece of paper between them, and then — for reasons historians still debate — abandoned it roughly a century later. Hiram Bingham III "discovered" it in 1911, guided there by a local farmer named Melchor Arteaga. The farmer knew exactly where it was. He had lived nearby for years. History sometimes needs the footnotes read aloud.`,
    quote: `"Rise up with me against the two-faced great mountain."`,
    quoteBy: 'Pablo Neruda, Heights of Machu Picchu',
  },
  {
    id: 'taj-mahal',
    year: '1632 AD',
    culture: 'Mughal India',
    imgIdx: 2,
    desc: `Twenty-two years. Twenty thousand workers. Artisans from Persia, Turkey, and India. The result is a mausoleum — Shah Jahan's memorial to his third wife Mumtaz Mahal, who died in childbirth. The cruelest epilogue: Shah Jahan was imprisoned by his own son Aurangzeb in 1658, confined to Agra Fort across the river. From there he could see the Taj Mahal and nothing else. He spent the last eight years of his life looking at it from a distance. Rabindranath Tagore called it "a teardrop on the cheek of eternity."`,
    quote: `"A teardrop on the cheek of eternity."`,
    quoteBy: 'Rabindranath Tagore',
  },
  {
    id: 'eiffel-tower',
    year: '1889 AD',
    culture: 'Belle Époque France',
    imgIdx: 1,
    desc: `When it was built, Parisians were livid. Critics called it "a blot on Paris," "metal asparagus," and "an iron lamppost." Guy de Maupassant reportedly ate lunch at the tower's restaurant every day — not out of love, but because it was the only spot in Paris from which he could not see the Eiffel Tower. Gustave Eiffel was supposed to dismantle it after 20 years. He saved it by turning the top into a radio transmission tower. It is now France's most-visited paid monument. The critics are silent.`,
    quote: `"I ought to be jealous of the tower. She is more famous than I am."`,
    quoteBy: 'Gustave Eiffel',
  },
  {
    id: 'india-gate',
    year: '1921 AD',
    culture: 'British India',
    imgIdx: 2,
    desc: `The names of 82,000 Indian soldiers are inscribed in the stone — men who died in the First World War and the Third Anglo-Afghan War, fighting for an empire that was not their own. Designed by Edwin Lutyens, the 42-metre arch stands at the centre of Rajpath as both memorial and axis of the capital. In 1972, an eternal flame was lit nearby: Amar Jawan Jyoti, the flame of the immortal soldier. It burned for 50 years. It remains.`,
    quote: `"They shall grow not old, as we that are left grow old."`,
    quoteBy: 'Laurence Binyon, For the Fallen',
  },
]

/* ── Component ─────────────────────────────────────────── */
export default function MonumentTimeline() {
  const trackRef    = useRef(null)
  const activeRef   = useRef(0)
  const [activeIdx, setActiveIdx] = useState(0)
  const { trigger } = useCinematic()

  /* ── Scroll → active index ──────────────────────────── */
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf = null
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const idx = Math.round(track.scrollLeft / track.clientWidth)
        if (idx !== activeRef.current) {
          activeRef.current = idx
          setActiveIdx(idx)
        }
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => { track.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  /* ── Navigate to slide ──────────────────────────────── */
  const goTo = useCallback((idx) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(idx, TIMELINE.length - 1))
    track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' })
  }, [])

  /* ── Keyboard navigation ────────────────────────────── */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') goTo(activeRef.current + 1)
      if (e.key === 'ArrowLeft')  goTo(activeRef.current - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goTo])

  return (
    <section className={styles.root} aria-label="Monument timeline — scroll to explore">

      {/* Section label */}
      <div className={styles.sectionHead} aria-hidden>
        <p className={styles.eyebrow}>Through the Ages</p>
        <p className={styles.sectionSub}>A History of Wonders</p>
      </div>

      {/* Slide track */}
      <div ref={trackRef} className={styles.track}>
        {TIMELINE.map((entry, i) => {
          const monument = getMonument(entry.id)
          if (!monument) return null
          const img   = (monument.images ?? [])[entry.imgIdx] ?? monument.image
          const isActive = activeIdx === i

          return (
            <article
              key={entry.id}
              className={`${styles.slide} ${isActive ? styles.active : ''}`}
              aria-label={`${monument.name}, ${entry.year}`}
            >
              {/* Background image — Ken Burns when active */}
              <div
                className={styles.bg}
                style={{ backgroundImage: `url(${resolveImg(img)})` }}
              />
              <div className={styles.overlay} />

              {/* Main content */}
              <div className={styles.content}>

                <p className={styles.meta}>
                  <span className={styles.year}>{entry.year}</span>
                  <span className={styles.sep} aria-hidden>·</span>
                  <span className={styles.culture}>{entry.culture}</span>
                </p>

                <h2 className={styles.name}>{monument.name}</h2>
                <p className={styles.country}>{monument.country}</p>

                <p className={styles.desc}>{entry.desc}</p>

                {entry.quote && (
                  <blockquote className={styles.quote}>
                    <span className={styles.quoteText}>{entry.quote}</span>
                    <cite className={styles.quoteCite}>— {entry.quoteBy}</cite>
                  </blockquote>
                )}

                <button
                  className={styles.cta}
                  onClick={() => trigger(getMonument(entry.id))}
                  tabIndex={isActive ? 0 : -1}
                >
                  Explore in AR
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              {/* Slide counter */}
              <div className={styles.counter} aria-hidden>
                <span className={styles.counterCurrent}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.counterDivider}>/</span>
                <span className={styles.counterTotal}>{String(TIMELINE.length).padStart(2, '0')}</span>
              </div>
            </article>
          )
        })}
      </div>

      {/* Prev / Next arrows */}
      <button
        className={`${styles.arrow} ${styles.arrowLeft}  ${activeIdx === 0 ? styles.arrowHidden : ''}`}
        onClick={() => goTo(activeIdx - 1)}
        aria-label="Previous monument"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M14 17l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button
        className={`${styles.arrow} ${styles.arrowRight} ${activeIdx === TIMELINE.length - 1 ? styles.arrowHidden : ''}`}
        onClick={() => goTo(activeIdx + 1)}
        aria-label="Next monument"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M8 5l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Dot navigation */}
      <div className={styles.dots} role="tablist" aria-label="Jump to monument">
        {TIMELINE.map((entry, i) => {
          const monument = getMonument(entry.id)
          return (
            <button
              key={entry.id}
              className={`${styles.dot} ${i === activeIdx ? styles.dotActive : ''}`}
              onClick={() => goTo(i)}
              role="tab"
              aria-selected={i === activeIdx}
              aria-label={monument?.name ?? entry.id}
            />
          )
        })}
      </div>

      {/* Scroll down hint — shown when last slide reached */}
      {activeIdx === TIMELINE.length - 1 && (
        <div className={styles.scrollHint} aria-hidden>
          <span /><span /><span />
        </div>
      )}

    </section>
  )
}
