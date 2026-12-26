import { useState } from 'react'
import { motion } from 'framer-motion'
import { Layers } from 'lucide-react'
import { skillGroups } from '../../data/skills'
import { hashDelay } from '../../lib/hash'
import { SectionHeading } from '../ui/Reveal'

const appear = (id) => ({
  'data-reveal': true,
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -8% 0px' },
  transition: { duration: 0.65, delay: hashDelay(id, 0.4), ease: [0.16, 1, 0.3, 1] },
})

/** Kotak kategori: menyorot teknologi di kelompoknya. */
function GroupTile({ group, active, onToggle }) {
  return (
    <motion.li {...appear(group.id)}>
      <button
        type="button"
        aria-pressed={active}
        onClick={() => onToggle(group.id)}
        className={`tile flex flex-col justify-between p-4 text-left sm:p-5 ${
          active ? 'tile-raised' : 'tile-label'
        }`}
      >
        <span className="tile-title">{group.label}</span>
        <span className="flex items-center gap-2 text-sm">
          <Layers aria-hidden="true" className="size-4" />
          {active ? 'Tampilkan semua' : 'Sorot'}
        </span>
      </button>
    </motion.li>
  )
}

/** Kotak teknologi: naik seperti balok saat disorot, lalu menjelaskan fungsinya. */
function SkillTile({ skill, dimmed, raised, open, onOpen }) {
  return (
    <motion.li {...appear(skill.name)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => onOpen(skill.name)}
        className={`tile skill-tile text-left ${raised || open ? 'tile-raised' : ''} ${
          dimmed ? 'opacity-35 hover:opacity-100 focus-visible:opacity-100' : ''
        }`}
      >
        <span aria-hidden="true" className="skill-token">
          {skill.token}
        </span>
        <span className="skill-name">{skill.name}</span>
        <span className="skill-text">{skill.text}</span>
      </button>
    </motion.li>
  )
}

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState(null)
  const [openSkill, setOpenSkill] = useState(null)

  const toggleGroup = (id) => setActiveGroup((current) => (current === id ? null : id))
  const toggleSkill = (name) => setOpenSkill((current) => (current === name ? null : name))

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-36">
      <div className="shell">
        <SectionHeading id="skills-title" title="Keahlian dan teknologi">
          Tiap kotak berisi sesuatu yang biasa diketik saat memakainya. Pilih satu untuk melihat
          kegunaannya.
        </SectionHeading>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:mt-16 md:grid-cols-4">
          {skillGroups.flatMap((group) => [
            <GroupTile
              key={group.id}
              group={group}
              active={activeGroup === group.id}
              onToggle={toggleGroup}
            />,
            ...group.items.map((skill) => (
              <SkillTile
                key={skill.name}
                skill={skill}
                open={openSkill === skill.name}
                raised={activeGroup === group.id}
                dimmed={activeGroup !== null && activeGroup !== group.id}
                onOpen={toggleSkill}
              />
            )),
          ])}
        </ul>
      </div>
    </section>
  )
}
