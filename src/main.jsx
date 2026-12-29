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
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-line py-8">
        <ul className="flex flex-wrap gap-x-7">
          <li><a className="link break-all" href={`mailto:${person.email}`}>{person.email}</a></li>
          <li><a className="link" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a className="link" href={person.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a className="link" href={person.resume} target="_blank" rel="noreferrer">Resume</a></li>
        </ul>
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {person.name}. Built with React, Three.js and Framer Motion.
        </p>
        </div>
      </footer>
    </>
  )
}

// The built pages carry a title for search engines. From here on, each page sets its own.
document.querySelector('title')?.remove()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
)
