import { useState, useEffect, useRef, useCallback } from 'react'
import { monuments } from '../data/monuments'
import MonumentCard from '../components/MonumentCard'
import WorldGlobe   from '../components/WorldGlobe'
import { useCinematic } from '../context/CinematicContext'
import styles from './Catalogue.module.css'

// Split monuments so no monument appears in both columns
const LEFT  = monuments.filter((_, i) => i % 2 === 0)
const RIGHT = monuments.filter((_, i) => i % 2 !== 0)

// Only monuments with 3D models for the centre showcase
const MODEL_MONS = monuments.filter(m => m.hasModel)

const PLACEHOLDER_HINTS = [
  'Search monuments…',
  'Try "Angkor Wat"…',
  'Try "Stonehenge"…',
  'Try "Machu Picchu"…',
  'Try "Colosseum"…',
  'Try "Taj Mahal"…',
  'Try "India"…',
  'Try "Greece"…',
]

/* ── Monument cell (inside the film reel) ─────────────── */
function MonumentCell({ monument }) {
  const { trigger } = useCinematic()
  const [imgOk, setImgOk] = useState(true)

  return (
    <div
      className={styles.cell}
      onClick={() => trigger(monument)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && trigger(monument)}
      aria-label={`${monument.name}, ${monument.country}`}
    >
      {imgOk ? (
        <img
          src={monument.image}
          alt={monument.name}
          className={styles.cellImg}
          loading="eager"
          draggable="false"
          onError={() => setImgOk(false)}
        />
      ) : (
        <div className={styles.cellImgFallback} aria-hidden />
      )}
      <div className={styles.cellOverlay} />
      <div className={styles.cellInfo}>
        <span className={styles.cellCountry}>{monument.country}</span>
        <span className={styles.cellName}>{monument.name}</span>
      </div>
    </div>
  )
}

/* ── Scrolling film column ────────────────────────────── */
function FilmColumn({ monuments: mons, reverse = false }) {
  return (
    <div className={styles.column}>
      <div className={`${styles.strip} ${reverse ? styles.stripReverse : ''}`}>
        {[...mons, ...mons].map((m, i) => (
          <MonumentCell key={`${m.id}-${i}`} monument={m} />
        ))}
      </div>
    </div>
  )
}

/* ── Centre — alternating rotating 3D models ──────────── */
function CentreModels() {
  const [idx,     setIdx]     = useState(1)   // skip Taj Mahal as opener
  const [visible, setVisible] = useState(true)

  // Advance to next model every 7 s with a cross-fade
  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIdx(i => (i + 1) % MODEL_MONS.length)
        setVisible(true)
      }, 700)
    }, 7000)
    return () => clearInterval(t)
  }, [])

  const goTo = (i) => {
    if (i === idx) return
    setVisible(false)
    setTimeout(() => { setIdx(i); setVisible(true) }, 350)
  }

  const m = MODEL_MONS[idx]

  return (
    <div className={styles.centre}>

      {/* ── Rotating model ── */}
      <div className={`${styles.centreModelWrap} ${visible ? styles.centreIn : styles.centreOut}`}>
        {/* model-viewer — key forces remount so auto-rotate restarts cleanly */}
        <model-viewer
          key={m.id}
          src={m.model}
          alt={m.name}
          auto-rotate
          auto-rotate-delay="0"
          rotation-per-second="26deg"
          camera-orbit="0deg 80deg 105%"
          min-camera-orbit="auto 60deg auto"
          max-camera-orbit="auto 100deg auto"
          interaction-prompt="none"
          loading="eager"
          reveal="auto"
          style={{
            width: '100%',
            height: '100%',
            background: 'transparent',
            '--progress-bar-color': 'transparent',
            '--progress-mask': 'transparent',
          }}
        />

        {/* Bottom fade — protects the label */}
        <div className={styles.modelGrad} aria-hidden />

        {/* Monument name label */}
        <div className={styles.modelLabel}>
          <span className={styles.modelCountry}>{m.country}</span>
          <span className={styles.modelName}>{m.name}</span>
        </div>
      </div>

      {/* ── Top brand badge ── */}
      <div className={styles.centreBadge} aria-hidden>
        <span className={styles.badgeAr}>AR</span>
        <span className={styles.badgeTifact}>tifact</span>
      </div>

      {/* ── Dot navigation ── */}
      <div className={styles.centreDots}>
        {MODEL_MONS.map((mon, i) => (
          <button
            key={mon.id}
            className={`${styles.centreDot} ${i === idx ? styles.centreDotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Show ${mon.name}`}
          />
        ))}
      </div>
    </div>
  )
}

/* ── Main Catalogue page ──────────────────────────────── */
export default function Catalogue() {
  const { trigger } = useCinematic()
  const [query, setQuery]           = useState('')
  const [hintIdx, setHintIdx]       = useState(0)
  const [showResults, setShowResults] = useState(false)
  const inputRef  = useRef(null)
  const browseRef = useRef(null)
  const globeRef  = useRef(null)

  // Cycle animated placeholder hints
  useEffect(() => {
    const t = setInterval(() => setHintIdx(i => (i + 1) % PLACEHOLDER_HINTS.length), 2800)
    return () => clearInterval(t)
  }, [])

  // Intersection observer → reveal-stagger for browse grid
  useEffect(() => {
    const el = browseRef.current?.querySelector(`.${styles.browseGrid}`)
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); obs.disconnect() } },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const quickResults = query.trim()
    ? monuments.filter(m => {
        const q = query.toLowerCase()
        return m.name.toLowerCase().includes(q) || m.country.toLowerCase().includes(q) || m.region.toLowerCase().includes(q)
      }).slice(0, 6)
    : []

  const handleSelect = useCallback((monument) => {
    setQuery('')
    setShowResults(false)
    trigger(monument)
  }, [trigger])

  const scrollToBrowse = () =>
    browseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <main className={styles.main}>

      {/* ════════════════════════════════════════════════════
          HERO — full-viewport film reel
          ════════════════════════════════════════════════════ */}
      <section className={styles.heroSection} aria-label="Explore monuments film reel">

        {/* Top bar: title left, search right */}
        <div className={styles.topBar}>
          <div className={styles.pageHead}>
            <h1 className={styles.pageTitle}>Explore Monuments</h1>
            <span className={styles.pageCount}>{monuments.length} wonders</span>
          </div>

          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M12 12L16 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>

            <input
              ref={inputRef}
              id="monument-search"
              type="search"
              className={styles.searchInput}
              value={query}
              onChange={e => { setQuery(e.target.value); setShowResults(true) }}
              onFocus={() => query && setShowResults(true)}
              onBlur={() => setTimeout(() => setShowResults(false), 160)}
              placeholder={PLACEHOLDER_HINTS[hintIdx]}
              aria-label="Search monuments"
            />

            {query && (
              <button
                className={styles.searchClear}
                onClick={() => { setQuery(''); inputRef.current?.focus() }}
                aria-label="Clear search"
              >×</button>
            )}

            {/* Dropdown results */}
            {showResults && query.trim() && (
              <div className={styles.results} role="listbox">
                {quickResults.length > 0 ? quickResults.map(m => (
                  <button
                    key={m.id}
                    className={styles.resultItem}
                    onMouseDown={() => handleSelect(m)}
                    role="option"
                    aria-selected="false"
                  >
                    <img
                      src={m.image}
                      alt=""
                      className={styles.resultThumb}
                      loading="eager"
                      onError={e => { e.currentTarget.style.opacity = '0' }}
                    />
                    <div className={styles.resultText}>
                      <span className={styles.resultName}>{m.name}</span>
                      <span className={styles.resultCountry}>{m.country}</span>
                    </div>
                    <span className={styles.resultArrow} aria-hidden>→</span>
                  </button>
                )) : (
                  <p className={styles.noResults}>No monuments found for "{query}"</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── Three-column film reel ── */}
        <div className={styles.wheel}>
          <FilmColumn monuments={LEFT} />
          <CentreModels />
          <FilmColumn monuments={RIGHT} reverse />
        </div>

        {/* ── Scroll invitation — smooth chevron animation ── */}
        <button className={styles.scrollHint} onClick={scrollToBrowse} aria-label="Browse all monuments">
          <span className={styles.scrollLabel}>Browse all monuments</span>
          <div className={styles.scrollChevrons}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M4 8L11 15L18 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>

        {/* Bottom gradient that bleeds into the browse section */}
        <div className={styles.reelBottomBleed} aria-hidden />
      </section>

      {/* ════════════════════════════════════════════════════
          BROWSE — scrollable monument grid
          ════════════════════════════════════════════════════ */}
      <section ref={browseRef} className={styles.browseSection} aria-label="All monuments">

        <div className={styles.browseHeader}>
          <div className={styles.browseRule} />
          <div className={styles.browseHeadText}>
            <p className={styles.browseEyebrow}>All Monuments</p>
            <h2 className={styles.browseTitle}>13 Wonders of the World</h2>
            <p className={styles.browseSub}>Each one waiting to land in your living room.</p>
          </div>
        </div>

        <div className={`${styles.browseGrid} reveal-stagger`}>
          {monuments.map((m, i) => (
            <MonumentCard key={m.id} monument={m} index={i} />
          ))}
        </div>

      </section>

      {/* ════════════════════════════════════════════════════
          GLOBE — interactive 3D world map
          ════════════════════════════════════════════════════ */}
      <div ref={globeRef}>
        <WorldGlobe />
      </div>

    </main>
  )
}
