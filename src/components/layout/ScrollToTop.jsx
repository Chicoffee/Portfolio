import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const scrollPositions = {}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    const save = () => { scrollPositions[pathname] = window.scrollY }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [pathname])

  useLayoutEffect(() => {
    window.scrollTo({
      top: scrollPositions[pathname] ?? 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

export default ScrollToTop