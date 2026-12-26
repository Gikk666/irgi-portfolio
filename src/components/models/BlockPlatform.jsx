import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, Matrix4 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { fnv1a } from '../../lib/hash'

const GRID = 15
const CELL = 0.4
const HEIGHT = 0.9
const WAVE_TIME = 1.8 // detik

const matrix = new Matrix4()
const color = new Color()

/** Susunan balok: rata di tengah, makin ke tepi makin acak dan rendah. */
const BLOCKS = Array.from({ length: GRID * GRID }, (_, index) => {
  const x = (index % GRID) - (GRID - 1) / 2
  const z = Math.floor(index / GRID) - (GRID - 1) / 2
  const distance = Math.hypot(x, z)
  const random = (fnv1a(`stage${x},${z}`) % 100) / 100
  const flat = distance < 2.6
  return {
    x: x * CELL,
    z: z * CELL,
    distance,
    y: flat ? 0 : -0.04 - random * 0.12 * (distance - 2),
    lit: !flat && random > 0.8 && distance < 6.2,
    fade: Math.max(0, 1 - distance / 7.6) ** 1.1,
  }
}).filter((block) => block.distance < 7.5)

const PLAIN = BLOCKS.filter((block) => !block.lit)
const LIT = BLOCKS.filter((block) => block.lit)

/**
 * Panggung balok di bawah model. Setiap kali `pulse` berubah,
 * gelombang cahaya menyebar dari tengah ke tepi.
 */
export default function BlockPlatform({ pulse, animate }) {
  const plainRef = useRef(null)
  const litRef = useRef(null)
  const age = useRef(-1)
  const geometry = useMemo(
    () => new RoundedBoxGeometry(CELL * 0.95, HEIGHT, CELL * 0.95, 2, 0.022),
    [],
  )

  const update = (time) => {
    const paint = (mesh, blocks, tint) => {
      blocks.forEach((block, index) => {
        const phase = block.distance - time * 8.5
        const strength = time < 0 ? 0 : Math.exp(-(phase * phase) / 0.9) * Math.exp(-time * 1.5)
        matrix.makeTranslation(block.x, block.y - HEIGHT / 2 - strength * 0.08, block.z)
        mesh.setMatrixAt(index, matrix)
        color.set(tint).multiplyScalar(block.fade)
        color.r += strength * 0.08
        color.g += strength * 0.35
        color.b += strength
        mesh.setColorAt(index, color)
      })
      mesh.instanceMatrix.needsUpdate = true
      mesh.instanceColor.needsUpdate = true
    }
    paint(plainRef.current, PLAIN, '#1a2350')
    paint(litRef.current, LIT, '#4f8bff')
  }

  useLayoutEffect(() => update(-1), [])

  useEffect(() => {
    if (animate && pulse > 0) age.current = 0
  }, [pulse, animate])

  useFrame((_, delta) => {
    if (age.current < 0) return
    age.current += delta
    if (age.current > WAVE_TIME) age.current = -1
    update(age.current)
  })

  return (
    <>
      <instancedMesh ref={plainRef} args={[geometry, undefined, PLAIN.length]} receiveShadow>
        <meshStandardMaterial roughness={0.82} />
      </instancedMesh>
      <instancedMesh ref={litRef} args={[geometry, undefined, LIT.length]}>
        <meshBasicMaterial />
      </instancedMesh>
    </>
  )
}
