import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

const spring = { stiffness: 140, damping: 20, mass: 0.6 }

/**
 * A project screenshot that behaves like a physical object: it swings upright
 * as it scrolls into view and tilts towards the pointer. An optional phone
 * screenshot floats in front, on its own depth layer.
 */
export default function Shot({ image, phone, from = { x: 22, y: 0 }, eager = false }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const tiltX = useSpring(px, spring)
  const tiltY = useSpring(py, spring)
  const rotateX = useTransform([scrollYProgress, tiltX], ([s, t]) => (1 - s) * from.x + t)
  const rotateY = useTransform([scrollYProgress, tiltY], ([s, t]) => (1 - s) * from.y + t)

  const onMove = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    px.set(-((e.clientY - r.top) / r.height - 0.5) * 12)
    py.set(((e.clientX - r.left) / r.width - 0.5) * 16)
  }
  const reset = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ perspective: 1100 }}>
      <motion.div className="relative" style={{ transformStyle: 'preserve-3d', ...(reduced ? {} : { rotateX, rotateY }) }}>
        <img
          src={image.src}
          width={image.w}
          height={image.h}
          alt={image.alt}
          loading={eager ? 'eager' : 'lazy'}
          className="h-auto w-full rounded-lg border border-line bg-surface shadow-[0_24px_48px_-20px_rgb(0_0_0/0.35)]"
        />
        {phone && (
          <img
            src={phone.src}
            width={phone.w}
            height={phone.h}
            alt={phone.alt}
            loading="lazy"
            style={{ transform: 'translateZ(70px)' }}
            className="absolute -bottom-[4%] left-[3%] h-auto w-[21%] rounded-[8%/4%] border-3 border-[#161616] shadow-[0_20px_36px_-12px_rgb(0_0_0/0.5)]"
          />
        )}
      </motion.div>
    </div>
  )
}
