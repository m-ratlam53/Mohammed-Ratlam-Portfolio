import { lazy, useRef, useState } from 'react'
import { useInView, useReducedMotion, useScroll } from 'framer-motion'
import { projects } from '../data'
import { useStarted } from '../start'
import ProjectLinks from './ProjectLinks'
import Scene, { hasWebGL } from './Scene'
import Shot from './Shot'

const ShowcaseScene = lazy(() => import('../three/ShowcaseScene'))

function Details({ p }) {
  return (
    <>
      <h3 className="text-[clamp(2.5rem,5.2vw,4.75rem)] leading-none">{p.name}</h3>
      <p className="mt-3 text-lg text-white/85">{p.kind}</p>
      <p className="mt-4 max-w-[30rem] max-sm:hidden sm:text-lg">{p.summary}</p>
      {p.highlights.length > 0 && (
        <ul className="mt-4 font-display text-lg leading-snug font-bold sm:mt-6 sm:text-2xl" style={{ color: p.glow }}>
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      )}
      <p className="mt-4 text-white/85 sm:mt-6 [@media(max-width:63.99rem)_and_(max-height:44rem)]:hidden">{p.stack}</p>
      <div className="mt-6"><ProjectLinks p={p} /></div>
    </>
  )
}

/** Projects as a walk through a 3D hall. Falls back to large flat images. */
export default function Showcase() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const near = useInView(ref, { margin: '800px 0px', once: true })
  const visible = useInView(ref)
  const started = useStarted(4000)
  const reduced = useReducedMotion()
  const [failed, setFailed] = useState(false)

  if (!hasWebGL || reduced || failed) {
    return projects.map((p) => (
      <article key={p.slug} className="text-white" style={{ background: p.color }}>
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
          <div><Details p={p} /></div>
          <Shot image={p.cover} phone={p.phone} />
        </div>
      </article>
    ))
  }

  return (
    <div ref={ref} className="relative text-white" style={{ background: projects[0].color }}>
      <div aria-hidden="true" className="sticky top-18 h-[calc(100svh-4.5rem)]" style={{ viewTransitionName: 'cover' }}>
        {near && started && (
          <Scene onFail={() => setFailed(true)}>
            <ShowcaseScene projects={projects} progress={scrollYProgress} active={visible} />
          </Scene>
        )}
      </div>
      <div className="relative -mt-[calc(100svh-4.5rem)]">
        {projects.map((p, i) => (
          <article key={p.slug} className={`flex min-h-[calc(100svh-4.5rem)] items-end lg:items-center ${i < projects.length - 1 ? 'mb-[50svh]' : ''}`}>
            <div className="project-text" style={{ '--shade': `color-mix(in oklab, ${p.color}, #000 45%)` }}>
              <div className="wrap pb-8 lg:pb-0">
                <div className="lg:max-w-[42%]"><Details p={p} /></div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
