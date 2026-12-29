import { lazy, useRef } from 'react'
import { animate, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import { person, projects } from '../data'
import { useTheme } from '../theme'
import Contact from './Contact'
import Icon from './Icon'
import Scene, { hasWebGL } from './Scene'

const StackScene = lazy(() => import('../three/StackScene'))
const isWide = window.matchMedia('(min-width: 64rem)').matches

export default function ContactSection() {
  const ref = useRef(null)
  const theme = useTheme()
  const reduced = !!useReducedMotion()
  const near = useInView(ref, { margin: '500px 0px', once: true })
  const visible = useInView(ref)
  const closed = useMotionValue(0)

  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.15fr_1fr]">
      <Contact onSent={() => animate(closed, 1, { duration: reduced ? 0 : 1.4 })} />
      <div className="flex flex-col">
        <div ref={ref} aria-hidden="true" className="-mt-24 mb-4 hidden h-[26rem] lg:block">
          {hasWebGL && isWide && near && (
            <Scene>
              <StackScene projects={projects} index={0} theme={theme} playing={false} reduced={reduced} progress={closed} active={visible} />
            </Scene>
          )}
        </div>
        <ul className="flex flex-wrap gap-x-8">
          <li><a className="link break-all" href={`mailto:${person.email}`}>{person.email}</a></li>
          <li><a className="link" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="out" /></a></li>
          <li><a className="link" href={person.github} target="_blank" rel="noreferrer">GitHub <Icon name="out" /></a></li>
        </ul>
      </div>
    </div>
  )
}
