import { useState, useMemo, useEffect } from 'react'
import { monuments, regions, eras, getEraGroup } from '../data/monuments'
import MonumentCard from '../components/MonumentCard'
import styles from './Catalogue.module.css'

const ALL = 'All'

export default function Catalogue() {
  const [query,     setQuery]     = useState('')
  const [region,    setRegion]    = useState(ALL)
  const [era,       setEra]       = useState(ALL)

  // Force-reveal all scroll-reveal elements whenever filter changes
  useEffect(() => {
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => el.classList.add('revealed'))
  }, [query, region, era])

  const filtered = useMemo(() => {
    return monuments.filter(m => {
      const q = query.toLowerCase().trim()
      const matchesQuery  = !q || 
                            m.name.toLowerCase().includes(q) ||
                            m.country.toLowerCase().includes(q) ||
                            m.region.toLowerCase().includes(q)
      const matchesRegion = region === ALL || m.region === region
      const matchesEra    = era    === ALL || getEraGroup(m.era) === era
      return matchesQuery && matchesRegion && matchesEra
    })
  }, [query, region, era])

  return (
    <main className={styles.main}>

      {/* ── Page header ─────────────────────────────────── */}
      <header className={styles.header} data-count={filtered.length}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="t-caption reveal" style={{ marginBottom: '0.75rem', color: 'var(--accent)' }}>
            {filtered.length} Monument{filtered.length !== 1 ? 's' : ''}
          </p>
          <h1 className={`t-heading reveal`}>Explore Heritage</h1>
          <p className="t-body reveal" style={{ marginTop: '0.75rem', color: 'var(--text-muted)', maxWidth: '480px' }}>
            Thirteen wonders. One camera. Place history in your space.
          </p>
        </div>
      </header>

      {/* ── Controls ────────────────────────────────────── */}
      <div className={styles.controls}>
        <div className="container">
          <div className={styles.controlsInner}>

            {/* Search */}
            <div className={styles.searchWrap}>
              <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <input
                type="search"
                placeholder="Search monuments or countries…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className={styles.search}
              />
            </div>

            {/* Filter chips */}
            <div className={styles.filters}>
              <div className={styles.filterGroup}>
                {regions.map(r => (
                  <button
                    key={r}
                    className={`${styles.chip} ${region === r ? styles.chipActive : ''}`}
                    onClick={() => setRegion(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className={styles.filterDivider} />
              <div className={styles.filterGroup}>
                {eras.map(e => (
                  <button
                    key={e}
                    className={`${styles.chip} ${era === e ? styles.chipActive : ''}`}
                    onClick={() => setEra(e)}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Grid ────────────────────────────────────────── */}
      <section className={styles.gridSection}>
        <div className="container">
          {filtered.length > 0 ? (
            <div className={`${styles.grid} reveal-stagger`}>
              {filtered.map((m, i) => (
                <MonumentCard key={m.id} monument={m} index={i} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p className="t-heading" style={{ fontWeight: 300, color: 'var(--text-muted)' }}>
                No monuments found.
              </p>
              <button
                className={styles.resetBtn}
                onClick={() => { setQuery(''); setRegion(ALL); setEra(ALL) }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

    </main>
  )
}
