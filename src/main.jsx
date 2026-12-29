import { StrictMode, useLayoutEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/bricolage-grotesque/wght.css'
import './index.css'
import Header from './components/Header'
import Home from './pages/Home'
import Project from './pages/Project'
import NotFound from './pages/NotFound'
import { person } from './data'

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const lastPath = useRef(null)
  useLayoutEffect(() => {
    // Glide within a page, but jump straight there when arriving from another one.
    const behavior = lastPath.current === pathname ? 'auto' : 'instant'
    lastPath.current = pathname
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior })
    else if (type !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, type])
  return null
}

function App() {
  return (
    <>
      <a href="#main" className="btn btn-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="wrap">
        <p className="border-t border-line py-8 text-sm text-muted">
          © {new Date().getFullYear()} {person.name}. Built with React, Three.js and Framer Motion.
        </p>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
)
