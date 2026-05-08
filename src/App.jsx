import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { TransitionProvider } from './context/TransitionContext'
import { CinematicProvider } from './context/CinematicContext'
import Navbar        from './components/Navbar'
import ColumbusBoat  from './components/ColumbusBoat'
import NewtonApple   from './components/NewtonApple'
import Landing    from './pages/Landing'
import Catalogue  from './pages/Catalogue'
import Detail     from './pages/Detail'
import ARViewer   from './pages/ARViewer'
import MapView    from './pages/MapView'

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    const targets = document.querySelectorAll('.reveal, .reveal-stagger')
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  })
}

function PageWrapper({ children }) {
  const ref = useRef(null)
  useScrollReveal()
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div ref={ref} className="page-enter page-enter-active">
      {children}
    </div>
  )
}

function App() {
  const location  = useLocation()
  const isLanding = location.pathname === '/'
  const isAR      = location.pathname.endsWith('/ar')

  return (
    <TransitionProvider>
      <CinematicProvider>
        {!isLanding && <Navbar />}

        {/* ── Global easter eggs (hidden on AR viewer) ── */}
        {/* GuillotineEgg lives in Detail.jsx — it's monument-specific */}
        {!isAR && (
          <>
            <ColumbusBoat />
            <NewtonApple  />
          </>
        )}

        <Routes>
          <Route path="/"                element={<PageWrapper><Landing /></PageWrapper>} />
          <Route path="/catalogue"       element={<PageWrapper><Catalogue /></PageWrapper>} />
          <Route path="/monument/:id"    element={<PageWrapper><Detail /></PageWrapper>} />
          <Route path="/monument/:id/ar" element={<ARViewer />} />
          <Route path="/map"             element={<PageWrapper><MapView /></PageWrapper>} />
        </Routes>
      </CinematicProvider>
    </TransitionProvider>
  )
}

export default App
