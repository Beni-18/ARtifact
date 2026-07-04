import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { monuments, getMonument } from '../data/monuments'
import { useZoomTransition } from '../context/TransitionContext'
import { useCinematic } from '../context/CinematicContext'
import MonumentCharacter  from '../components/MonumentCharacter'
import styles from './Detail.module.css'

/* ── Horizontal photo gallery ──────────────────────────── */
function Gallery({ images, name }) {
  const [active, setActive] = useState(null)  // lightbox

  return (
    <>
      <div className={styles.gallery}>
        <div className={styles.galleryTrack}>
          {images.map((src, i) => (
            <button
              key={i}
              className={styles.galleryThumb}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${name}`}
            >
              <img
                src={src}
                alt={`${name} — view ${i + 1}`}
                className={styles.galleryImg}
                loading={i === 0 ? 'eager' : 'lazy'}
                onError={e => { e.currentTarget.parentElement.style.display = 'none' }}
              />
              <div className={styles.galleryOverlay} aria-hidden />
              <span className={styles.galleryExpand} aria-hidden>⤢</span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className={styles.lightbox}
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal
          aria-label="Image lightbox"
        >
          <button className={styles.lightboxClose} onClick={() => setActive(null)} aria-label="Close">×</button>
          <button
            className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
            onClick={e => { e.stopPropagation(); setActive(i => (i - 1 + images.length) % images.length) }}
            aria-label="Previous image"
          >‹</button>
          <img
            src={images[active]}
            alt={`${name} — view ${active + 1}`}
            className={styles.lightboxImg}
            onClick={e => e.stopPropagation()}
          />
          <button
            className={`${styles.lightboxNav} ${styles.lightboxNext}`}
            onClick={e => { e.stopPropagation(); setActive(i => (i + 1) % images.length) }}
            aria-label="Next image"
          >›</button>
          <span className={styles.lightboxCount}>{active + 1} / {images.length}</span>
        </div>
      )}
    </>
  )
}

/* ── Discover more strip ───────────────────────────────── */
function DiscoverMore({ currentId }) {
  const { trigger } = useCinematic()
  const others = monuments.filter(m => m.id !== currentId).slice(0, 6)

  return (
    <section className={styles.discoverSection}>
      <p className={styles.discoverEyebrow}>Discover More</p>
      <h2 className={styles.discoverHeading}>More Wonders</h2>
      <div className={styles.discoverTrack}>
        {others.map(m => (
          <button
            key={m.id}
            className={styles.discoverCard}
            onClick={() => trigger(m)}
            aria-label={`Explore ${m.name}`}
          >
            <img
              src={m.image}
              alt={m.name}
              className={styles.discoverImg}
              loading="lazy"
              onError={e => { e.currentTarget.style.opacity = '0' }}
            />
            <div className={styles.discoverGrad} aria-hidden />
            <div className={styles.discoverInfo}>
              <span className={styles.discoverCountry}>{m.country}</span>
              <span className={styles.discoverName}>{m.name}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

/* ── Main Detail page ──────────────────────────────────── */
export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const monument = getMonument(id)
  const { startTransition } = useZoomTransition()

  const bgRef      = useRef(null)
  const viewerRef  = useRef(null)
  const arBtnRef   = useRef(null)
  const [modelLoaded, setModelLoaded] = useState(false)
  const [modelError, setModelError]   = useState(false)
  const [progress, setProgress]       = useState(0)

  // Redirect if unknown monument
  useEffect(() => {
    if (!monument) navigate('/catalogue', { replace: true })
  }, [monument, navigate])

  // Hero parallax
  useEffect(() => {
    const el = bgRef.current
    if (!el) return
    const onScroll = () => {
      el.style.transform = `translateY(${window.scrollY * 0.35}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // model-viewer DOM events (not React synthetic)
  useEffect(() => {
    const el = viewerRef.current
    if (!el) return
    const onLoad  = () => setModelLoaded(true)
    const onErr   = () => setModelError(true)
    const onProg  = (e) => setProgress(Math.round((e.detail?.totalProgress ?? 0) * 100))
    el.addEventListener('load', onLoad)
    el.addEventListener('error', onErr)
    el.addEventListener('progress', onProg)
    return () => {
      el.removeEventListener('load', onLoad)
      el.removeEventListener('error', onErr)
      el.removeEventListener('progress', onProg)
    }
  }, [monument])

  const handleARClick = (e) => {
    e.preventDefault()
    const rect = arBtnRef.current?.getBoundingClientRect()
    if (rect) {
      startTransition(monument.image, rect, `/monument/${monument.id}/ar`)
    } else {
      navigate(`/monument/${monument.id}/ar`)
    }
  }

  if (!monument) return null

  const showModel = monument.hasModel && !modelError

  return (
    <main className={styles.main}>

      {/* ════════════════════════════════════════════════════
          HERO — full-viewport monument image
          ════════════════════════════════════════════════════ */}
      <section className={styles.hero}>
        <div className={styles.heroBg} ref={bgRef}>
          <img src={monument.image} alt={monument.name} className={styles.heroBgImg} />
        </div>
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <div className={styles.heroMeta}>
            <span className={styles.heroMetaChip}>{monument.country}</span>
            <span className={styles.heroMetaChip}>{monument.era}</span>
            <span className={styles.heroMetaChip}>{monument.type}</span>
          </div>
          <h1 className={`t-hero ${styles.heroTitle}`}>{monument.name}</h1>
          <p className={styles.heroTagline}>{monument.tagline}</p>
        </div>

        {/* Scroll cue */}
        <div className={styles.scrollCue} aria-hidden>
          <div className={styles.scrollLine} />
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Scroll</span>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          GALLERY — horizontal image strip
          ════════════════════════════════════════════════════ */}
      {monument.images && monument.images.length > 1 && (
        <Gallery images={monument.images} name={monument.name} />
      )}

      {/* ════════════════════════════════════════════════════
          BODY — dark two-column layout
          ════════════════════════════════════════════════════ */}
      <div className={styles.body}>
        <div className="container">
          <div className={styles.grid}>

            {/* ── Left column ── */}
            <div className={styles.left}>

              {/* Era timestamp */}
              <div className={styles.eraLine}>
                <span className={styles.eraDot} aria-hidden />
                <span className={styles.eraText}>{monument.year} · {monument.region}</span>
              </div>

              {/* Section label + name */}
              <p className={styles.sectionEyebrow}>About</p>
              <h2 className={styles.sectionHeading}>{monument.name}</h2>

              {/* Tagline pull quote */}
              <blockquote className={styles.pullQuote}>
                <span className={styles.pullQuoteMark} aria-hidden>"</span>
                {monument.tagline}
              </blockquote>

              {/* Facts */}
              <ol className={styles.facts}>
                {monument.facts.map((fact, i) => (
                  <li key={i} className={`${styles.fact} reveal`} style={{ transitionDelay: `${i * 70}ms` }}>
                    <span className={styles.factNum}>0{i + 1}</span>
                    <p className={styles.factText}>{fact}</p>
                  </li>
                ))}
              </ol>

              {/* Stats row */}
              <div className={`${styles.stats} reveal`}>
                {monument.year && (
                  <div className={styles.stat}>
                    <span className={styles.statVal}>{monument.year}</span>
                    <span className={styles.statLabel}>Year Built</span>
                  </div>
                )}
                {monument.coordinates && (
                  <div className={styles.stat}>
                    <span className={styles.statVal}>{monument.coordinates[0].toFixed(1)}°</span>
                    <span className={styles.statLabel}>Latitude</span>
                  </div>
                )}
                <div className={styles.stat}>
                  <span className={styles.statVal}>{monument.type}</span>
                  <span className={styles.statLabel}>Type</span>
                </div>
              </div>

              {/* Guide card */}
              <div className={`${styles.guideCard} reveal`}>
                <div className={styles.guideCardHeader}>
                  <span className={styles.guideLabel}>Your Guide</span>
                  <span className={styles.guideHint}>Click to hear their story</span>
                </div>
                <div className={styles.guideCardBody}>
                  <MonumentCharacter monumentId={monument.id} />
                </div>
              </div>

              {/* AR CTA */}
              <a
                href={`/monument/${monument.id}/ar`}
                ref={arBtnRef}
                onClick={handleARClick}
                className={`${styles.arCta} reveal`}
              >
                <span className={styles.arCtaIcon} aria-hidden>
                  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
                    <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                    <path d="M3 7l9 5m0 0l9-5m-9 5v10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                  </svg>
                </span>
                View in AR
                <span className={styles.arCtaArrow} aria-hidden>→</span>
              </a>
            </div>

            {/* ── Right column — 3D viewer ── */}
            <div className={styles.right}>
              <div className={`${styles.viewerWrap} reveal`}>

                {showModel ? (
                  <>
                    <model-viewer
                      ref={viewerRef}
                      src={monument.model}
                      ios-src={monument.modelIos}
                      alt={`3D model of ${monument.name}`}
                      camera-controls=""
                      auto-rotate=""
                      auto-rotate-delay="0"
                      rotation-per-second="22deg"
                      shadow-intensity="0.6"
                      shadow-softness="0.9"
                      environment-image="neutral"
                      exposure="0.9"
                      style={{ width: '100%', height: '100%', background: 'transparent', '--progress-bar-color': 'transparent', '--progress-mask': 'transparent' }}
                    />
                    {!modelLoaded && (
                      <div className={styles.viewerLoader}>
                        <div className={styles.loaderRing} />
                        <div className={styles.progressBar}>
                          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                        </div>
                        <span style={{ marginTop: '0.75rem', fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>
                          {progress > 0 ? `Loading — ${progress}%` : 'Loading model…'}
                        </span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className={styles.viewerFallback}>
                    <img src={monument.image} alt={monument.name} className={styles.fallbackImg} />
                    <div className={styles.fallbackMsg}>
                      <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                        3D model coming soon
                      </span>
                    </div>
                  </div>
                )}

                {/* Viewer label */}
                <div className={styles.viewerLabel}>
                  <span>Drag to rotate · Scroll to zoom</span>
                </div>

                {/* Corner accents */}
                <div className={styles.cornerTL} aria-hidden />
                <div className={styles.cornerBR} aria-hidden />
              </div>

              {/* Monument name below viewer */}
              <div className={styles.viewerCaption}>
                <span className={styles.viewerCaptionEra}>{monument.year}</span>
                <span className={styles.viewerCaptionName}>{monument.name}</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          DISCOVER MORE
          ════════════════════════════════════════════════════ */}
      <DiscoverMore currentId={monument.id} />

    </main>
  )
}
