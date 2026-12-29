import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { image, slab } from './plates'

const GAP = 14 // distance between one project and the next
const FLOOR = -1.45
const { damp, lerp, smoothstep } = THREE.MathUtils

function Panel({ image: img, w, x, y, z, turn, depth = 0.09, radius = 0.06, glow }) {
  const h = (w * img.h) / img.w
  const { body, face } = useMemo(() => slab(w, h, depth, radius), [w, h, depth, radius])
  const map = useMemo(() => image(img.src), [img.src])
  useEffect(() => () => { body.dispose(); face.dispose() }, [body, face])
  useEffect(() => () => map.dispose(), [map])
  const cy = y ?? FLOOR + h / 2 + 0.02
  return (
    <group position={[x, cy, z]} rotation-y={turn}>
      <mesh geometry={body}><meshStandardMaterial color={glow} roughness={0.35} metalness={0.4} /></mesh>
      <mesh geometry={face} position-z={depth + 0.003}><meshBasicMaterial map={map} /></mesh>
    </group>
  )
}

/** One project: its main screen, two more behind it, and a phone in front. */
function Exhibit({ p }) {
  const extra = p.sections.map((s) => s.image).filter(Boolean)
  return (
    <>
      <Panel image={p.cover} w={3.35} x={1.75} z={0} turn={-0.24} glow={p.glow} />
      {extra[0] && <Panel image={extra[0]} w={2.9} x={3.9} y={0.95} z={-2.6} turn={-0.4} glow={p.glow} />}
      {extra[1] && <Panel image={extra[1]} w={2.6} x={0.35} y={1.35} z={-3.1} turn={0.18} glow={p.glow} />}
      {p.phone && <Panel image={p.phone} w={0.66} x={0.2} z={0.85} turn={0.22} depth={0.07} radius={0.08} glow="#1b1b1b" />}
    </>
  )
}

function Hall({ projects, progress }) {
  const { camera, size, scene } = useThree()
  const groups = useRef([])
  const mirrors = useRef([])
  const floor = useRef()
  const light = useRef()
  const pointer = useRef({ x: 0, y: 0 })
  const at = useRef(null)
  const colors = useMemo(() => projects.map((p) => new THREE.Color(p.color)), [projects])
  const mix = useMemo(() => new THREE.Color(), [])

  useEffect(() => {
    scene.background = new THREE.Color(projects[0].color)
    scene.fog = new THREE.Fog(projects[0].color, 8, 18)
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [scene, projects])

  useFrame((_, raw) => {
    if (!scene.fog) return
    const dt = Math.min(raw, 0.1)
    // Pause at each project, then move quickly to the next.
    const p = progress.get() * (projects.length - 1)
    const i = Math.min(Math.floor(p), projects.length - 2)
    const goal = i + smoothstep(p - i, 0.22, 0.78)
    at.current = at.current === null ? goal : damp(at.current, goal, 7, dt)
    const t = at.current

    const aspect = size.width / size.height
    const tall = aspect < 1.1
    const dist = tall ? 6.3 / aspect : 6.6 * Math.max(1, 1.95 / aspect)
    const x = tall ? 1.75 : 0
    const y = tall ? 0.1 : -0.1
    // On phones the text sits below, so slide the whole view up to make room.
    // Shorter phones have less room above the text, so they need a bigger shift.
    const lift = 0.2 + 0.1 * Math.min(Math.max((aspect - 0.48) / 0.14, 0), 1)
    if (tall) camera.setViewOffset(size.width, size.height, 0, size.height * lift, size.width, size.height)
    else if (camera.view) camera.clearViewOffset()
    camera.position.x = damp(camera.position.x, x + pointer.current.x * 0.35, 5, dt)
    camera.position.y = damp(camera.position.y, y - pointer.current.y * 0.15, 5, dt)
    camera.position.z = dist - t * GAP
    camera.rotation.y = -pointer.current.x * 0.03

    // Each project slides aside like a door as you pass it.
    projects.forEach((_, n) => {
      const past = Math.max(0, t - n)
      groups.current[n].position.x = mirrors.current[n].position.x = past * 6.5
      groups.current[n].visible = mirrors.current[n].visible = past < 0.95 && n - t < 1.6
    })

    const a = Math.min(Math.max(Math.floor(t), 0), projects.length - 1)
    mix.copy(colors[a]).lerp(colors[Math.min(a + 1, projects.length - 1)], t - a)
    scene.background.copy(mix)
    scene.fog.color.copy(mix)
    scene.fog.near = dist + 1.5
    scene.fog.far = dist + 21
    floor.current.material.color.copy(mix).multiplyScalar(0.62)
    floor.current.position.z = camera.position.z - 20
    light.current.position.z = lerp(4, 4 - GAP, t)
  })

  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight ref={light} position={[-2, 4, 4]} intensity={90} />
      {projects.map((p, n) => (
        <group key={p.slug} position-z={-n * GAP}>
          <group ref={(g) => { if (g) groups.current[n] = g }}><Exhibit p={p} /></group>
          {/* The same objects upside down, seen through the floor, make the reflection. */}
          <group position-y={FLOOR * 2} scale-y={-1}>
            <group ref={(g) => { if (g) mirrors.current[n] = g }}><Exhibit p={p} /></group>
          </group>
        </group>
      ))}
      <mesh ref={floor} rotation-x={-Math.PI / 2} position-y={FLOOR}>
        <planeGeometry args={[120, 90]} />
        <meshBasicMaterial transparent opacity={0.84} />
      </mesh>
    </>
  )
}

export default function ShowcaseScene({ projects, progress, active }) {
  return (
    <Canvas flat dpr={[1, 1.75]} frameloop={active ? 'always' : 'never'} camera={{ fov: 35, position: [0, 0, 7], far: 60 }} style={{ pointerEvents: 'none' }}>
      <Hall projects={projects} progress={progress} />
    </Canvas>
  )
}
