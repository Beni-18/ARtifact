import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMonument } from '../data/monuments'
import { useZoomTransition } from '../context/TransitionContext'
import MonumentCharacter  from '../components/MonumentCharacter'
import GuillotineEgg     from '../components/GuillotineEgg'
import styles from './Detail.module.css'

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
      el.style.transform = `translateY(${window.scrollY * 0.38}px)`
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

      {/* ── Marie Antoinette guillotine easter egg ─────── */}
      <GuillotineEgg monument={monument} />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} ref={bgRef}>
          <img src={monument.image} alt={monument.name} className={styles.heroBgImg} />
        </div>
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <div className={styles.heroMeta}>
            <span className="t-caption">{monument.country}</span>
            <span className={styles.dot}>·</span>
            <span className="t-caption">{monument.era}</span>
            <span className={styles.dot}>·</span>
            <span className="t-caption">{monument.type}</span>
          </div>
          <h1 className={`t-hero ${styles.heroTitle}`}>{monument.name}</h1>
          <p className={styles.heroTagline}>{monument.tagline}</p>
        </div>

        <div className={styles.scrollCue} aria-hidden>
          <div className={styles.scrollLine} />
          <span className="t-caption" style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.65rem' }}>Scroll</span>
        </div>
      </section>

      {/* ── Body ─────────────────────────────────────────── */}
      <div className={styles.body}>
        <div className="container">
          <div className={styles.grid}>

            {/* Left — facts + AR CTA */}
            <div className={styles.left}>
              <p className="t-caption reveal" style={{ color: 'var(--accent)', marginBottom: '0.5rem', letterSpacing: '0.12em' }}>
                About
              </p>
              <h2 className="t-heading reveal" style={{ marginBottom: '2.5rem' }}>
                {monument.name}
              </h2>

              <ol className={styles.facts}>
                {monument.facts.map((fact, i) => (
                  <li key={i} className={`${styles.fact} reveal`} style={{ transitionDelay: `${i * 80}ms` }}>
                    <span className={styles.factNum}>0{i + 1}</span>
                    <p className={styles.factText}>{fact}</p>
                  </li>
                ))}
              </ol>

              {/* Quick stats */}
              <div className={`${styles.stats} reveal`}>
                {monument.year && (
                  <div className={styles.stat}>
                    <span className={styles.statVal}>{monument.year}</span>
                    <span className="t-caption">Year Built</span>
                  </div>
                )}
                {monument.coordinates && (
                  <div className={styles.stat}>
                    <span className={styles.statVal}>{monument.coordinates[0].toFixed(1)}°</span>
                    <span className="t-caption">Latitude</span>
                  </div>
                )}
                <div className={styles.stat}>
                  <span className={styles.statVal}>{monument.region}</span>
                  <span className="t-caption">Region</span>
                </div>
              </div>

              {/* ── Guide card ── */}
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
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                    <path d="M3 7l9 5m0 0l9-5m-9 5v10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                  </svg>
                </span>
                View in AR
                <span className={styles.arCtaArrow} aria-hidden>→</span>
              </a>
            </div>

            {/* Right — 3D model viewer */}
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
                      rotation-per-second="25deg"
                      shadow-intensity="1"
                      shadow-softness="0.8"
                      environment-image="neutral"
                      exposure="1.1"
                      style={{ width: '100%', height: '100%', background: 'transparent' }}
                    />
                    {!modelLoaded && (
                      <div className={styles.viewerLoader}>
                        <div className={styles.loaderRing} />
                        <div className={styles.progressBar}>
                          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                        </div>
                        <span className="t-caption" style={{ marginTop: '0.75rem', color: 'var(--text-muted)' }}>
                          Loading 3D model{progress > 0 ? ` — ${progress}%` : '…'}
                        </span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className={styles.viewerFallback}>
                    <img src={monument.image} alt={monument.name} className={styles.fallbackImg} />
                    <div className={styles.fallbackMsg}>
                      <span className="t-caption">3D model coming soon</span>
                    </div>
                  </div>
                )}

                {/* Viewer label */}
                <div className={styles.viewerLabel}>
                  <span className="t-caption">Drag to rotate · Scroll to zoom</span>
                </div>

                {/* Corner accents */}
                <div className={styles.cornerTL} aria-hidden />
                <div className={styles.cornerBR} aria-hidden />
              </div>
            </div>

          </div>
        </div>
      </div>

    </main>
  )
}
