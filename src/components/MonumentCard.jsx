import { useCallback } from 'react'
import { useCinematic } from '../context/CinematicContext'
import styles from './MonumentCard.module.css'

export default function MonumentCard({ monument, index }) {
  const { trigger } = useCinematic()

  const handleClick = useCallback((e) => {
    e.preventDefault()
    trigger(monument)
  }, [monument, trigger])

  return (
    <a
      href={`/monument/${monument.id}`}
      onClick={handleClick}
      className={styles.card}
      style={{ transitionDelay: `${(index % 6) * 60}ms` }}
    >
      {/* Image */}
      <div className={styles.imageWrap}>
        <img
          src={monument.image}
          alt={monument.name}
          className={styles.image}
          loading="lazy"
          onError={e => { e.currentTarget.style.opacity = '0' }}
        />
        <div className={styles.imageOverlay} aria-hidden />
        <div className={styles.imageBadge} aria-hidden>
          <span className={styles.imageBadgeText}>{monument.country}</span>
        </div>
        <div className={styles.shimmer} aria-hidden />
        <div className={styles.accentBar} aria-hidden />
      </div>

      {/* Meta */}
      <div className={styles.meta}>
        <div className={styles.tags}>
          <span className="t-caption">{monument.era}</span>
          <span className={styles.dot} aria-hidden>·</span>
          <span className="t-caption">{monument.type}</span>
        </div>
        <h2 className={styles.name}>{monument.name}</h2>
        <p className={styles.tagline}>{monument.tagline}</p>
        <div className={styles.hoverCta}>
          View in AR <span aria-hidden>→</span>
        </div>
      </div>
    </a>
  )
}
