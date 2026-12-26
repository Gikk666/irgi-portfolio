import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FolderOpen, RotateCcw, Rotate3d } from 'lucide-react'
import { clipLabel, models, nameFromFile } from '../../data/models'
import { useInView } from '../../hooks/useInView'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import ErrorBoundary from '../ui/ErrorBoundary'
import Monogram from '../ui/Monogram'
import OptionGroup from '../ui/OptionGroup'
import { SectionHeading } from '../ui/Reveal'

// Three.js cukup besar, jadi baru diunduh saat section ini hampir terlihat.
const ModelStage = lazy(() => import('../models/ModelStage'))

const PANEL_WIDTH = 380
const SURFACES = [
  { value: 'shaded', label: 'Warna' },
  { value: 'clay', label: 'Polos' },
  { value: 'wireframe', label: 'Wireframe' },
]

/**
 * Tombol "Buka file .glb" untuk mencoba model sebelum dimasukkan ke website.
 * Hanya muncul saat `npm run dev`, tidak ikut tampil di website yang sudah online.
 */
const canOpenFiles = import.meta.env.DEV || import.meta.env.VITE_MODEL_TESTER === '1'

function StageMessage({ children, loading = false }) {
  return (
    <div className="absolute inset-0 grid place-items-center p-8 text-center text-fog lg:pr-[25rem]">
      <div
        role={loading ? 'status' : undefined}
        className="flex max-w-sm flex-col items-center gap-5"
      >
        <Monogram className={`size-14 text-sky ${loading ? 'animate-pulse' : ''}`} />
        <p>{children}</p>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <dt className="text-sm text-fog">{label}</dt>
      <dd className="m-0 text-lg font-semibold tabular-nums">{value ?? '...'}</dd>
    </div>
  )
}

/** Tombol pilih file .glb dari komputer (hanya untuk mode pengembangan). */
function OpenFileButton({ onOpen }) {
  const inputRef = useRef(null)

  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="stage-tool w-full bg-sky/10"
      >
        <FolderOpen aria-hidden="true" className="size-5" />
        Buka file .glb
      </button>
      <input
        ref={inputRef}
        id="glb-file"
        type="file"
        accept=".glb"
        aria-label="Pilih file .glb"
        className="hidden"
        onChange={(event) => {
          onOpen(event.target.files[0])
          event.target.value = ''
        }}
      />
    </>
  )
}

export default function Models() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const greetedRef = useRef(null)

  const near = useInView(sectionRef, { margin: '700px', once: true })
  const active = useInView(sectionRef)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const animate = !usePrefersReducedMotion()

  const [selected, setSelected] = useState(models[0])
  const [stats, setStats] = useState(null)
  const [clip, setClip] = useState({ name: null, once: false })
  const [surface, setSurface] = useState('shaded')
  const [turntable, setTurntable] = useState(false)
  const [pulse, setPulse] = useState(0)

  const restingClip = useMemo(() => {
    if (!stats?.clips.length) return null
    return stats.clips.includes(selected.defaultClip) ? selected.defaultClip : stats.clips[0]
  }, [stats, selected])

  // Setelah model selesai dimuat, sapa pengunjung sekali lalu kembali diam.
  useEffect(() => {
    if (!active || !restingClip || greetedRef.current === selected.id) return
    greetedRef.current = selected.id
    const canGreet = animate && stats.clips.includes(selected.greeting)
    setClip(canGreet ? { name: selected.greeting, once: true } : { name: restingClip, once: false })
  }, [active, animate, restingClip, selected, stats])

  const backToRest = useCallback(() => setClip({ name: restingClip, once: false }), [restingClip])

  const playClip = (name) => {
    setClip({ name, once: false })
    setPulse((count) => count + 1)
  }

  const selectModel = (model) => {
    if (model.id === selected.id) return
    setStats(null)
    setClip({ name: null, once: false })
    setSelected(model)
    setPulse((count) => count + 1)
  }

  const openFile = (file) => {
    if (!file) return
    selectModel({
      id: `${file.name}-${file.lastModified}`,
      name: nameFromFile(file.name.replace(/\.glb$/i, '')),
      url: URL.createObjectURL(file),
      description: 'Pratinjau dari komputermu sendiri. File ini tidak diunggah ke mana pun.',
      lookBone: 'Head',
    })
  }

  // Di mode pengembangan, file .glb juga bisa diseret langsung ke panggung.
  const dropHandlers = canOpenFiles && {
    onDragOver: (event) => event.preventDefault(),
    onDrop: (event) => {
      event.preventDefault()
      openFile(event.dataTransfer.files[0])
    },
  }

  const label = selected.sample ? 'Model contoh' : selected.kind

  return (
    <section
      ref={sectionRef}
      id="models"
      aria-labelledby="models-title"
      className="stage relative isolate overflow-clip pt-20 md:pt-36 lg:min-h-[60rem]"
      {...dropHandlers}
    >
      <div className="shell pointer-events-none relative z-10">
        <SectionHeading id="models-title" title="Model 3D" />
        <p className="mt-3 max-w-[34ch] text-fog md:mt-4">
          Karakter dan properti dari Blender, langsung di browser. Geser untuk memutarnya.
        </p>
      </div>

      <div className="relative -mt-6 h-[68svh] min-h-[26rem] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
        {near ? (
          <ErrorBoundary
            key={selected.id}
            fallback={
              <StageMessage>
                {selected.name} tidak bisa ditampilkan. Pastikan filenya berformat .glb dan WebGL
                aktif di browser ini.
              </StageMessage>
            }
          >
            <Suspense fallback={<StageMessage loading>Memuat penampil 3D</StageMessage>}>
              <ModelStage
                ref={stageRef}
                model={selected}
                clip={clip}
                surface={surface}
                turntable={turntable}
                pulse={pulse}
                active={active}
                animate={animate}
                panelWidth={isDesktop ? PANEL_WIDTH : 0}
                onMeasure={setStats}
                onClipEnd={backToRest}
              />
            </Suspense>
          </ErrorBoundary>
        ) : (
          <StageMessage loading>Memuat penampil 3D</StageMessage>
        )}
      </div>

      <div className="shell pointer-events-none relative z-10 pb-20 lg:flex lg:min-h-[34rem] lg:items-center lg:justify-end lg:pb-24">
        <div className="glass pointer-events-auto space-y-6 rounded-2xl p-6 lg:w-[23rem]">
          {models.length > 1 && (
            <OptionGroup
              label="Model"
              options={models.map(({ id, name }) => ({ value: id, label: name }))}
              value={selected.id}
              onChange={(id) => selectModel(models.find((model) => model.id === id))}
            />
          )}

          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-2xl font-semibold break-words">{selected.name}</h3>
              {label && (
                <span className="rounded-md bg-lilac/20 px-2.5 py-0.5 text-sm text-lilac">
                  {label}
                </span>
              )}
            </div>
            {selected.description && <p className="mt-2 text-fog">{selected.description}</p>}
          </div>

          {stats?.clips.length > 0 && (
            <OptionGroup
              label="Animasi"
              options={stats.clips.map((name) => ({ value: name, label: clipLabel(name) }))}
              value={clip.name}
              onChange={playClip}
            />
          )}

          <OptionGroup label="Permukaan" options={SURFACES} value={surface} onChange={setSurface} />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={turntable}
              onClick={() => setTurntable((on) => !on)}
              className={`stage-tool ${turntable ? 'bg-volt text-white' : 'bg-sky/10'}`}
            >
              <Rotate3d aria-hidden="true" className="size-5" />
              Putar otomatis
            </button>
            <button
              type="button"
              onClick={() => {
                setTurntable(false)
                stageRef.current?.reset()
              }}
              className="stage-tool bg-sky/10"
            >
              <RotateCcw aria-hidden="true" className="size-5" />
              Atur ulang
            </button>
            {canOpenFiles && <OpenFileButton onOpen={openFile} />}
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-sky/15 pt-5">
            <Stat label="Segitiga" value={stats?.triangles.toLocaleString('id')} />
            <Stat label="Tulang" value={stats?.bones} />
            <Stat label="Material" value={stats?.materials} />
          </dl>
        </div>
      </div>
    </section>
  )
}
