import { branches, education, showEmptyBranches } from '../../data/experience'
import Reveal, { SectionHeading } from '../ui/Reveal'

/** Satu titik di garis waktu. */
function Entry({ title, place, period, text, compact = false }) {
  return (
    <div className="grid gap-x-8 gap-y-1 md:grid-cols-[1fr_auto]">
      <h3
        className={`leading-tight font-semibold tracking-[-0.015em] ${
          compact ? 'text-xl' : 'text-[clamp(1.35rem,2.2vw,1.9rem)]'
        }`}
      >
        {title}
      </h3>
      <p className={`text-sky tabular-nums md:text-right ${compact ? '' : 'md:pt-1.5'}`}>{period}</p>
      <p className="text-paper/90">{place}</p>
      {text && <p className="max-w-[60ch] text-fog md:col-span-2">{text}</p>}
    </div>
  )
}

/** Satu cabang kegiatan, isi atau masih kosong. */
function Branch({ branch }) {
  const isEmpty = branch.entries.length === 0

  return (
    <Reveal as="li" className="branch" data-empty={isEmpty}>
      <p className="font-semibold text-paper">{branch.label}</p>
      {isEmpty ? (
        <p className="mt-1 max-w-[52ch] text-fog">{branch.emptyText}</p>
      ) : (
        <ul className="mt-5 space-y-8">
          {branch.entries.map((entry) => (
            <li key={`${entry.title}-${entry.period}`} className="branch-entry">
              <Entry {...entry} compact />
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  )
}

export default function Experience() {
  const visibleBranches = branches.filter(
    (branch) => showEmptyBranches || branch.entries.length > 0,
  )

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 md:py-36">
      <div className="shell grid gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="experience-title" title="Pendidikan & pengalaman" />
          <Reveal as="p" delay={0.12} className="mt-5 max-w-[40ch] text-fog">
            Bacanya seperti riwayat Git: satu cabang utama, lalu tiap kegiatan bercabang darinya.
          </Reveal>
        </div>

        <ol className="git-graph lg:mt-3">
          <Reveal as="li" className="trunk">
            <Entry {...education} />
          </Reveal>
          {visibleBranches.map((branch) => (
            <Branch key={branch.id} branch={branch} />
          ))}
        </ol>
      </div>
    </section>
  )
}
