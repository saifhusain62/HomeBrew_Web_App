import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { useLocation } from 'react-router-dom'

const LenisCtx = createContext(null)
export const useLenis = () => useContext(LenisCtx)

// Lenis smooth scrolling for the whole window, reset to top on every route change.
export function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null)
  const raf = useRef(0)
  const { pathname } = useLocation()

  useEffect(() => {
    const l = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      anchors: { offset: -20 },
    })
    window.lenis = l
    setLenis(l)
    const loop = (time) => {
      l.raf(time)
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf.current)
      l.destroy()
    }
  }, [])

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true })
  }, [pathname, lenis])

  return <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>
}
