import { useCallback, useRef } from 'react'
import { monuments } from '../data/monuments'
import { CHIBI_MAP, FLAG_MAP } from './ChibiCharacter'
import { useZoomTransition } from '../context/TransitionContext'
import styles from './LandingChibis.module.css'

export default function LandingChibis() {
  const { startTransition } = useZoomTransition()
  const trackRef   = useRef(null)
  const dragging   = useRef(false)
  const startX     = useRef(0)
  const scrollLeft = useRef(0)
  const dragged    = useRef(false)

  const onMouseDown = (e) => {
    dragging.current   = true
    dragged.current    = false
    startX.current     = e.pageX - trackRef.current.offsetLeft
    scrollLeft.current = trackRef.current.scrollLeft
  }
  const onMouseMove = (e) => {
    if (!dragging.current) return
    const dx = e.pageX - trackRef.current.offsetLeft - startX.current
    if (Math.abs(dx) > 4) dragged.current = true
    trackRef.current.scrollLeft = scrollLeft.current - dx
  }
  const onMouseUp = () => { dragging.current = false }

  const handleClick = useCallback((e, monument) => {
    e.preventDefault()
    if (dragged.current) return
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    startTransition(monument.image, rect, `/monument/${monument.id}`)
  }, [startTransition])

  return (
    <section className={styles.section}>

      {/* Header */}
      <div className={`container ${styles.header}`}>
        <p className={styles.eyebrow}>Around the World</p>
        <h2 className={styles.heading}>
          <span className={styles.headingAccent}>13</span> Wonders.{' '}
          One living room.
        </h2>
        <p className={styles.sub}>Drag to browse · Tap any character to step inside</p>
      </div>

      {/* Horizontal scroll track */}
      <div
        className={styles.track}
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        <div className={styles.row}>
          {monuments.map((m, i) => {
            const Chibi = CHIBI_MAP[m.id]
            const flag  = FLAG_MAP[m.id]
            const delay = `${i * 0.1}s`

            return (
              <a
                key={m.id}
                href={`/monument/${m.id}`}
                onClick={e => handleClick(e, m)}
                className={styles.card}
                style={{ '--delay': delay }}
                aria-label={`${m.name}, ${m.country}`}
              >
                {/* AR badge — appears on hover */}
                <div className={styles.arBadge} aria-hidden>AR</div>

                {/* Country flag + name */}
                <div className={styles.cardMeta}>
                  <span className={styles.cardFlag}>{flag}</span>
                  <span className={styles.cardCountry}>{m.country}</span>
                </div>

                {/* Floating chibi */}
                <div className={styles.chibiPos}>
                  <div
                    className={styles.chibiWrap}
                    style={{ animationDelay: `${i * 0.25}s` }}
                  >
                    {Chibi && <Chibi />}
                  </div>
                </div>

                {/* Chibi shadow */}
                <div
                  className={styles.chibiShadow}
                  style={{ animationDelay: `${i * 0.25}s` }}
                  aria-hidden
                />

                {/* Monument photo + name overlay */}
                <div className={styles.imgWrap}>
                  <img
                    src={m.image}
                    alt={m.name}
                    className={styles.img}
                    loading="eager"
                    draggable="false"
                  />
                  <div className={styles.imgOverlay} />
                  <p className={styles.name}>{m.name}</p>
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Edge fades */}
      <div className={styles.fadeLeft}  aria-hidden />
      <div className={styles.fadeRight} aria-hidden />

    </section>
  )
}
