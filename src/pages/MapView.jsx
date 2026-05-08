import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { monuments } from '../data/monuments'
import { FLAG_MAP } from '../components/ChibiCharacter'
import L from 'leaflet'
import styles from './MapView.module.css'

// Terracotta pin marker with flag emoji
function makeMarker(flag, active = false) {
  return L.divIcon({
    className: '',
    html: `
      <div class="map-pin ${active ? 'map-pin--active' : ''}">
        <span class="map-pin__flag">${flag || '📍'}</span>
      </div>`,
    iconSize: [44, 52],
    iconAnchor: [22, 52],
    popupAnchor: [0, -54],
  })
}

function MapFlyTo({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    if (center) map.flyTo(center, zoom, { duration: 1.4, easeLinearity: 0.25 })
  }, [center, zoom, map])
  return null
}

export default function MapView() {
  const [active, setActive] = useState(null)

  const select = (m) => setActive(prev => prev?.id === m.id ? null : m)

  return (
    <main className={styles.main}>

      {/* ── Header ────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className="container">
          <p className="t-caption" style={{ color: 'var(--accent)', marginBottom: '0.4rem' }}>Global Heritage</p>
          <h1 className="t-heading">World Map</h1>
        </div>
      </header>

      <div className={styles.layout}>

        {/* ── Sidebar list ──────────────────────────────────── */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHead}>
            <span className="t-caption">{monuments.length} monuments</span>
          </div>
          <div className={styles.list}>
            {monuments.map(m => (
              <button
                key={m.id}
                className={`${styles.listItem} ${active?.id === m.id ? styles.listItemActive : ''}`}
                onClick={() => select(m)}
              >
                <span className={styles.listFlag}>{FLAG_MAP[m.id] || '🌍'}</span>
                <div className={styles.listText}>
                  <p className={styles.listName}>{m.name}</p>
                  <p className={styles.listSub}>{m.country} · {m.era}</p>
                </div>
                <span className={styles.listArrow} aria-hidden>›</span>
              </button>
            ))}
          </div>
        </aside>

        {/* ── Map ──────────────────────────────────────────── */}
        <div className={styles.mapWrap}>
          <MapContainer
            center={[20, 15]}
            zoom={2}
            className={styles.map}
            scrollWheelZoom
            zoomControl={window.innerWidth > 768}
          >
            <TileLayer
              attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />

            {monuments.map(m => (
              <Marker
                key={m.id}
                position={m.coordinates}
                icon={makeMarker(FLAG_MAP[m.id], active?.id === m.id)}
                eventHandlers={{ click: () => select(m) }}
              />
            ))}

            {active && <MapFlyTo center={active.coordinates} zoom={5} />}
          </MapContainer>

          {/* ── Info card that floats over map when selected ── */}
          {active && (
            <div className={styles.infoCard} key={active.id}>
              <button className={styles.infoClose} onClick={() => setActive(null)} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" width="18" height="18"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              </button>
              <div className={styles.infoImg}>
                <img src={active.image} alt={active.name} />
                <div className={styles.infoImgOverlay} />
              </div>
              <div className={styles.infoBody}>
                <div className={styles.infoMeta}>
                  <span className="t-caption" style={{ color: 'var(--accent)' }}>{active.country}</span>
                  <span style={{ color: 'var(--border)' }}>·</span>
                  <span className="t-caption">{active.era}</span>
                </div>
                <h2 className={styles.infoName}>{active.name}</h2>
                <p className={styles.infoTagline}>{active.tagline}</p>
                <div className={styles.infoActions}>
                  <Link to={`/monument/${active.id}`} className={styles.infoBtn}>
                    History &amp; 3D
                  </Link>
                  <Link to={`/monument/${active.id}/ar`} className={styles.infoBtnAR}>
                    <svg viewBox="0 0 24 24" fill="none" width="16" height="16"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M3 7l9 5m0 0l9-5m-9 5v10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>
                    AR View
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
