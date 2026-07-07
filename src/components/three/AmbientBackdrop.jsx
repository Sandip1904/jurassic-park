import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, Sparkles, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

// ---------- Reusable leaf cluster (instanced for perf) ----------
function FernField({ count = 80, radius = 18 }) {
  const ref = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  // Build deterministic positions
  const positions = useMemo(() => {
    const out = []
    let s = 1234567
    const rand = () => {
      s = (s * 9301 + 49297) % 233280
      return s / 233280
    }
    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(rand()) * radius
      const a = rand() * Math.PI * 2
      out.push([Math.cos(a) * r, -1.5, Math.sin(a) * r, rand()])
    }
    return out
  }, [count, radius])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    positions.forEach((p, i) => {
      dummy.position.set(p[0], p[1] + Math.sin(t * 0.6 + i) * 0.05, p[2])
      dummy.rotation.set(0, p[3] * Math.PI * 2, p[3] * 0.3)
      const s = 0.3 + p[3] * 0.6
      dummy.scale.set(s, s, s)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[null, null, count]} castShadow={false} receiveShadow={false}>
      <coneGeometry args={[0.15, 1.2, 6]} />
      <meshStandardMaterial color="#3a6b1f" roughness={0.9} metalness={0} />
    </instancedMesh>
  )
}

// ---------- Particle motes (light dust drifting) ----------
function Motes({ count = 60 }) {
  const ref = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const seeds = useMemo(() => {
    const arr = []
    let s = 7777
    const r = () => {
      s = (s * 1103 + 12345) % 99991
      return s / 99991
    }
    for (let i = 0; i < count; i++)
      arr.push([r() * 30 - 15, r() * 10 - 2, r() * 30 - 15, r()])
    return arr
  }, [count])

  useFrame((s) => {
    if (!ref.current) return
    const t = s.clock.elapsedTime
    seeds.forEach((p, i) => {
      dummy.position.set(
        p[0] + Math.sin(t * 0.3 + i) * 0.4,
        p[1] + ((t * 0.2 + p[3] * 5) % 8) - 2,
        p[2] + Math.cos(t * 0.3 + i) * 0.4
      )
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[null, null, count]}>
      <sphereGeometry args={[0.04, 6, 6]} />
      <meshBasicMaterial color="#d7ffb0" transparent opacity={0.65} />
    </instancedMesh>
  )
}

// ---------- Floating glass crystal in the background ----------
function Crystal() {
  const ref = useRef()
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.y = s.clock.elapsedTime * 0.2
    ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.4) * 0.15
  })
  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={1.2}>
      <mesh ref={ref} position={[8, 4, -10]}>
        <octahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial
          color="#9ccc65"
          emissive="#3a6b1f"
          emissiveIntensity={0.3}
          roughness={0.15}
          metalness={0.6}
          flatShading
        />
      </mesh>
    </Float>
  )
}

// ---------- Animated DNA helix silhouette ----------
function Helix() {
  const ref = useRef()
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.y = s.clock.elapsedTime * 0.3
  })
  const pairs = useMemo(() => Array.from({ length: 18 }, (_, i) => i), [])
  return (
    <group ref={ref} position={[-9, 2, -8]}>
      {pairs.map((i) => {
        const t = i * 0.4
        const y = i * 0.5 - 4
        return (
          <group key={i} position={[0, y, 0]}>
            <mesh position={[Math.cos(t), 0, Math.sin(t)]}>
              <sphereGeometry args={[0.12, 10, 10]} />
              <meshStandardMaterial color="#9ccc65" emissive="#33691e" emissiveIntensity={0.5} />
            </mesh>
            <mesh position={[-Math.cos(t), 0, -Math.sin(t)]}>
              <sphereGeometry args={[0.12, 10, 10]} />
              <meshStandardMaterial color="#558b2f" emissive="#1b5e20" emissiveIntensity={0.5} />
            </mesh>
            <mesh rotation={[0, t, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 1.6, 6]} />
              <meshStandardMaterial color="#c5e1a5" transparent opacity={0.4} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

// ---------- Animated terrain ring ----------
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]} receiveShadow>
      <circleGeometry args={[60, 64]} />
      <meshStandardMaterial color="#0d2410" roughness={1} metalness={0} />
    </mesh>
  )
}

// ---------- Floating logos around ----------
function Ring() {
  const ref = useRef()
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.z = s.clock.elapsedTime * 0.05
  })
  const dots = useMemo(() => Array.from({ length: 16 }, (_, i) => i), [])
  return (
    <group ref={ref} position={[0, -1, 0]}>
      {dots.map((i) => {
        const a = (i / 16) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 12, 0.05, Math.sin(a) * 12]}>
            <cylinderGeometry args={[0.08, 0.08, 0.2, 12]} />
            <meshStandardMaterial color="#9ccc65" emissive="#558b2f" emissiveIntensity={0.4} />
          </mesh>
        )
      })}
    </group>
  )
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 14]} fov={55} />
      <ambientLight intensity={0.25} color="#7cb342" />
      <directionalLight
        position={[8, 12, 6]}
        intensity={1.2}
        color="#fff3c4"
        castShadow={false}
      />
      <pointLight position={[-6, 4, -4]} color="#9ccc65" intensity={2} distance={20} />
      <pointLight position={[6, 2, 4]} color="#ff8f00" intensity={1.2} distance={14} />

      <Stars radius={60} depth={40} count={1500} factor={3} fade speed={0.6} />
      <Sparkles count={80} scale={20} size={2} speed={0.3} color="#9ccc65" />
      <Motes count={60} />
      <FernField count={70} radius={16} />
      <Ground />
      <Ring />
      <Helix />
      <Crystal />

      <fog attach="fog" args={['#050a05', 14, 38]} />
    </>
  )
}

export default function AmbientBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-jungle-950/30 via-transparent to-jungle-950/70" />
    </div>
  )
}
