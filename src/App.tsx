import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { scrollToTop, startSmoothScroll } from './lib/motion'

// Visit and Gallery are not needed for the first screen, so they load on demand.
const Visit = lazy(() => import('./pages/Visit').then((m) => ({ default: m.Visit })))
const Gallery = lazy(() => import('./pages/Gallery').then((m) => ({ default: m.Gallery })))

// On a route change, return to the top (hash links keep their native behaviour).
function ScrollReset() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) scrollToTop()
  }, [pathname, hash])
  return null
}

export default function App() {
  // Smooth scrolling starts after the page has loaded, so it doesn't compete with first paint.
  useEffect(() => {
    let stop = () => {}
    const start = () => {
      stop = startSmoothScroll()
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      stop()
    }
  }, [])

  return (
    <BrowserRouter>
      <Header />
      <ScrollReset />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
