import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import styles from './StorySection.module.css'

const wm = (f) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=1920`

const SLIDES = [
  {
    id:    'fragile',
    num:   '01',
    head:  'The Fragile Record',
    body:  'Of all the World Heritage Sites on Earth, dozens are officially in danger — eroding under climate change, conflict, and the weight of time. Every decade, humanity loses pieces of itself it can never get back.',
    stat:  '55+',
    unit:  'UNESCO sites in active danger',
    bg:    wm('Angkor_Wat,_wall_details.JPG'),
    tint:  'rgba(10,5,2,0.72)',
    photo: wm('Angkor_Wat,_wall_details.JPG'),
    photoAlt: 'Stone carvings at Angkor Wat',
  },
  {
    id:    'loss',
    num:   '02',
    head:  'Centuries, Lost Overnight',
    body:  'Palmyra obliterated in days. Notre-Dame in hours. The Bamiyan Buddhas in minutes. What civilisations spent generations building can vanish in a single moment of war, fire, or neglect.',
    stat:  '∞',
    unit:  'Years of history — irreplaceable',
    bg:    wm('Colosseum_at_night_-_wide_angle.JPG'),
    tint:  'rgba(4,8,18,0.74)',
    photo: wm('Colosseum_at_night_-_wide_angle.JPG'),
    photoAlt: 'The Colosseum at night',
  },
  {
    id:    'access',
    num:   '03',
    head:  'A Right, Not a Privilege',
    body:  'Most people will never afford a flight to Angkor Wat, a visa to India, or the time to stand before Stonehenge. But these places belong to all of humanity — not just those with a passport stamp and a plane ticket.',
    stat:  '8B',
    unit:  'People who deserve access',
    bg:    wm('Taj_Mahal_(Edited).jpeg'),
    tint:  'rgba(4,6,14,0.68)',
    photo: wm('Taj_Mahal_(Edited).jpeg'),
    photoAlt: 'The Taj Mahal',
  },
  {
    id:    'artifact',
    num:   '04',
    head:  'So We Built ARtifact',
    body:  "Point your phone. Place a wonder. Walk around it. The world's greatest monuments — in your living room, for free, forever. Because history should have no walls.",
    stat:  null,
    unit:  null,
    bg:    null,
    tint:  null,
    isModel: true,
  },
]

function Slide({ slide, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.visible)
          observer.unobserve(el)
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className={`${styles.slide} ${slide.isModel ? styles.slideModel : ''}`}
      aria-label={slide.head}
    >
      {/* Background image */}
      {slide.bg && (
        <div className={styles.slideBg}>
          <div
            className={styles.slideBgImg}
            style={{ backgroundImage: `url(${slide.bg})` }}
          />
          <div className={styles.slideBgTint} style={{ background: slide.tint }} />
        </div>
      )}

      {/* Dark gradient background for model slide */}
      {slide.isModel && (
        <div className={styles.modelBg} />
      )}

      <div className={`${styles.slideInner} container`}>
        {/* Left — text */}
        <div className={styles.textCol}>
          <p className={styles.slideNum}>{slide.num}</p>
          <div className={styles.slideRule} />
          <h2 className={styles.slideHead}>{slide.head}</h2>
          <p className={styles.slideBody}>{slide.body}</p>

          {slide.stat && (
            <div className={styles.slideStat}>
              <span className={styles.slideStatNum}>{slide.stat}</span>
              <span className={styles.slideStatUnit}>{slide.unit}</span>
            </div>
          )}

          {slide.isModel && (
            <Link to="/catalogue" className={styles.slideCta}>
              Explore All Monuments
              <span aria-hidden> →</span>
            </Link>
          )}
        </div>

        {/* Right — 3D model only (nothing here for story slides) */}
        {slide.isModel && (
          <div className={styles.visualCol}>
            <div className={styles.modelWrap}>
              <div className={styles.modelRing} aria-hidden />
              <model-viewer
                src="/models/eiffel-tower.glb"
                alt="3D model of the Eiffel Tower"
                auto-rotate=""
                auto-rotate-delay="0"
                rotation-per-second="18deg"
                camera-controls=""
                disable-zoom=""
                shadow-intensity="0.6"
                environment-image="neutral"
                exposure="1.3"
                camera-orbit="30deg 75deg 120%"
                style={{ width: '100%', height: '100%', background: 'transparent' }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default function StorySection() {
  return (
    <div className={styles.root}>
      {SLIDES.map((slide, i) => (
        <Slide key={slide.id} slide={slide} index={i} />
      ))}
    </div>
  )
}
