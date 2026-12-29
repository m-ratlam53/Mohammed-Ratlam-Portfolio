import { lazy, useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useReducedMotion, useScroll } from 'framer-motion'
import { person, projects } from '../data'
import { useStarted } from '../start'
import { useTheme } from '../theme'
import Icon from './Icon'
import Scene, { hasWebGL } from './Scene'

const StackScene = lazy(() => import('../three/StackScene'))
const isPhone = window.matchMedia('(max-width: 48rem)').matches
const headline = ['I build and ship', 'full-stack', 'web apps.']

export default function Hero() {
  const ref = useRef(null)
  const theme = useTheme()
  const reduced = !!useReducedMotion()
  // Phones get a few seconds to settle first. Touching or scrolling starts it straight away.
  const started = useStarted(isPhone ? 4000 : 1200)
  const inView = useInView(ref)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  const p = projects[index]

  return (
    <section ref={ref} className="relative overflow-clip lg:grid lg:min-h-[calc(100svh-4.5rem)] lg:items-center">
      <div className="wrap pointer-events-none relative z-10 pt-10 lg:py-8">
        <h1 className="text-[clamp(2.6rem,11.8vw,5rem)] leading-[0.95] tracking-[-0.025em] lg:text-[clamp(3.5rem,min(6.9vw,12.5svh),6.75rem)]" style={{ perspective: 900 }}>
          {headline.map((line, i) => (
            <motion.span
              key={line}
              className="block origin-bottom whitespace-nowrap"
              initial={{ rotateX: -80, y: 28 }}
              animate={{ rotateX: 0, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            >
              {line}{' '}
            </motion.span>
          ))}
        </h1>
        <p className="mt-7 max-w-[32rem] text-lg sm:text-xl">
          I’m a software developer in Indore, India, working with React, Node.js and Java/Spring Boot. Most recently, I worked on the backend of a national research portal at ICAR.
        </p>
        <div className="mt-8 flex flex-col gap-3 *:pointer-events-auto sm:flex-row">
          <Link to="/#projects" className="btn btn-primary">View projects</Link>
          <a href={person.resume} download className="btn bg-bg">Download resume</a>
        </div>
      </div>

      <div
        role="img"
        aria-label={`3D model of ${p.name} as a stack of three layers: the live website on top, the API (${p.layers.api}) in the middle and the ${p.layers.db} database at the base`}
        className="relative aspect-square max-h-[42rem] w-full lg:absolute lg:inset-0 lg:aspect-auto lg:max-h-none"
      >
        {!ready && (
          <div className="absolute inset-0 grid place-items-center lg:left-1/2" style={{ perspective: 1200 }}>
            <img src={p.face} alt="" width="1280" height="800" className="h-auto w-3/4 rounded-lg" style={{ transform: 'rotateX(48deg) rotateZ(-28deg)' }} />
          </div>
        )}
        {hasWebGL && started && (
          <div className="absolute inset-0">
            <Scene onFail={() => setReady(false)}>
              <StackScene projects={projects} index={index} theme={theme} playing={!paused && !reduced} reduced={reduced} progress={scrollYProgress} active={inView} onReady={onReady} interactive side />
            </Scene>
          </div>
        )}
      </div>

      <div className="relative z-10 mx-auto flex w-full items-center justify-center pb-10 lg:absolute lg:right-[2%] lg:bottom-5 lg:w-[49%] lg:pb-0">
        <div role="group" aria-label="Choose the project shown in the 3D model" className="flex flex-wrap justify-center xl:flex-nowrap">
          {projects.map((x, i) => (
            <button
              key={x.slug}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`min-h-11 border-b-2 px-2 text-sm whitespace-nowrap 2xl:px-3 2xl:text-base ${i === index ? 'border-accent font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'}`}
            >
              {x.name}
            </button>
          ))}
        </div>
        {hasWebGL && !reduced && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play animation' : 'Pause animation'} className="grid size-11 shrink-0 max-sm:absolute max-sm:right-0 max-sm:-top-12 place-items-center rounded-lg text-muted hover:text-ink">
            <Icon name={paused ? 'play' : 'pause'} />
          </button>
        )}
      </div>
    </section>
  )
}
