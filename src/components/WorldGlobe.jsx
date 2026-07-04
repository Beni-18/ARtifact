import { useEffect, useRef, useState, useCallback } from 'react'
import Globe from 'globe.gl'
import { getMonument } from '../data/monuments'
import { useCinematic } from '../context/CinematicContext'
import styles from './WorldGlobe.module.css'

/* ── Monument pin data ────────────────────────────────── */
const PINS = [
  { id: 'taj-mahal',         name: 'Taj Mahal',            country: 'India',          lat: 27.1751,  lng: 78.0421,   desc: 'A breathtaking ivory-white marble mausoleum built by Mughal emperor Shah Jahan. Completed in 1653 — one of the greatest testaments to love ever constructed.' },
  { id: 'colosseum',         name: 'Colosseum',            country: 'Italy',           lat: 41.8902,  lng: 12.4922,   desc: "Rome's iconic amphitheatre once held 80,000 spectators. Built between 70–80 AD, it pioneered the stadium architecture the world still uses today." },
  { id: 'angkor-wat',        name: 'Angkor Wat',           country: 'Cambodia',        lat: 13.4125,  lng: 103.8670,  desc: "The world's largest religious monument — 400 acres of Khmer temple. Swallowed by jungle for centuries, rediscovered as a wonder of human ambition." },
  { id: 'machu-picchu',      name: 'Machu Picchu',         country: 'Peru',            lat: -13.1631, lng: -72.5450,  desc: 'The "Lost City of the Incas" at 2,430m in the Andes. Built around 1450 with perfectly fitted stonework — no mortar, no modern tools, no explanation.' },
  { id: 'stonehenge',        name: 'Stonehenge',           country: 'United Kingdom',  lat: 51.1789,  lng: -1.8262,   desc: "A prehistoric stone circle from 3000 BC, aligned precisely with solstice sunrises. Its true purpose remains one of history's greatest mysteries." },
  { id: 'great-wall',        name: 'Great Wall of China',  country: 'China',           lat: 40.4319,  lng: 116.5704,  desc: "Stretching 21,196 km across China — built and rebuilt over two millennia. A 2,000-year chronicle of empire, labour, and survival." },
  { id: 'chichen-itza',      name: 'Chichen Itza',         country: 'Mexico',          lat: 20.6843,  lng: -88.5678,  desc: 'El Castillo is a giant astronomical calendar with 365 steps. Each equinox, sunlight creates a feathered serpent descending the stairs.' },
  { id: 'parthenon',         name: 'Parthenon',            country: 'Greece',          lat: 37.9715,  lng: 23.7267,   desc: 'The crown of Classical Greek architecture atop the Acropolis. Its columns appear straight through subtle mathematical curves — an optical illusion in marble.' },
  { id: 'hagia-sophia',      name: 'Hagia Sophia',         country: 'Turkey',          lat: 41.0086,  lng: 28.9802,   desc: "For 916 years the world's largest cathedral. Its 55m dome still baffles engineers — it appears to float without visible support." },
  { id: 'eiffel-tower',      name: 'Eiffel Tower',         country: 'France',          lat: 48.8584,  lng: 2.2945,    desc: 'Parisians called it "metal asparagus" in 1889. Eiffel saved it from demolition by turning the top into a radio tower. Now France\'s most visited monument.' },
  { id: 'konark-sun-temple', name: 'Konark Sun Temple',    country: 'India',           lat: 19.8876,  lng: 86.0945,   desc: 'A stone chariot for the Sun God Surya with 24 wheels that function as precise sundials. Portuguese sailors called it the Black Pagoda.' },
  { id: 'india-gate',        name: 'India Gate',           country: 'India',           lat: 28.6129,  lng: 77.2295,   desc: 'A 42-metre triumphal arch for 70,000 Indian soldiers who died in WWI. Over 82,000 names inscribed in stone — men who fought for an empire not their own.' },
  { id: 'st-giles',          name: "St Giles' Cathedral",  country: 'Scotland',        lat: 55.9495,  lng: -3.1908,   desc: "Edinburgh's High Kirk — 900 years old, witness to the Scottish Reformation. Its crown steeple guided sailors up the Firth of Forth before modern navigation." },
]

export default function WorldGlobe() {
  const mountRef    = useRef(null)
  const globeRef    = useRef(null)
  const roRef       = useRef(null)   // ResizeObserver
  const { trigger } = useCinematic()
  const [selected, setSelected] = useState(null)

  /* ── Globe factory — called once container has real size ── */
  const initGlobe = useCallback(() => {
    const mount = mountRef.current
    if (!mount || globeRef.current) return

    const rect = mount.getBoundingClientRect()
    const w = rect.width  || mount.offsetWidth
    const h = rect.height || mount.offsetHeight
    if (w === 0 || h === 0) return  // container not measured yet

    /* Disconnect the observer — we only need to init once */
    roRef.current?.disconnect()

    const g = Globe()
      .width(w)
      .height(h)
      .backgroundColor('rgba(0,0,0,0)')

      // Earth textures
      .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
      .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')

      // Brand atmosphere glow
      .showAtmosphere(true)
      .atmosphereColor('rgba(196, 98, 45, 0.60)')
      .atmosphereAltitude(0.14)

      // ── Monument pins ──────────────────────────────────
      .pointsData(PINS)
      .pointLat('lat')
      .pointLng('lng')
      .pointAltitude(0.018)
      .pointRadius(0.5)
      .pointColor(() => '#C4622D')
      .pointResolution(24)
      .pointsMerge(false)
      .onPointHover((pin) => {
        mount.style.cursor = pin ? 'pointer' : 'grab'
      })

      // ── Pulsing rings on every pin ─────────────────────
      .ringsData(PINS)
      .ringLat('lat')
      .ringLng('lng')
      .ringColor(() => 'rgba(196, 98, 45, 0.35)')
      .ringMaxRadius(3.5)
      .ringPropagationSpeed(1.8)
      .ringRepeatPeriod(1400)
      .ringAltitude(0.002)

      (mount)

    /* ── Controls ─────────────────────────────────────── */
    const ctrl = g.controls()
    ctrl.autoRotate      = true
    ctrl.autoRotateSpeed = 0.45
    ctrl.enableZoom      = false
    ctrl.enablePan       = false
    ctrl.enableDamping   = true
    ctrl.dampingFactor   = 0.12

    const pauseRotate  = () => { ctrl.autoRotate = false }
    const resumeRotate = () => { setTimeout(() => { ctrl.autoRotate = true }, 2200) }
    mount.addEventListener('mousedown',  pauseRotate)
    mount.addEventListener('touchstart', pauseRotate, { passive: true })
    mount.addEventListener('mouseup',    resumeRotate)
    mount.addEventListener('touchend',   resumeRotate)

    globeRef.current = g

    /* ── Register click handler using functional state update
       so it never captures a stale `selected` value ──────── */
    g.onPointClick((pin) => {
      setSelected(prev => {
        const same = prev?.id === pin.id
        if (!same) {
          g.pointOfView({ lat: pin.lat, lng: pin.lng, altitude: 1.5 }, 900)
        }
        return same ? null : pin
      })
    })

    /* ── Resize ───────────────────────────────────────── */
    const onResize = () => {
      if (!mount) return
      g.width(mount.clientWidth)
      g.height(mount.clientHeight)
    }
    window.addEventListener('resize', onResize)
    // store cleanup on the ref so the effect return can reach it
    g._cleanup = () => {
      window.removeEventListener('resize', onResize)
      mount.removeEventListener('mousedown',  pauseRotate)
      mount.removeEventListener('touchstart', pauseRotate)
      mount.removeEventListener('mouseup',    resumeRotate)
      mount.removeEventListener('touchend',   resumeRotate)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    /* Try immediately — works when container is already laid out */
    initGlobe()

    /* Fallback: watch for first non-zero size (e.g. inside hidden tabs) */
    if (!globeRef.current) {
      const ro = new ResizeObserver(() => initGlobe())
      ro.observe(mount)
      roRef.current = ro
    }

    return () => {
      roRef.current?.disconnect()
      globeRef.current?._cleanup?.()
      if (mount) mount.innerHTML = ''
      globeRef.current = null
    }
  }, [initGlobe])

  const handleExplore = () => {
    if (!selected) return
    const monument = getMonument(selected.id)
    if (monument) trigger(monument)
  }

  const selectedMonument = selected ? getMonument(selected.id) : null

  return (
    <div className={styles.root} id="globe-section">

      {/* Section header */}
      <div className={styles.header}>
        <p className={styles.eyebrow}>World Wonders</p>
        <h2 className={styles.heading}>Monuments Across the Globe</h2>
        <p className={styles.sub}>Spin the Earth · Click a glowing pin to discover</p>
      </div>

      {/* Globe + popup */}
      <div className={styles.globeWrap}>
        <div ref={mountRef} className={styles.canvas} />

        {/* Info popup — key forces remount + re-animation on each new pin */}
        {selected && selectedMonument && (
          <div className={styles.popup} key={selected.id}>
            <button
              className={styles.popupClose}
              onClick={() => setSelected(null)}
              aria-label="Close"
            >×</button>

            <div className={styles.popupImgWrap}>
              <img
                src={selectedMonument.image}
                alt={selected.name}
                className={styles.popupImg}
                loading="eager"
              />
              <div className={styles.popupImgOverlay} />
            </div>

            <div className={styles.popupBody}>
              <p className={styles.popupEyebrow}>{selected.country}</p>
              <h3 className={styles.popupName}>{selected.name}</h3>
              <p className={styles.popupMeta}>{selectedMonument.era} · {selectedMonument.type}</p>
              <p className={styles.popupDesc}>{selected.desc}</p>
              <button className={styles.popupCta} onClick={handleExplore}>
                Explore in AR <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        )}

        {/* Bottom legend */}
        <div className={styles.legend} aria-hidden>
          <span className={styles.legendDot} />
          <span className={styles.legendLabel}>
            {selected
              ? `${selected.name} — click to explore`
              : 'Click an orange pin to discover a monument'}
          </span>
        </div>
      </div>
    </div>
  )
}
