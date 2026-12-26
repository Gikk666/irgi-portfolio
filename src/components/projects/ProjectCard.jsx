import { Code, Eye } from 'lucide-react'
import { useToast } from '../../hooks/useToast'
import Button from '../ui/Button'
import ProjectMedia from './ProjectMedia'
import TechStack from './TechStack'

export default function ProjectCard({ project, onOpen }) {
  const notify = useToast()

  return (
    <article className="project-card relative flex h-full flex-col overflow-hidden rounded-2xl bg-hull">
      <div className="project-media relative h-[clamp(15rem,27vw,23rem)] overflow-hidden">
        <ProjectMedia project={project} />
      </div>

      <div className="flex grow flex-col p-6 md:p-8">
        <h3 className="text-[clamp(1.4rem,2vw,1.9rem)] leading-tight font-semibold tracking-[-0.015em]">
          {project.title}
        </h3>
        <p className="mt-3 mb-6 max-w-[52ch] text-fog">{project.summary}</p>
        <TechStack stack={project.stack} />

        <div className="mt-auto flex flex-wrap gap-3 pt-8 max-sm:[&_svg]:hidden">
          <Button
            size="sm"
            icon={Eye}
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            aria-label={`Lihat proyek: ${project.title}`}
          >
            Lihat Proyek
          </Button>
          <Button
            size="sm"
            variant="secondary"
            icon={Code}
            href={project.source}
            onClick={
              project.source
                ? undefined
                : () => notify(`Kode sumber ${project.title} belum dipublikasikan.`)
            }
            aria-label={`Kode sumber: ${project.title}`}
          >
            Kode Sumber
          </Button>
        </div>
      </div>
    </article>
  )
}
