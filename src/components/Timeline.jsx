import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { timeline } from '../data'

export default function Timeline() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <ol ref={ref} className="relative space-y-16 pl-10 sm:pl-14 lg:space-y-20 lg:pl-0">
      <li aria-hidden="true" role="presentation" className="absolute inset-y-0 left-2 w-1 rounded-full bg-line lg:left-[33%]">
        <motion.span className="block h-full origin-top rounded-full bg-accent" style={{ scaleY: reduced ? 1 : scaleY }} />
      </li>
      {timeline.map((x) => (
        <li key={x.title} className="relative lg:grid lg:grid-cols-[33%_1fr]">
          <motion.span
            aria-hidden="true"
            className="absolute top-1.5 -left-10 size-5 rounded-full border-4 border-accent bg-bg sm:-left-14 lg:left-[calc(33%-0.5rem)]"
            initial={{ scale: 0.4 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -30% 0px' }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          />
          <p className="font-display text-xl font-bold text-accent lg:pr-12 lg:text-right lg:text-2xl">{x.dates}</p>
          <div className="lg:pl-14">
            <h3 className="mt-1 text-2xl lg:mt-0 lg:text-3xl">{x.title}</h3>
            <p className="mt-2 text-muted">{x.place}{x.note && <span className="font-semibold text-ink"> · {x.note}</span>}</p>
            {x.points && (
              <ul className="mt-5 max-w-[40rem] list-disc space-y-2.5 pl-5 marker:text-accent">
                {x.points.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
