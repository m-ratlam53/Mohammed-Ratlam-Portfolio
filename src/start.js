import { useEffect, useState } from 'react'

/**
 * False until the page has loaded and `wait` ms have passed, or the visitor
 * starts using it. Keeps the heavy 3D code from competing with the text.
 */
export function useStarted(wait) {
  const [started, setStarted] = useState(false)
  useEffect(() => {
    if (started) return
    let timer
    const go = () => setStarted(true)
    const loaded = () => { timer = setTimeout(go, wait) }
    const events = ['pointerdown', 'pointermove', 'wheel', 'scroll', 'keydown', 'touchstart']
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }))
    if (document.readyState === 'complete') loaded()
    else window.addEventListener('load', loaded, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', loaded)
      events.forEach((e) => window.removeEventListener(e, go))
    }
  }, [started, wait])
  return started
}
