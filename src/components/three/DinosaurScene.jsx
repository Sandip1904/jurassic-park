import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei'
import * as THREE from 'three'

// Build a low-poly dinosaur from primitives. ~5x lighter than GLTF, no asset deps.
function Dinosaur({ color = '#7cb342', accent = '#33691e', pose = 'walk' }) {
  const group = useRef()
  const head = useRef()
  const tail = useRef()
  const legL = useRef()
  const legR = useRef()

  useFrame((s) => {
    const t = s.clock.elapsedTime
    if (group.current) {
      group.current.position.y = -0.4 + Math.sin(t * 1.2) * 0.04
      group.current.rotation.y = Math.sin(t * 0.2) * 0.15
    }
    if (head.current) {
      head.current.rotation.z = Math.sin(t * 0.8) * 0.05
      head.current.rotation.y = Math.sin(t * 0.6) * 0.08
    }
    if (tail.current) {
      tail.current.rotation.y = Math.sin(t * 1.5) * 0.18
    }
    if (legL.current) {
      legL.current.rotation.x = Math.sin(t * 1.4) * 0.4
    }
    if (legR.current) {
      legR.current.rotation.x = -Math.sin(t * 1.4) * 0.4
    }
  })

  return (
    <group ref={group}>
      {/* Body */}
      <mesh castShadow position={[0, 0.9, 0]} scale={[1.6, 1, 1]}>
        <sphereGeometry args={[0.7, 18, 14]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} />
      </mesh>
      {/* Tail */}
      <group ref={tail} position={[-1.1, 0.95, 0]}>
        <mesh castShadow position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.35, 1.4, 12]} />
          <meshStandardMaterial color={accent} roughness={0.6} />
        </mesh>
      </group>
      {/* Neck */}
      <mesh castShadow position={[0.9, 1.45, 0]} rotation={[0, 0, -0.35]}>
        <cylinderGeometry args={[0.18, 0.3, 1, 10]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
      {/* Head */}
      <group ref={head} position={[1.4, 1.85, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.4, 0.45]} />
          <meshStandardMaterial color={color} roughness={0.5} />
        </mesh>
        <mesh position={[0.3, 0, 0.12]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a1a" emissive="#9ccc65" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0.3, 0, -0.12]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a1a" emissive="#9ccc65" emissiveIntensity={0.2} />
        </mesh>
      </group>
      {/* Legs */}
      <mesh ref={legL} castShadow position={[0.55, 0.15, 0.3]}>
        <capsuleGeometry args={[0.13, 0.55, 4, 8]} />
        <meshStandardMaterial color={accent} roughness={0.7} />
      </mesh>
      <mesh ref={legR} castShadow position={[0.55, 0.15, -0.3]}>
        <capsuleGeometry args={[0.13, 0.55, 4, 8]} />
        <meshStandardMaterial color={accent} roughness={0.7} />
      </mesh>
      <mesh castShadow position={[-0.55, 0.15, 0.3]}>
        <capsuleGeometry args={[0.13, 0.55, 4, 8]} />
        <meshStandardMaterial color={accent} roughness={0.7} />
      </mesh>
      <mesh castShadow position={[-0.55, 0.15, -0.3]}>
        <capsuleGeometry args={[0.13, 0.55, 4, 8]} />
        <meshStandardMaterial color={accent} roughness={0.7} />
      </mesh>
      {/* Back spikes (optional flavor) */}
      {pose === 'spikes' &&
        Array.from({ length: 6 }).map((_, i) => (
          <mesh
            key={i}
            castShadow
            position={[-0.7 + i * 0.25, 1.55, 0]}
            rotation={[0, 0, 0.3]}
          >
            <coneGeometry args={[0.08, 0.35, 6]} />
            <meshStandardMaterial color="#bf360c" roughness={0.6} />
          </mesh>
        ))}
    </group>
  )
}

function Volcano({ position = [-8, 0, -10] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <coneGeometry args={[4, 5, 12]} />
        <meshStandardMaterial color="#1a1a1a" roughness={1} />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <torusGeometry args={[0.6, 0.18, 8, 16]} />
        <meshStandardMaterial color="#ff6f00" emissive="#bf360c" emissiveIntensity={1.2} />
      </mesh>
    </group>
  )
}

function Trees({ count = 24 }) {
  const ref = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const positions = useMemo(() => {
    const out = []
    let s = 9876
    const r = () => {
      s = (s * 1103 + 12345) % 99991
      return s / 99991
    }
    for (let i = 0; i < count; i++) {
      const rad = 4 + r() * 18
      const a = r() * Math.PI * 2
      out.push([Math.cos(a) * rad, r(), Math.sin(a) * rad, r()])
    }
    return out
  }, [count])

  useFrame(() => {
    if (!ref.current) return
    positions.forEach((p, i) => {
      dummy.position.set(p[0], p[1] * 0.3, p[2])
      dummy.scale.set(0.6 + p[3] * 0.8, 1 + p[3] * 1.4, 0.6 + p[3] * 0.8)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[null, null, count]} castShadow>
      <coneGeometry args={[0.8, 2.5, 7]} />
      <meshStandardMaterial color="#1b5e20" roughness={0.9} />
    </instancedMesh>
  )
}

function Label({ children, position }) {
  return (
    <Html position={position} center distanceFactor={10} className="pointer-events-none">
      <div className="px-2 py-1 rounded-md bg-jungle-950/80 border border-jungle-500/40 text-jungle-100 text-[10px] font-mono uppercase tracking-widest whitespace-nowrap">
        {children}
      </div>
    </Html>
  )
}

function DinosaurScene({ species }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [4, 2.4, 5.5], fov: 45 }}
      performance={{ min: 0.5 }}
    >
      <color attach="background" args={['#0a1f0a']} />
      <fog attach="fog" args={['#0a1f0a', 8, 28]} />
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 8, 4]}
        intensity={1.3}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-4, 4, 0]} color="#ff8f00" intensity={1.4} distance={10} />

      <Suspense fallback={null}>
        <Environment preset="forest" />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <circleGeometry args={[40, 64]} />
          <meshStandardMaterial color="#0d2410" roughness={1} />
        </mesh>
        <Trees count={26} />
        <Volcano position={[-12, -0.5, -14]} />

        <Dinosaur
          color={species?.color || '#7cb342'}
          accent={species?.accent || '#33691e'}
          pose={species?.pose || 'walk'}
        />
        <ContactShadows
          position={[0, -0.48, 0]}
          opacity={0.5}
          scale={6}
          blur={2}
          far={4}
        />

        {species?.label && <Label position={[0, 2.4, 0]}>{species.label}</Label>}
      </Suspense>

      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={11}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate
        autoRotateSpeed={0.6}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  )
}

export default DinosaurScene
