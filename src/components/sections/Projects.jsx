import { useState } from 'react'
import { projects } from '../../data/projects'
import ProjectCard from '../projects/ProjectCard'
import ProjectDialog from '../projects/ProjectDialog'
import Reveal, { SectionHeading } from '../ui/Reveal'

// Lebar kartu selang-seling: lebar-sempit, lalu sempit-lebar.
const WIDTHS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-abyss py-20 md:py-36">
      <div className="shell">
        <SectionHeading id="projects-title" title="Proyek pilihan">
          Tiap gambar memperagakan ide di balik proyeknya. Gerakkan kursor di atasnya, atau sentuh,
          untuk mencobanya.
        </SectionHeading>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              y={46}
              delay={(index % 2) * 0.09}
              className={WIDTHS[index % WIDTHS.length]}
            >
              <ProjectCard project={project} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
