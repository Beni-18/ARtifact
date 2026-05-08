import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import LandingChibis    from '../components/LandingChibis'
import StorySection     from '../components/StorySection'
import MonumentTimeline from '../components/MonumentTimeline'
import styles from './Landing.module.css'

const MONUMENTS_CYCLE = ['Taj Mahal', 'Colosseum', 'Angkor Wat', 'Machu Picchu', 'Stonehenge']

const MARQUEE_BASE = [
  'Taj Mahal', '·', 'Colosseum', '·', 'Angkor Wat', '·', 'Konark Sun Temple', '·',
  'Machu Picchu', '·', 'Parthenon', '·', 'Chichen Itza', '·', 'Stonehenge', '·',
  'Great Wall of China', '·', 'Hagia Sophia', '·',
]
const MARQUEE_ITEMS = [...MARQUEE_BASE, ...MARQUEE_BASE]

// Wikimedia hero collage images
const wm = (f) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=1920`

const BG_IMAGES = [
  wm('Machu_Picchu,_Perú,_2015-07-30,_DD_60.JPG'),
  wm('Taj_Mahal_(Edited).jpeg'),
  wm('Colosseum_in_Rome-April_2007-1-_copie_2B.jpg'),
  wm('Angkor_Wat,_Camboya,_2013-08-15,_DD_032.JPG'),
  wm('Stonehenge_2014_HDR.jpg'),
]

export default function Landing() {
  const bgWrapperRef = useRef(null)
  const [loaded,   setLoaded]   = useState(false)
  const [wordIdx,  setWordIdx]  = useState(0)
  const [fading,   setFading]   = useState(false)
  const [bgIdx,    setBgIdx]    = useState(0)
  const [bgFading, setBgFading] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(t)
  }, [])

  // Parallax on hero background
  useEffect(() => {
    const el = bgWrapperRef.current
    if (!el) return
    const onScroll = () => {
      el.style.transform = `translateY(${window.scrollY * 0.38}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cycle monument names
  useEffect(() => {
    const id = setInterval(() => {
      setFading(true)
      setTimeout(() => { setWordIdx(i => (i + 1) % MONUMENTS_CYCLE.length); setFading(false) }, 380)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  // Cycle background photos with crossfade
  useEffect(() => {
    const id = setInterval(() => {
      setBgFading(true)
      setTimeout(() => {
        setBgIdx(i => (i + 1) % BG_IMAGES.length)
        setBgFading(false)
      }, 1800)
    }, 7000)
    return () => clearInterval(id)
  }, [])

  const nextBgIdx = (bgIdx + 1) % BG_IMAGES.length

  return (
    <main className={styles.main}>

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className={styles.hero}>

        {/* Collage background — two layers crossfading */}
        <div ref={bgWrapperRef} className={styles.bgWrapper}>
          <div
            className={styles.bgLayer}
            style={{
              backgroundImage: `url(${BG_IMAGES[bgIdx]})`,
              opacity: bgFading ? 0 : 1,
            }}
          />
          <div
            className={styles.bgLayer}
            style={{
              backgroundImage: `url(${BG_IMAGES[nextBgIdx]})`,
              opacity: bgFading ? 1 : 0,
            }}
          />
        </div>

        {/* Overlays */}
        <div className={styles.overlay} />
        <div className={styles.overlayGrain} />
        <div className={styles.overlayVignette} />

        {/* Content */}
        <div className={`${styles.content} ${loaded ? styles.contentVisible : ''}`}>
          <p className={styles.eyebrow}>
            <span className={`t-caption ${styles.eyebrowLabel}`}>Now placing</span>
            <span className={`${styles.cycleWord} ${fading ? styles.cycleFade : ''}`}>
              {MONUMENTS_CYCLE[wordIdx]}
            </span>
            <span className={`t-caption ${styles.eyebrowLabel}`}>in your world</span>
          </p>

          <h1 className={`t-hero ${styles.title}`}>
            <span className={styles.titleAR}>AR</span>tifact
          </h1>

          <p className={styles.tagline}>
            Place the world's greatest monuments<br />in your living room.
          </p>

          <div className={styles.ctaGroup}>
            <Link to="/catalogue" className={styles.cta}>
              Explore Monuments
              <span className={styles.arrow} aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={`${styles.scrollHint} ${loaded ? styles.scrollHintVisible : ''}`}>
          <div className={styles.scrollLine} />
          <span className="t-caption" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.15em' }}>Scroll</span>
        </div>

        {/* Image credit dots */}
        <div className={styles.bgDots} aria-hidden>
          {BG_IMAGES.map((_, i) => (
            <span
              key={i}
              className={`${styles.bgDot} ${i === bgIdx ? styles.bgDotActive : ''}`}
            />
          ))}
        </div>
      </section>

      {/* ── Marquee ticker ────────────────────────────────── */}
      <div className={styles.marqueeWrap} aria-hidden>
        <div className={styles.marqueeTrack}>
          {MARQUEE_ITEMS.map((item, i) => (
            <span key={i} className={item === '·' ? styles.marqueeDot : styles.marqueeItem}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Proposition strip ──────────────────────────────── */}
      <section className={styles.strip}>
        <div className="container">
          <div className={`${styles.stripInner} reveal-stagger`}>
            <div className={styles.stat}>
              <span className={styles.statNum}>13+</span>
              <span className="t-caption">World Monuments</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>AR</span>
              <span className="t-caption">No App Required</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>3D</span>
              <span className="t-caption">Place in Your Space</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>∞</span>
              <span className="t-caption">Possibilities</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Cinematic story section ────────────────────────── */}
      <StorySection />

      {/* ── Chibi characters ───────────────────────────────── */}
      <LandingChibis />

      {/* ── Horizontal monument timeline ───────────────────── */}
      <MonumentTimeline />

    </main>
  )
}
