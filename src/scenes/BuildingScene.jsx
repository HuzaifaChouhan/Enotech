import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import StructuralModel from './StructuralModel'

function RigCamera({ progressRef, base = [6.4, 3.1, 8.8], target = [0, 0.75, 0] }) {
  const mouse = useRef({ x: 0, y: 0 })
  const { camera } = useThree()

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame(() => {
    const t = progressRef.current
    const dolly = 1 - t * 0.12
    const tx = base[0] * dolly + mouse.current.x * 0.3
    const ty = base[1] + mouse.current.y * 0.15
    const tz = base[2] * dolly
    camera.position.x += (tx - camera.position.x) * 0.045
    camera.position.y += (ty - camera.position.y) * 0.045
    camera.position.z += (tz - camera.position.z) * 0.045
    camera.lookAt(target[0], target[1] - t * 0.08, target[2])
  })

  return null
}

export default function BuildingScene({ progressRef, className = '' }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [6.4, 3.1, 8.8], fov: 32 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 6, 4]} intensity={1.1} color={'#F5F1E8'} />
        <directionalLight position={[-4, 2, -3]} intensity={0.35} color={'#1677FF'} />
        <Suspense fallback={null}>
          <StructuralModel progressRef={progressRef} />
        </Suspense>
        <RigCamera progressRef={progressRef} />
      </Canvas>
    </div>
  )
}
