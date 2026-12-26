import { Suspense, useEffect, useImperativeHandle, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { NeutralToneMapping, Vector3 } from 'three'
import BlockPlatform from './BlockPlatform'
import StageModel from './StageModel'

const TARGET = new Vector3(0, 0.94, 0) // titik yang dikelilingi kamera
const START_VIEW = { azimuth: 0.16, polar: 1.42 }
const KEY_STEP = 0.35 // radian per tekan tombol panah

/**
 * Atur jarak kamera sesuai bentuk layar, dan geser gambarnya di desktop
 * supaya model berdiri di antara judul (kiri atas) dan panel (kanan).
 */
function CameraRig({ panelWidth }) {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    const visibleWidth = size.width - panelWidth
    const aspect = visibleWidth / size.height
    const distance = panelWidth ? 7.1 : 6.3 * Math.max(1, 0.8 / aspect)
    const shiftX = panelWidth * 0.24
    const shiftY = panelWidth ? -size.height * 0.055 : -size.height * 0.02
    camera.position.sub(TARGET).setLength(distance).add(TARGET)
    camera.setViewOffset(size.width, size.height, shiftX, shiftY, size.width, size.height)
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, size, panelWidth, invalidate])

  return null
}

/** Cahaya studio: putih dari depan, biru dan ungu dari belakang. */
function StudioLights() {
  return (
    <>
      <hemisphereLight args={['#a9c2ff', '#0a1233', 0.9]} />
      <directionalLight
        position={[-2.6, 4.6, 4.2]}
        intensity={2.9}
        color="#f4f8ff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
        shadow-camera-left={-2.4}
        shadow-camera-right={2.4}
        shadow-camera-top={3}
        shadow-camera-bottom={-1.2}
      />
      <directionalLight position={[-4, 2.2, -4]} intensity={2.6} color="#3d78ff" />
      <directionalLight position={[4.2, 1.8, -3.4]} intensity={2.4} color="#a58bff" />
      <Environment frames={1} resolution={128}>
        <Lightformer form="rect" intensity={1.5} position={[-3, 3, 4]} scale={[4, 3, 1]} color="#eaf2ff" />
        <Lightformer form="rect" intensity={2.2} position={[-5, 1, -2]} scale={[2, 5, 1]} color="#3f7bff" />
        <Lightformer form="rect" intensity={1.8} position={[5, 1, -1]} scale={[2, 5, 1]} color="#a48bff" />
      </Environment>
    </>
  )
}

/**
 * Panggung 3D. File ini berisi Three.js yang cukup besar, jadi hanya diunduh
 * saat pengunjung mendekati section 3D Models (lihat sections/Models.jsx).
 */
export default function ModelStage({
  ref,
  model,
  clip,
  surface,
  turntable,
  pulse,
  active,
  animate,
  panelWidth,
  onMeasure,
  onClipEnd,
}) {
  const controls = useRef(null)

  const rotate = (amount) => {
    const orbit = controls.current
    orbit?.setAzimuthalAngle(orbit.getAzimuthalAngle() + amount)
  }

  useImperativeHandle(ref, () => ({
    reset() {
      controls.current?.setAzimuthalAngle(START_VIEW.azimuth)
      controls.current?.setPolarAngle(START_VIEW.polar)
    },
  }))

  const handleKey = (event) => {
    if (event.key === 'ArrowLeft') rotate(-KEY_STEP)
    else if (event.key === 'ArrowRight') rotate(KEY_STEP)
    else return
    event.preventDefault()
  }

  return (
    <div
      role="group"
      tabIndex={0}
      aria-label="Penampil model 3D. Tekan panah kiri atau kanan untuk memutar model."
      onKeyDown={handleKey}
      className="stage-canvas absolute inset-0"
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 1.75]}
        frameloop={active ? (animate ? 'always' : 'demand') : 'never'}
        camera={{ fov: 30, position: [0.9, 1.75, 6.2], near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, toneMapping: NeutralToneMapping }}
      >
        <CameraRig panelWidth={panelWidth} />
        <StudioLights />
        <BlockPlatform pulse={pulse} animate={animate} />
        <Suspense fallback={null}>
          <StageModel
            key={model.url}
            url={model.url}
            height={model.height}
            lookBone={model.lookBone}
            clip={clip}
            surface={surface}
            animate={animate}
            onMeasure={onMeasure}
            onClipEnd={onClipEnd}
          />
        </Suspense>
        <OrbitControls
          ref={controls}
          target={TARGET}
          enablePan={false}
          enableZoom={false}
          enableDamping={animate}
          minPolarAngle={0.85}
          maxPolarAngle={1.56}
          autoRotate={turntable && animate}
          autoRotateSpeed={2.4}
        />
      </Canvas>
    </div>
  )
}
