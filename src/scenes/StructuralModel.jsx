import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Deterministic pseudo-random so fragmentation is stable across renders.
function seeded(i) {
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

function buildPieces() {
  const pieces = []
  const cols = [-2.2, 0, 2.2]
  const depths = [-1.1, 1.1]
  let i = 0

  // Columns
  cols.forEach((x) => {
    depths.forEach((z) => {
      pieces.push({
        id: `col-${i++}`,
        type: 'column',
        size: [0.26, 2.1, 0.26],
        finalPos: [x, 1.05, z],
        finalRot: [0, 0, 0],
        color: '#173F8A',
      })
    })
  })

  // Beams along x at top
  depths.forEach((z) => {
    pieces.push({
      id: `beamx-${i++}`,
      type: 'beam',
      size: [4.9, 0.22, 0.22],
      finalPos: [0, 2.22, z],
      finalRot: [0, 0, 0],
      color: '#242424',
    })
  })

  // Beams along z
  cols.forEach((x) => {
    pieces.push({
      id: `beamz-${i++}`,
      type: 'beam',
      size: [0.22, 0.22, 2.5],
      finalPos: [x, 2.22, 0],
      finalRot: [0, 0, 0],
      color: '#242424',
    })
  })

  // Slab
  pieces.push({
    id: `slab-${i++}`,
    type: 'slab',
    size: [5.6, 0.16, 3.0],
    finalPos: [0, 2.42, 0],
    finalRot: [0, 0, 0],
    color: '#D8D3C8',
  })

  // Base slab / foundation
  pieces.push({
    id: `base-${i++}`,
    type: 'slab',
    size: [5.6, 0.2, 3.0],
    finalPos: [0, -0.1, 0],
    finalRot: [0, 0, 0],
    color: '#D8D3C8',
  })

  // Scattered concrete blocks (debris that settle at the base edges)
  const blockCount = 5
  for (let b = 0; b < blockCount; b++) {
    const x = (seeded(b + 20) - 0.5) * 5.5
    const z = (seeded(b + 40) - 0.5) * 3.2
    pieces.push({
      id: `block-${i++}`,
      type: 'block',
      size: [0.4 + seeded(b + 60) * 0.3, 0.3, 0.4 + seeded(b + 80) * 0.3],
      finalPos: [x, -0.02, z],
      finalRot: [0, seeded(b + 100) * Math.PI, 0],
      color: '#8a8478',
    })
  }

  return pieces
}

function Piece({ piece, index, progressRef }) {
  const ref = useRef()
  const start = useMemo(() => {
    const r1 = seeded(index * 3.1)
    const r2 = seeded(index * 5.7)
    const r3 = seeded(index * 7.3)
    const spread = 1.7
    return {
      pos: [
        piece.finalPos[0] + (r1 - 0.5) * spread,
        piece.finalPos[1] + 0.5 + r2 * 1.1,
        piece.finalPos[2] + (r3 - 0.5) * spread,
      ],
      rot: [
        (seeded(index * 9.1) - 0.5) * (Math.PI * 0.5),
        (seeded(index * 11.3) - 0.5) * (Math.PI * 0.5),
        (seeded(index * 13.7) - 0.5) * (Math.PI * 0.5),
      ],
    }
  }, [index, piece])

  useFrame(() => {
    if (!ref.current) return
    const t = progressRef.current
    // ease
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    ref.current.position.set(
      THREE.MathUtils.lerp(start.pos[0], piece.finalPos[0], e),
      THREE.MathUtils.lerp(start.pos[1], piece.finalPos[1], e),
      THREE.MathUtils.lerp(start.pos[2], piece.finalPos[2], e)
    )
    ref.current.rotation.set(
      THREE.MathUtils.lerp(start.rot[0], piece.finalRot[0], e),
      THREE.MathUtils.lerp(start.rot[1], piece.finalRot[1], e),
      THREE.MathUtils.lerp(start.rot[2], piece.finalRot[2], e)
    )
  })

  return (
    <mesh ref={ref} castShadow receiveShadow>
      <boxGeometry args={piece.size} />
      <meshStandardMaterial color={piece.color} roughness={0.85} metalness={piece.type === 'beam' ? 0.35 : 0.05} />
    </mesh>
  )
}

function ReinforcementRings({ progressRef, positions }) {
  const refs = useRef([])
  useFrame(() => {
    const t = progressRef.current
    const local = THREE.MathUtils.clamp((t - 0.62) / 0.28, 0, 1)
    refs.current.forEach((m) => {
      if (!m) return
      m.scale.setScalar(local)
      m.material.opacity = local
    })
  })
  return (
    <>
      {positions.map((pos, idx) => (
        <mesh key={idx} ref={(el) => (refs.current[idx] = el)} position={[pos[0], pos[1], pos[2]]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.045, 8, 20]} />
          <meshStandardMaterial color="#F26A21" transparent opacity={0} roughness={0.6} />
        </mesh>
      ))}
    </>
  )
}

function ProtectionLayer({ progressRef }) {
  const ref = useRef()
  useFrame(() => {
    const t = progressRef.current
    const local = THREE.MathUtils.clamp((t - 0.8) / 0.2, 0, 1)
    if (ref.current) {
      ref.current.material.opacity = local * 0.35
      ref.current.position.y = THREE.MathUtils.lerp(1.0, 1.15, local)
    }
  })
  return (
    <mesh ref={ref} position={[0, 1, 0]}>
      <boxGeometry args={[5.9, 2.4, 3.3]} />
      <meshStandardMaterial color="#008C95" transparent opacity={0} roughness={0.3} depthWrite={false} />
    </mesh>
  )
}

export default function StructuralModel({ progressRef }) {
  const pieces = useMemo(() => buildPieces(), [])
  const columnTops = useMemo(
    () => pieces.filter((p) => p.type === 'column').map((p) => [p.finalPos[0], p.finalPos[1] + 0.5, p.finalPos[2]]),
    [pieces]
  )

  return (
    <group>
      {pieces.map((piece, idx) => (
        <Piece key={piece.id} piece={piece} index={idx} progressRef={progressRef} />
      ))}
      <ReinforcementRings progressRef={progressRef} positions={columnTops} />
      <ProtectionLayer progressRef={progressRef} />
    </group>
  )
}
