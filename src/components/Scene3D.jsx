import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Sparkles, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { useScrollProgress, useMouseParallax } from '../hooks/useScrollProgress'

const VIOLET = new THREE.Color('#8B5CF6')
const EMBER = new THREE.Color('#FF7A45')

function NexusCore() {
  const coreRef = useRef()
  const cageRef = useRef()
  const lightRef = useRef()
  const groupRef = useRef()
  const scroll = useScrollProgress()
  const mouse = useMouseParallax()
  const introDone = useRef(0)
  const tmpColor = useMemo(() => new THREE.Color(), [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const p = scroll.current // 0 -> 1 across whole page

    // Entrance animation: scale/rotate in over first ~1.4s
    introDone.current = Math.min(introDone.current + delta / 1.4, 1)
    const ease = 1 - Math.pow(1 - introDone.current, 3)

    if (groupRef.current) {
      // Parallax: core drifts and shrinks slightly as user scrolls down the page
      groupRef.current.position.y = THREE.MathUtils.lerp(0.4, -1.6, p) * ease
      groupRef.current.position.x = THREE.MathUtils.lerp(0, -1.1, Math.min(p * 2.2, 1))
      const baseScale = THREE.MathUtils.lerp(1, 0.62, p)
      groupRef.current.scale.setScalar(baseScale * ease)
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.22 + p * Math.PI * 1.4
      coreRef.current.rotation.x = Math.sin(t * 0.15) * 0.15 + mouse.current.y * 0.35
      coreRef.current.rotation.z += (mouse.current.x * 0.4 - coreRef.current.rotation.z) * 0.02

      tmpColor.copy(VIOLET).lerp(EMBER, p)
      coreRef.current.material.color.copy(tmpColor)
      coreRef.current.material.emissive.copy(tmpColor).multiplyScalar(0.25)
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.14 - p * Math.PI
      cageRef.current.rotation.x = t * 0.08
    }

    if (lightRef.current) {
      tmpColor.copy(VIOLET).lerp(EMBER, p)
      lightRef.current.color.copy(tmpColor)
      lightRef.current.position.x = mouse.current.x * 3
      lightRef.current.position.y = 2 + mouse.current.y * 1.5
    }
  })

  return (
    <group ref={groupRef}>
      <pointLight ref={lightRef} position={[2, 2, 3]} intensity={12} color="#8B5CF6" distance={12} />

      {/* Faceted glass core */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshPhysicalMaterial
          color="#8B5CF6"
          emissive="#3d2a70"
          emissiveIntensity={0.25}
          roughness={0.12}
          metalness={0.1}
          transmission={0.85}
          thickness={1.4}
          ior={1.4}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Inner counter-rotating wireframe cage */}
      <mesh ref={cageRef} scale={1.42}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#E7E6E1" wireframe transparent opacity={0.18} />
      </mesh>
    </group>
  )
}

function Dust() {
  const scroll = useScrollProgress()
  const ref = useRef()
  useFrame(() => {
    if (ref.current) {
      // Background dust drifts slower than the core -> parallax depth layer
      ref.current.position.y = THREE.MathUtils.lerp(0, 2.2, scroll.current)
      ref.current.rotation.y += 0.0006
    }
  })
  return (
    <group ref={ref}>
      <Sparkles count={140} scale={9} size={2.2} speed={0.25} color="#A78BFA" opacity={0.6} />
      <Sparkles count={70} scale={13} size={1.4} speed={0.15} color="#FF7A45" opacity={0.35} />
    </group>
  )
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.8]}
      >
        <ambientLight intensity={0.35} />
        <spotLight
          position={[-4, 5, 4]}
          angle={0.35}
          penumbra={0.7}
          intensity={2.2}
          color="#FF7A45"
          castShadow
        />
        <directionalLight position={[0, 3, -4]} intensity={0.4} color="#6E7A8A" />
        <NexusCore />
        <Dust />
        <ContactShadows
          position={[0, -1.9, 0]}
          opacity={0.45}
          scale={10}
          blur={2.6}
          far={4}
          color="#000000"
        />
        <Environment preset="night" />
      </Canvas>
    </div>
  )
}
