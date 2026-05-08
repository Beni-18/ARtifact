import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMonument } from '../data/monuments'
import styles from './ARViewer.module.css'

export default function ARViewer() {
  const { id } = useParams()
  const navigate = useNavigate()
  const monument = getMonument(id)

  const viewerRef  = useRef(null)
  const [loading, setLoading]       = useState(true)
  const [progress, setProgress]     = useState(0)
  const [modelError, setModelError] = useState(false)
  const [debug, setDebug]           = useState('')
  const [arActive, setArActive]     = useState(false)
  const [tip, setTip]               = useState(0)

  const TIPS = [
    'Point your camera at a flat surface',
    'Move slowly to scan the environment',
    'Tap the surface to place the monument',
    'Pinch to resize · Drag to rotate',
  ]

  // Redirect if unknown monument
  useEffect(() => {
    if (!monument) navigate('/catalogue', { replace: true })
  }, [monument, navigate])

  // Cycle tips
  useEffect(() => {
    const id = setInterval(() => setTip(t => (t + 1) % TIPS.length), 3500)
    return () => clearInterval(id)
  }, [])

  // Listen to model-viewer AR events
  useEffect(() => {
    const el = viewerRef.current
    if (!el) return
    const onArStart  = () => setArActive(true)
    const onArStatus = (e) => {
      if (e.detail?.status === 'failed') setArActive(false)
    }
    const onLoad     = () => setLoading(false)
    const onError    = (e) => {
      console.error('AR Model error:', e)
      setModelError(true)
      setLoading(false)
      setDebug(`Error: ${e.detail?.type || 'Unknown'}`)
    }

    el.addEventListener('ar-status', onArStatus)
    el.addEventListener('ar-tracking', onArStart)
    el.addEventListener('load', onLoad)
    el.addEventListener('error', onError)
    el.addEventListener('progress', (e) => {
      setProgress(Math.round(e.detail.totalProgress * 100))
    })
    return () => {
      el.removeEventListener('ar-status', onArStatus)
      el.removeEventListener('ar-tracking', onArStart)
      el.removeEventListener('load', onLoad)
      el.removeEventListener('error', onError)
    }
  }, [])

  if (!monument) return null

  return (
    <div className={styles.root}>

      {/* ── Top bar ──────────────────────────────────────── */}
      <header className={styles.topBar}>
        <button
          className={styles.backBtn}
          onClick={() => navigate(`/monument/${monument.id}`)}
          aria-label="Back to monument"
        >
          <svg viewBox="0 0 24 24" fill="none" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Back</span>
        </button>

        <div className={styles.topTitle}>
          <span className={styles.topLabel}>AR Viewer</span>
          <span className={styles.topName}>{monument.name}</span>
        </div>

        <div className={styles.topBadge}>
          <span className={styles.badgeDot} aria-hidden />
          3D
        </div>
      </header>

      {/* ── model-viewer ─────────────────────────────────── */}
      <div className={styles.viewerContainer}>
        {monument.hasModel && !modelError ? (
          <model-viewer
            ref={viewerRef}
            src={window.location.origin + monument.model}
            ios-src={window.location.origin + monument.modelIos}
            alt={`3D model of ${monument.name}`}
            ar
            ar-modes="webxr scene-viewer quick-look"
            ar-scale="auto"
            ar-placement="floor"
            camera-controls
            touch-action="none"
            auto-rotate
            shadow-intensity="1"
            exposure="1"
            camera-orbit="0deg 75deg 105%"
            style={{ width: '100%', height: '100%', background: 'transparent' }}
          >
            {/* Custom AR button rendered inside model-viewer's shadow DOM slot */}
            <button slot="ar-button" className={styles.arButton}>
              <svg viewBox="0 0 24 24" fill="none" width="22" height="22" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M3 7l9 5m0 0l9-5m-9 5v10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
              </svg>
              Place in Your Space
            </button>
          </model-viewer>
        ) : (
          <div className={styles.errorState}>
            <div className={styles.errorIcon} aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M3 7l9 5m0 0l9-5m-9 5v10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className={styles.errorTitle}>Model not available</h2>
            <p className={styles.errorMsg}>
              The 3D model for {monument.name} hasn't been added yet.<br />
              Drop the GLB file into <code>public/models/{monument.id}.glb</code>
            </p>
            <button
              className={styles.errorBtn}
              onClick={() => navigate(`/monument/${monument.id}`)}
            >
              Back to Detail
            </button>
          </div>
        )}
      </div>

      {/* ── Loading overlay ───────────────────────────────── */}
      {loading && !modelError && (
        <div className={styles.loadingOverlay}>
          <div className={styles.loadingInner}>
            <div className={styles.breatheRing}>
              <div className={styles.breatheCore} />
            </div>
            <p className={styles.loadingName}>{monument.name}</p>
            <p className={styles.loadingLabel}>Loading 3D model: {progress}%</p>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${progress}%` }} />
            </div>
            {debug && <p style={{ color: 'var(--accent)', fontSize: '0.7rem', marginTop: '1rem' }}>{debug}</p>}
          </div>
        </div>
      )}

      {/* ── Bottom tip bar ────────────────────────────────── */}
      {!loading && !modelError && !arActive && (
        <div className={styles.tipBar}>
          <div className={styles.tipIcon} aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 8v4m0 4h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <p key={tip} className={styles.tipText}>{TIPS[tip]}</p>
        </div>
      )}

      {/* ── Ambient glow ─────────────────────────────────── */}
      <div className={styles.glowBl} aria-hidden />
      <div className={styles.glowTr} aria-hidden />
    </div>
  )
}
