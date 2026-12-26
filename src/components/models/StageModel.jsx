import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import {
  Box3,
  LoopOnce,
  LoopRepeat,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PropertyBinding,
  Quaternion,
  SkinnedMesh,
  Vector3,
} from 'three'
import { clone as cloneWithSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js'

const STAGE_WIDTH = 2 // lebar maksimum di panggung

/** Hitung data model langsung dari filenya, jadi angkanya selalu benar. */
function measure(scene, animations) {
  const materials = new Set()
  const bones = new Set()
  let triangles = 0

  scene.traverse((node) => {
    if (node.isBone) bones.add(node.uuid)
    if (!node.isMesh) return
    const { index, attributes } = node.geometry
    triangles += (index ? index.count : attributes.position.count) / 3
    for (const material of [node.material].flat()) materials.add(material.uuid)
  })

  return {
    triangles: Math.round(triangles),
    bones: bones.size,
    materials: materials.size,
    clips: animations.map((clip) => clip.name),
  }
}

/** Skala dan posisi agar model berdiri di tengah panggung, apa pun ukuran aslinya. */
function fitToStage(object, stageHeight) {
  object.updateWorldMatrix(true, true)
  const box = new Box3().setFromObject(object)
  const size = box.getSize(new Vector3())
  const center = box.getCenter(new Vector3())
  const widest = Math.max(size.x, size.z, 0.001)
  const scale = Math.min(stageHeight / Math.max(size.y, 0.001), STAGE_WIDTH / widest)
  return {
    scale,
    position: [-center.x * scale, -box.min.y * scale, -center.z * scale],
  }
}

/* Material pengganti untuk mode Clay dan Wireframe. */
const clay = new MeshStandardMaterial({ color: '#c3cdec', roughness: 0.88 })
const wireBase = new MeshBasicMaterial({
  color: '#0a1130',
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 1,
})
const wireLines = new MeshBasicMaterial({
  color: '#8fbcff',
  wireframe: true,
  transparent: true,
  opacity: 0.7,
})

/** Siapkan salinan garis (wireframe) untuk setiap mesh, awalnya disembunyikan. */
function prepareMeshes(object) {
  const meshes = []
  object.traverse((node) => {
    if (node.isMesh) meshes.push(node)
  })

  return meshes.map((mesh) => {
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.frustumCulled = false

    const wire = mesh.isSkinnedMesh
      ? new SkinnedMesh(mesh.geometry, wireLines)
      : new Mesh(mesh.geometry, wireLines)
    if (mesh.isSkinnedMesh) wire.bind(mesh.skeleton, mesh.bindMatrix)
    wire.frustumCulled = false
    wire.visible = false
    mesh.add(wire)

    return { mesh, wire, original: mesh.material }
  })
}

export default function StageModel({
  url,
  height = 2,
  clip,
  surface,
  lookBone,
  animate,
  onMeasure,
  onClipEnd,
}) {
  const group = useRef(null)
  const { scene, animations } = useGLTF(url)
  const invalidate = useThree((state) => state.invalidate)

  const model = useMemo(() => cloneWithSkeleton(scene), [scene])
  const parts = useMemo(() => prepareMeshes(model), [model])
  const placement = useMemo(() => fitToStage(model, height), [model, height])

  const { actions, mixer } = useAnimations(animations, group)

  useEffect(() => {
    onMeasure(measure(scene, animations))
  }, [scene, animations, onMeasure])

  // Ganti tampilan permukaan: Shaded, Clay, atau Wireframe.
  useLayoutEffect(() => {
    for (const { mesh, wire, original } of parts) {
      mesh.material = { shaded: original, clay, wireframe: wireBase }[surface]
      wire.visible = surface === 'wireframe'
    }
    invalidate()
  }, [parts, surface, invalidate])

  // Pindah animasi dengan perpindahan halus (crossfade).
  useEffect(() => {
    const action = actions[clip.name]
    if (!action) return undefined

    action.reset()
    action.setLoop(clip.once ? LoopOnce : LoopRepeat, clip.once ? 1 : Infinity)
    action.clampWhenFinished = true
    action.fadeIn(0.28).play()

    const finish = (event) => {
      if (event.action === action) onClipEnd()
    }
    mixer.addEventListener('finished', finish)

    // Pengguna memilih "reduce motion": cukup tampilkan satu pose diam.
    if (!animate) {
      action.setEffectiveWeight(1)
      mixer.update(action.getClip().duration * 0.45)
      action.paused = true
      invalidate()
    }

    return () => {
      mixer.removeEventListener('finished', finish)
      action.fadeOut(0.28)
    }
  }, [actions, mixer, clip, animate, onClipEnd, invalidate])

  useLookAtPointer(model, animate ? lookBone : null)

  return (
    <group ref={group} dispose={null}>
      <primitive object={model} {...placement} />
    </group>
  )
}

/* ---------- Kepala mengikuti kursor ---------- */

const headPosition = new Vector3()
const lookPoint = new Vector3()
const parentRotation = new Quaternion()
const turn = new Quaternion()
const tilt = new Quaternion()
const UP = new Vector3(0, 1, 0)
const RIGHT = new Vector3(1, 0, 0)

function useLookAtPointer(model, boneName) {
  const bone = useMemo(
    () => (boneName ? model.getObjectByName(PropertyBinding.sanitizeNodeName(boneName)) : null),
    [model, boneName],
  )
  const pointer = useRef({ x: 0, y: 0, seen: false })
  const angle = useRef({ yaw: 0, pitch: 0 })

  useEffect(() => {
    if (!bone) return undefined
    const move = (event) => {
      if (event.pointerType !== 'mouse') return
      pointer.current = { x: event.clientX, y: event.clientY, seen: true }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [bone])

  // Dijalankan setelah animasi diperbarui, jadi gerakannya saling menambah.
  useFrame(({ camera, gl }, delta) => {
    if (!bone) return

    let yaw = 0
    let pitch = 0
    if (pointer.current.seen) {
      const box = gl.domElement.getBoundingClientRect()
      lookPoint
        .set(
          ((pointer.current.x - box.left) / box.width) * 2 - 1,
          -((pointer.current.y - box.top) / box.height) * 2 + 1,
          0.5,
        )
        .unproject(camera)
        .sub(camera.position)
        .normalize()
        .multiplyScalar(camera.position.length() * 0.62)
        .add(camera.position)

      bone.getWorldPosition(headPosition)
      lookPoint.sub(headPosition)
      yaw = Math.atan2(lookPoint.x, lookPoint.z)
      pitch = -Math.atan2(lookPoint.y, Math.hypot(lookPoint.x, lookPoint.z))
      // Kalau kursor ada di belakang model, kepala kembali lurus.
      if (Math.abs(yaw) > 2) yaw = pitch = 0
    }

    const current = angle.current
    current.yaw = MathUtils.damp(current.yaw, MathUtils.clamp(yaw, -0.95, 0.95) * 0.7, 6, delta)
    current.pitch = MathUtils.damp(current.pitch, MathUtils.clamp(pitch, -0.4, 0.4) * 0.8, 6, delta)

    bone.parent.getWorldQuaternion(parentRotation)
    turn.setFromAxisAngle(UP, current.yaw).multiply(tilt.setFromAxisAngle(RIGHT, current.pitch))
    turn.premultiply(parentRotation.clone().invert()).multiply(parentRotation)
    bone.quaternion.premultiply(turn)
  })
}
