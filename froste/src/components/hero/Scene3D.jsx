import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

/**
 * Ultra-lightweight decorative 3D layer.
 * Low-poly meshes, capped DPR, no interactions → zero lag on mobile.
 */
function Shapes() {
  const group = useRef(null)
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.05
  })

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.6}>
        <mesh position={[-3.4, 1.7, -1]}>
          <icosahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.16} roughness={0.2} metalness={0.6} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[3.5, -1.3, -2]}>
          <torusGeometry args={[0.8, 0.22, 12, 40]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.14} roughness={0.3} metalness={0.5} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={0.4} floatIntensity={2}>
        <mesh position={[2.7, 2.3, -3]}>
          <sphereGeometry args={[0.5, 20, 20]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.1} roughness={0.1} metalness={0.8} />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={1.4}>
        <mesh position={[-2.9, -1.9, -2.5]}>
          <octahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.12} roughness={0.25} metalness={0.6} />
        </mesh>
      </Float>
    </group>
  )
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 6]} intensity={1.1} />
      <pointLight position={[-4, -3, 4]} intensity={0.5} />
      <Shapes />
    </Canvas>
  )
}