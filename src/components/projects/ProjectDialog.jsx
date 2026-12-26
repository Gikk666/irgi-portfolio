import { Code, ExternalLink } from 'lucide-react'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import ProjectMedia from './ProjectMedia'
import TechStack from './TechStack'

/** Satu baris tautan: tombol kalau sudah ada, keterangan jujur kalau belum. */
function ProjectLink({ href, icon, label, emptyText }) {
  if (href) {
    return (
      <Button size="sm" href={href} icon={icon}>
        {label}
      </Button>
    )
  }
  return <p className="text-fog">{emptyText}</p>
}

/** Jendela detail proyek. */
export default function ProjectDialog({ project, onClose }) {
  return (
    <Modal
      open={Boolean(project)}
      onClose={onClose}
      titleId="project-dialog-title"
      closeLabel="Tutup detail proyek"
    >
      {project && (
        <>
          <div className="project-media h-[clamp(13rem,40vw,24rem)] overflow-hidden">
            <ProjectMedia project={project} />
          </div>

          <div className="p-6 md:p-10">
            <h2
              id="project-dialog-title"
              className="max-w-[20ch] text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.1] font-semibold tracking-[-0.02em]"
            >
              {project.title}
            </h2>
            <p className="mt-4 max-w-[58ch] text-lg text-paper/90">{project.summary}</p>

            <div className="mt-8 grid gap-8 border-t border-seam pt-8 md:grid-cols-[1.5fr_1fr] md:gap-12">
              <div>
                <h3 className="font-semibold">Idenya</h3>
                <p className="mt-2 text-fog">{project.idea}</p>
                {!project.image && (
                  <p className="mt-4 text-sm text-fog">
                    Gambar di atas adalah ilustrasi idenya, bukan tangkapan layar.
                  </p>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="mb-3 font-semibold">Dibuat dengan</h3>
                  <TechStack stack={project.stack} />
                </div>
                <div>
                  <h3 className="mb-3 font-semibold">Tautan</h3>
                  <div className="flex flex-col items-start gap-3">
                    <ProjectLink
                      href={project.demo}
                      icon={ExternalLink}
                      label="Buka demo"
                      emptyText="Demo belum tersedia."
                    />
                    <ProjectLink
                      href={project.source}
                      icon={Code}
                      label="Kode sumber"
                      emptyText="Kode sumber belum dipublikasikan."
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}
