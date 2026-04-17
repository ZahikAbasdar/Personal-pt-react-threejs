import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface SceneProps {
  scrollY: number
}

function FloatingOrb({ scrollY }: SceneProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const t = useRef(0)

  useFrame((_, delta) => {
    t.current += delta * 0.4
    if (meshRef.current) {
      meshRef.current.rotation.x = t.current * 0.3
      meshRef.current.rotation.y = t.current * 0.5
    }
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t.current * 0.6) * 0.15 - scrollY * 0.003
      groupRef.current.rotation.y = scrollY * 0.001
    }
  })

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.32, 128, 16, 2, 3]} />
        <MeshDistortMaterial
          color="#6c63ff"
          distort={0.25}
          speed={1.5}
          roughness={0.1}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>
    </group>
  )
}

function Particles() {
  const count = 80
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const t = useRef(0)

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5
      speeds[i] = Math.random() * 0.5 + 0.3
    }
    return { positions, speeds }
  }, [])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((_, delta) => {
    t.current += delta
    if (!meshRef.current) return
    for (let i = 0; i < count; i++) {
      const x = positions[i * 3]
      const y = positions[i * 3 + 1] + Math.sin(t.current * speeds[i] + i) * 0.003
      const z = positions[i * 3 + 2]
      dummy.position.set(x, y, z)
      dummy.scale.setScalar(0.03 + Math.sin(t.current * speeds[i]) * 0.01)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshBasicMaterial color="#6c63ff" transparent opacity={0.4} />
    </instancedMesh>
  )
}

function RingDecor() {
  const ref = useRef<THREE.Mesh>(null)
  const t = useRef(0)
  useFrame((_, delta) => {
    t.current += delta * 0.15
    if (ref.current) {
      ref.current.rotation.x = t.current
      ref.current.rotation.z = t.current * 0.4
    }
  })
  return (
    <mesh ref={ref} position={[0, 0, -1]}>
      <torusGeometry args={[2.2, 0.008, 8, 60]} />
      <meshBasicMaterial color="#ff6584" transparent opacity={0.25} />
    </mesh>
  )
}

export default function Scene({ scrollY }: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, -3, 2]} intensity={0.6} color="#6c63ff" />
      <FloatingOrb scrollY={scrollY} />
      <Particles />
      <RingDecor />
    </>
  )
}
