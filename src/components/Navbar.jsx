import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoAR}>AR</span>tifact
      </Link>
      <div className={styles.links}>
        <Link
          to="/catalogue"
          className={`${styles.link} ${pathname.startsWith('/catalogue') || pathname.startsWith('/monument') ? styles.active : ''}`}
        >
          Explore
        </Link>
        <Link
          to="/map"
          className={`${styles.link} ${pathname === '/map' ? styles.active : ''}`}
        >
          Map
        </Link>
      </div>
    </nav>
  )
}
