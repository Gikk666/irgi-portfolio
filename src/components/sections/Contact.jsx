import { ArrowUpRight, AtSign, BriefcaseBusiness, FolderGit2, Mail, Plus } from 'lucide-react'
import { contacts } from '../../data/profile'
import { useToast } from '../../hooks/useToast'
import ContactForm from '../contact/ContactForm'
import Reveal, { SectionHeading } from '../ui/Reveal'

const ICONS = {
  email: Mail,
  github: FolderGit2,
  linkedin: BriefcaseBusiness,
  instagram: AtSign,
}

/** Baris kontak: tautan kalau sudah diisi, tombol berketerangan kalau belum. */
function ContactRow({ contact }) {
  const notify = useToast()
  const { id, label, value, href } = contact
  const Icon = ICONS[id] ?? AtSign

  const className =
    'group flex min-h-18 w-full items-center gap-5 py-3 text-left transition-colors duration-200 hover:text-ice'
  const content = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-sky/12 text-sky transition-colors duration-200 group-hover:bg-volt group-hover:text-white">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <span className="min-w-0 grow">
        <span className="block text-sm text-fog">{label}</span>
        <span className={`block truncate text-lg font-semibold ${value ? '' : 'text-fog'}`}>
          {value ?? 'Menyusul'}
        </span>
      </span>
    </>
  )

  if (!href) {
    return (
      <button
        type="button"
        onClick={() => notify(`${label} belum ditambahkan. Untuk sekarang, saya bisa ditemukan di GitHub.`)}
        className={className}
      >
        {content}
        <Plus aria-hidden="true" className="size-5 shrink-0 text-fog" />
      </button>
    )
  }

  const isExternal = href.startsWith('http')
  return (
    <a
      href={href}
      className={className}
      {...(isExternal && { target: '_blank', rel: 'me noreferrer' })}
    >
      {content}
      <ArrowUpRight
        aria-hidden="true"
        className="size-5 shrink-0 text-fog transition-transform duration-300 ease-settle group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ice"
      />
    </a>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-clip py-20 md:py-36"
    >
      <div aria-hidden="true" className="contact-horizon" />

      <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <SectionHeading id="contact-title" title="Hubungi saya" />
          <Reveal as="p" delay={0.1} className="mt-5 max-w-[42ch] text-lead leading-snug text-paper/85">
            Punya ide proyek, pertanyaan, atau masukan untuk karya saya? Saya senang mendengarnya.
          </Reveal>
          <Reveal as="ul" delay={0.16} className="mt-10 border-t border-sky/15">
            {contacts.map((contact) => (
              <li key={contact.id} className="border-b border-sky/15">
                <ContactRow contact={contact} />
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} y={40}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
