import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  siClaude, siCss, siDocker, siExpress, siGit, siGithub, siHtml5, siJavascript, siJsonwebtokens, siMongodb,
  siMysql, siNodedotjs, siPostgresql, siPostman, siReact, siRender, siSpringboot, siTailwindcss,
  siSpringsecurity, siGoogle,
} from 'simple-icons'
import { skills } from '../data'
import Icon from './Icon'

const logos = {
  React: siReact, JavaScript: siJavascript, HTML5: siHtml5, CSS3: siCss, 'Tailwind CSS': siTailwindcss,
  'Node.js': siNodedotjs, Express: siExpress, 'Spring Boot': siSpringboot, JWT: siJsonwebtokens, MongoDB: siMongodb, MySQL: siMysql, PostgreSQL: siPostgresql,
  Git: siGit, GitHub: siGithub, Docker: siDocker, Postman: siPostman, Render: siRender, 'AI-assisted development (Claude Code)': siClaude,
  'Spring Security': siSpringsecurity, 'Google OAuth': siGoogle,
}
// Skills without a logo of their own get a simple line drawing.
const drawings = {
  'Microsoft SQL Server': 'M4 6c0-1.660 3.580-3 8-3s8 1.340 8 3-3.580 3-8 3-8-1.340-8-3zM4 6v12c0 1.660 3.580 3 8 3s8-1.340 8-3V6M4 12c0 1.660 3.580 3 8 3s8-1.340 8-3',
  Playwright: 'M4 4h16v16H4zM4 9h16M9 14.500l2 2 4-4',
  Java: 'M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h1.500a2.500 2.500 0 0 1 0 5H17M8 7c-1.500-1.500 1.500-2.500 0-4M12.500 7c-1.500-1.500 1.500-2.500 0-4',
  'Responsive web design': 'M2 4h14v5M2 4v11h9M7 19h4M15 11h7v10h-7z',
  SQL: 'M3 4h18v16H3zM3 9.500h18M3 14.700h18M9.500 9.500V20',
  'REST APIs': 'M8 4C5 4 6 11 3 12c3 1 2 8 5 8M16 4c3 0 2 7 5 8-3 1-2 8-5 8M9 12h.01M12 12h.01M15 12h.01',
  MVC: 'M12 3l9 4.500-9 4.500-9-4.500zM3 12l9 4.500 9-4.500M3 16.500 12 21l9-4.500',
  'Cloud computing': 'M7 19a5 5 0 0 1-.500-9.970A6.500 6.500 0 0 1 19 10.600 4.250 4.250 0 0 1 18 19z',
  'Microsoft Azure fundamentals': 'M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01M11 7h6M11 17h6',
}
// Near-black brand colours would vanish on the dark theme, so those logos use the text colour.
const dark = new Set(['000000', '0A0A0A', '181717'])

function Logo({ name }) {
  const logo = logos[name]
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill={logo ? 'currentColor' : 'none'} stroke={logo ? 'none' : 'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={logo ? logo.path : drawings[name]} />
    </svg>
  )
}

// Evenly spaced points on a sphere, as latitude/longitude, sorted by longitude.
const spread = (n) =>
  Array.from({ length: n }, (_, i) => {
    const turn = i * Math.PI * (3 - Math.sqrt(5))
    return { lat: Math.asin(1 - (2 * i + 1) / n), lon: Math.atan2(Math.sin(turn), Math.cos(turn)) }
  }).sort((a, b) => a.lon - b.lon)

// Sorting by longitude keeps each group together, so one turn brings all of it to the front.
const names = skills.flatMap(([group, items]) => items.map((name) => ({ name, group })))
const orbs = spread(names.length).map((p, i) => ({ ...p, ...names[i] }))
const dots = spread(520)
const middle = (group) => {
  const own = orbs.filter((o) => o.group === group)
  return own.reduce((sum, o) => sum + o.lon, 0) / own.length
}

const TILT = 0.16
const SPEED = 0.16 // radians per second

export default function Skills() {
  const reduced = useReducedMotion()
  const [group, setGroup] = useState(null)
  const [paused, setPaused] = useState(false)
  const stage = useRef(null)
  const canvas = useRef(null)
  const items = useRef([])
  const spin = useRef({ x: TILT, y: 0, v: 0, target: null, drag: null })
  const opts = useRef({})

  useEffect(() => {
    opts.current = { group, auto: !paused && !reduced && !group, reduced }
  }, [group, paused, reduced])

  // A layout effect, so the loop stops before React removes the elements it moves.
  useLayoutEffect(() => {
    const el = stage.current
    const sheet = canvas.current
    const ctx = sheet.getContext('2d')
    let size = 0
    let raf = 0
    let last = 0

    const draw = (now) => {
      raf = requestAnimationFrame(draw)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const s = spin.current
      const o = opts.current
      if (!s.drag) {
        if (s.target !== null) {
          const k = o.reduced ? 1 : 1 - Math.exp(-5 * dt)
          s.y += (s.target - s.y) * k
          s.x += (0 - s.x) * k
        } else {
          // A flick keeps turning, then settles back to the idle speed.
          s.v += ((o.auto ? SPEED : 0) - s.v) * (1 - Math.exp(-2.2 * dt))
          s.y += s.v * dt
          s.x += (TILT - s.x) * (1 - Math.exp(-1.2 * dt))
        }
      }

      const R = size * 0.4
      const cx = Math.cos(s.x)
      const sx = Math.sin(s.x)
      const place = ({ lat, lon }, r) => {
        const x = Math.cos(lat) * Math.sin(lon + s.y)
        const flat = Math.cos(lat) * Math.cos(lon + s.y)
        const y = -Math.sin(lat)
        const z = flat * cx - y * sx
        const scale = 3.4 / (3.4 - z)
        return { x: x * r * scale, y: (y * cx + flat * sx) * r * scale, z, scale }
      }

      const dpr = Math.min(devicePixelRatio, 2)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      ctx.fillStyle = getComputedStyle(sheet).color
      for (const d of dots) {
        const p = place(d, R * 0.86)
        ctx.globalAlpha = 0.1 + 0.45 * ((p.z + 1) / 2) ** 2
        ctx.beginPath()
        ctx.arc(size / 2 + p.x, size / 2 + p.y, 1.5 * p.scale, 0, 7)
        ctx.fill()
      }

      const edge = size < 480 ? 0.4 : 0.2
      orbs.forEach((orb, i) => {
        const li = items.current[i]
        const p = place(orb, R)
        const mine = o.group === orb.group
        li.style.transform = `translate(-50%, -50%) translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) scale(${(p.scale * 0.86).toFixed(3)})`
        li.style.zIndex = Math.round(p.z * 100) + (mine ? 300 : 100)
        li.dataset.show = mine || (!o.group && p.z > edge) ? 'full' : p.z > 0 && !o.group ? 'logo' : 'faint'
      })
    }

    const resize = new ResizeObserver(([e]) => {
      size = e.contentRect.width
      sheet.width = sheet.height = size * Math.min(devicePixelRatio, 2)
    })
    resize.observe(el)
    // Only animate while the globe is on screen.
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) {
        last = performance.now()
        raf = requestAnimationFrame(draw)
      }
    })
    seen.observe(el)
    return () => { cancelAnimationFrame(raf); resize.disconnect(); seen.disconnect() }
  }, [])

  const choose = (g) => {
    const s = spin.current
    setGroup(g)
    s.v = 0
    if (!g) { s.target = null; return }
    const turn = 2 * Math.PI
    const goal = -middle(g)
    s.target = goal + Math.round((s.y - goal) / turn) * turn // shortest way round
  }

  const grab = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    spin.current.drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }
  }
  const move = (e) => {
    const s = spin.current
    if (!s.drag) return
    const per = 2.6 / stage.current.clientWidth
    const dx = (e.clientX - s.drag.x) * per
    const dt = Math.max((e.timeStamp - s.drag.t) / 1000, 0.008)
    s.y += dx
    if (e.pointerType === 'mouse') s.x = Math.max(-1, Math.min(1, s.x + (e.clientY - s.drag.y) * per))
    s.v = opts.current.reduced ? 0 : Math.max(-5, Math.min(5, dx / dt))
    s.drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }
    if (Math.abs(dx) > 0.004 && s.target !== null) { s.target = null; setGroup(null) }
  }
  const drop = () => { spin.current.drag = null }

  return (
    <>
    <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[1fr_1.9fr]">
      <div role="group" aria-label="Show skills by area" className="flex flex-wrap gap-x-2 gap-y-2 lg:flex-col lg:items-start lg:gap-y-1">
        {[['All skills', null], ...skills.map(([g]) => [g, g])].map(([label, g]) => (
          <button key={label} type="button" aria-pressed={group === g} onClick={() => choose(g)} className="area">{label}</button>
        ))}
      </div>
      <div className="relative">
        <div ref={stage} className="globe" onPointerDown={grab} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}>
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full text-accent" />
          <ul aria-hidden="true">
            {orbs.map((o, i) => (
              <li key={o.name} ref={(n) => { items.current[i] = n }} className="orb" data-show="faint" style={logos[o.name] && !dark.has(logos[o.name].hex) ? { '--c': `#${logos[o.name].hex}` } : undefined}>
                <Logo name={o.name} />
                <span>{o.name}</span>
              </li>
            ))}
          </ul>
        </div>
        {!reduced && !group && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Spin the globe' : 'Stop the globe'} className="absolute right-0 bottom-0 z-10 grid size-11 place-items-center rounded-lg text-muted hover:bg-line/60 hover:text-ink">
            <Icon name={paused ? 'play' : 'pause'} />
          </button>
        )}
      </div>
    </div>
      {/* Everything at a glance, for anyone scanning for one skill. */}
      <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 sm:grid-cols-4 lg:grid-cols-7">
        {skills.map(([area, list]) => (
          <div key={area}>
            <dt className="font-display text-lg font-bold">{area}</dt>
            {list.map((name) => <dd key={name} className="mt-2.5 text-base leading-snug text-muted">{name}</dd>)}
          </div>
        ))}
      </dl>
    </>
  )
}
