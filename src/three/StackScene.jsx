import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { drawn, image, slab } from './plates'

const W = 3.4
const H = 2.125
const DEPTH = 0.1
const OPEN = 1.08 // distance between layers
const { damp, lerp, clamp } = THREE.MathUtils

const COLORS = {
  light: { plate: '#ffffff', side: '#c3cbc4', ink: '#161616', chip: '#dfe7e1', chipInk: '#161616', base: '#0b7a55', baseInk: '#ffffff', drum: '#0f9a6c', wire: '#0b7a55', ambient: 1.7, key: 2.2 },
  dark: { plate: '#22332b', side: '#2f443a', ink: '#f1f5f1', chip: '#38544a', chipInk: '#f1f5f1', base: '#0f8a60', baseInk: '#ffffff', drum: '#3dd6a0', wire: '#6df0c0', ambient: 0.9, key: 3 },
}

const plate = slab(W, H, DEPTH, 0.1)
const chip = slab(0.98, 0.46, 0.2, 0.06)
const drum = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 40).rotateX(Math.PI / 2)
const wire = new THREE.BoxGeometry(0.016, 0.016, 1)
const packet = new THREE.BoxGeometry(0.11, 0.11, 0.11)
const DISPLAY = '"Bricolage Grotesque Variable", sans-serif'
const TEXT = '"Inter Variable", sans-serif'
// Phones skip the shadows, which are the slowest part to draw.
const small = window.matchMedia('(max-width: 48rem)').matches

const plateLabel = (title, detail, bg, ink) =>
  drawn(1280, 800, (g) => {
    g.fillStyle = bg
    g.fillRect(0, 0, 1280, 800)
    g.fillStyle = ink
    g.font = `700 100px ${DISPLAY}`
    g.fillText(title, 64, detail ? 610 : 742)
    if (detail) {
      g.font = `500 62px ${TEXT}`
      g.fillText(detail, 66, 706)
    }
  })

const chipLabel = (text, bg, ink) =>
  drawn(490, 230, (g) => {
    g.fillStyle = bg
    g.fillRect(0, 0, 490, 230)
    g.fillStyle = ink
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = `600 76px ${TEXT}`
    g.fillText(text, 245, 120, 430)
  })

function useTexture(make, deps) {
  const t = useMemo(make, deps) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => t.dispose(), [t])
  return t
}

function Chip({ text, x, c }) {
  const map = useTexture(() => chipLabel(text, c.chip, c.chipInk), [text, c])
  return (
    <group position={[x, -0.36, DEPTH]}>
      <mesh geometry={chip.body} castShadow><meshStandardMaterial color={c.chip} roughness={0.5} /></mesh>
      <mesh geometry={chip.face} position-z={0.202}><meshStandardMaterial map={map} roughness={0.5} /></mesh>
    </group>
  )
}

function Drum({ x, y, c }) {
  return (
    <group position={[x, y, DEPTH + 0.05]}>
      {[0, 0.13, 0.26].map((z) => (
        <mesh key={z} geometry={drum} position-z={z} castShadow receiveShadow>
          <meshStandardMaterial color={c.drum} roughness={0.35} metalness={0.15} />
        </mesh>
      ))}
    </group>
  )
}

function Stack({ projects, index, theme, playing, reduced, progress, textures, onReady, drag, side, interactive }) {
  const c = COLORS[theme]
  const { viewport, size } = useThree()
  const root = useRef()
  const top = useRef()
  const base = useRef()
  const wires = useRef([])
  const packets = useRef([])
  const pointer = useRef({ x: 0, y: 0 })
  const s = useRef({ sep: reduced ? OPEN : 0.12, flip: 1, time: 0, frames: 0 }).current
  const [shown, setShown] = useState(index)

  const { layers } = projects[index]
  const api = useTexture(() => plateLabel('API', '', c.plate, c.ink), [c])
  const db = useTexture(() => plateLabel('Database', layers.db, c.base, c.baseInk), [layers.db, c])

  useEffect(() => {
    if (index !== shown) s.flip = 0 // flips the top layer over to the new project
  }, [index]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (reduced) return
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [reduced])

  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.1)
    if (++s.frames === 2) onReady?.()
    const scroll = progress.get()
    if (playing) s.time += dt
    const d = drag.current
    if (!d.held) {
      d.spin += d.velocity * dt
      d.velocity = damp(d.velocity, 0, 2.5, dt)
      // Once it slows down, settle back to the angle where the labels are readable.
      if (Math.abs(d.velocity) < 0.6) {
        const home = Math.round(d.spin / (Math.PI * 2)) * Math.PI * 2
        d.spin = damp(d.spin, home, 1.6, dt)
        d.tilt = damp(d.tilt, 0, 1.6, dt)
      }
    }

    // Closing the stack also turns the finished app to face you.
    const sway = Math.sin(s.time * 0.5)
    const speed = reduced ? 1000 : d.held ? 18 : 4
    const r = root.current.rotation
    // Take the short way back when the stack closes after being spun around.
    const spin = d.spin * (1 - scroll)
    r.x = damp(r.x, lerp(-0.98, -0.22, scroll) + d.tilt * (1 - scroll) + pointer.current.y * 0.08, speed, dt)
    r.z = damp(r.z, lerp(0.6, 0.05, scroll) + spin + pointer.current.x * 0.12 + sway * 0.05, speed, dt)
    s.sep = damp(s.sep, lerp(OPEN, 0.38, scroll) + sway * 0.03, reduced ? 1000 : 2.6, dt)

    s.flip = reduced ? 1 : Math.min(1, s.flip + dt / 0.8)
    if (shown !== index && s.flip >= 0.5) setShown(index)
    const t = s.flip * s.flip * (3 - 2 * s.flip)
    top.current.rotation.x = (s.flip < 0.5 ? t : t - 1) * Math.PI
    top.current.position.z = s.sep + Math.sin(t * Math.PI) * (1.5 - s.sep) // lifts just clear of the API
    base.current.position.z = -s.sep

    wires.current.forEach((w) => {
      w.scale.z = s.sep * 2
      w.position.z = DEPTH / 2
    })
    // Requests travel down to the database, responses travel back up.
    packets.current.forEach((p, i) => {
      const k = (s.time * 0.34 + i / 4) % 1
      p.position.z = lerp(-s.sep, s.sep, i % 2 ? k : 1 - k) + DEPTH / 2
    })
  })

  const wide = side && size.width >= 1024
  // Leave a strip at the bottom of the wide layout for the project names.
  const strip = wide ? (interactive ? 84 / size.height : 0) : 0
  const scale = wide ? Math.min((viewport.width * 0.5) / 4.6, (viewport.height * (1 - strip)) / 5.6) : Math.min(viewport.width / 4.7, viewport.height / 5.7)
  const corners = [
    [W / 2 - 0.12, -H / 2 - 0.02],
    [-W / 2 - 0.02, H / 2 - 0.12],
  ]

  return (
    <>
      <ambientLight intensity={c.ambient} />
      <directionalLight position={[-2, 3, 9]} intensity={c.key} castShadow shadow-mapSize={[1024, 1024]} shadow-radius={6} shadow-bias={-0.0008} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-5, 5, 5, -5, 0.1, 20]} />
      </directionalLight>
      <pointLight position={[5, -1, 3]} intensity={theme === 'dark' ? 45 : 12} color={c.wire} />
      <group scale={scale} position-x={wide ? viewport.width * 0.245 : 0} position-y={(viewport.height * strip) / 2}>
        <group ref={root} rotation={[-0.98, 0, 0.6]}>
          <group ref={top}>
            <mesh geometry={plate.body} castShadow><meshStandardMaterial color={c.side} roughness={0.4} metalness={0.3} /></mesh>
            {/* The app layer is a screen, so it shows its own colours whatever the lighting. */}
            <mesh geometry={plate.face} position-z={DEPTH + 0.002}><meshBasicMaterial map={textures[shown]} /></mesh>
          </group>
          <mesh geometry={plate.body} castShadow receiveShadow><meshStandardMaterial color={c.side} roughness={0.5} /></mesh>
          <mesh geometry={plate.face} position-z={DEPTH + 0.002} receiveShadow><meshStandardMaterial map={api} roughness={0.6} /></mesh>
          {layers.api.split(', ').map((text, i) => <Chip key={text} text={text} x={-1.1 + i * 1.1} c={c} />)}
          <group ref={base}>
            <mesh geometry={plate.body} receiveShadow><meshStandardMaterial color={c.base} roughness={0.5} /></mesh>
            <mesh geometry={plate.face} position-z={DEPTH + 0.002} receiveShadow><meshStandardMaterial map={db} roughness={0.6} /></mesh>
            <Drum x={0.55} y={-0.62} c={c} />
            <Drum x={1.25} y={-0.62} c={c} />
          </group>
          {corners.map(([x, y], i) => (
            <group key={i} position={[x, y, 0]}>
              <mesh ref={(m) => { if (m) wires.current[i] = m }} geometry={wire}><meshBasicMaterial color={c.wire} /></mesh>
              {[0, 1].map((k) => (
                <mesh key={k} ref={(m) => { if (m) packets.current[i * 2 + k] = m }} geometry={packet}><meshBasicMaterial color={c.wire} /></mesh>
              ))}
            </group>
          ))}
        </group>
      </group>
    </>
  )
}

/**
 * The full-stack model. `progress` (0 to 1) closes it, `side` places it on the
 * right of a wide canvas, and `interactive` lets people drag it round.
 */
export default function StackScene({ projects, active, interactive = false, ...props }) {
  const [textures, setTextures] = useState(null)
  const drag = useRef({ held: false, spin: 0, tilt: 0, velocity: 0, x: 0, y: 0, time: 0 })

  useEffect(() => {
    let live = true
    const loaded = projects.map((p) => image(p.face))
    // Labels are drawn on a canvas, so their fonts must be loaded first.
    Promise.all([document.fonts.load(`700 100px ${DISPLAY}`), document.fonts.load(`500 62px ${TEXT}`)])
      .catch(() => {})
      .then(() => live && setTextures(loaded))
    return () => {
      live = false
      loaded.forEach((t) => t.dispose())
    }
  }, [projects])

  const handlers = interactive && {
    onPointerDown: (e) => {
      e.currentTarget.setPointerCapture(e.pointerId)
      Object.assign(drag.current, { held: true, velocity: 0, x: e.clientX, y: e.clientY, time: e.timeStamp })
    },
    onPointerMove: (e) => {
      const d = drag.current
      if (!d.held) return
      const turn = (e.clientX - d.x) * 0.008
      d.spin += turn
      d.tilt = clamp(d.tilt + (e.clientY - d.y) * 0.004, -0.4, 0.6)
      d.velocity = clamp(turn / Math.max(0.008, (e.timeStamp - d.time) / 1000), -6, 6)
      Object.assign(d, { x: e.clientX, y: e.clientY, time: e.timeStamp })
    },
    onLostPointerCapture: () => { drag.current.held = false },
  }

  if (!textures) return null
  return (
    <div className={`h-full w-full ${interactive ? 'cursor-grab touch-pan-y active:cursor-grabbing' : 'pointer-events-none'}`} {...handlers}>
      <Canvas flat shadows={small ? false : 'percentage'} dpr={[1, small ? 1.5 : 1.75]} frameloop={active ? 'always' : 'never'} camera={{ fov: 26, position: [0, 0, 11] }} style={{ pointerEvents: 'none' }}>
        <Stack projects={projects} textures={textures} drag={drag} interactive={interactive} {...props} />
      </Canvas>
    </div>
  )
}
