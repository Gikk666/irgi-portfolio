import { about, profile } from '../../data/profile'
import Portrait from '../about/Portrait'
import Reveal, { SectionHeading } from '../ui/Reveal'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-36">
      <div className="shell">
        <SectionHeading id="about-title" title="Tentang saya" />

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-x-14">
          <Reveal className="md:col-span-5 lg:col-span-4">
            <Portrait
              src={profile.photo}
              alt={`Foto ${profile.name}`}
              className="max-md:max-w-sm"
            />
          </Reveal>

          <div className="md:col-span-7 lg:col-span-8">
            <Reveal as="p" className="max-w-[34ch] text-[clamp(1.5rem,2.9vw,2.6rem)] leading-[1.22] font-medium tracking-[-0.015em]">
              {about.lead}
            </Reveal>

            <div className="mt-8 grid gap-x-12 gap-y-5 lg:grid-cols-2">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal as="p" key={paragraph} delay={index * 0.08} className="text-fog">
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <Reveal
              as="dl"
              className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-seam pt-6 lg:grid-cols-[1.5fr_1fr_1.4fr_0.7fr_1.4fr] lg:gap-x-6"
            >
              {about.facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-fog">{label}</dt>
                  <dd className="m-0 mt-1 leading-snug font-semibold">{value}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <Reveal as="h3" className="text-lead font-semibold">
            Yang membuat saya penasaran
          </Reveal>
          <ul className="mt-6 grid border-t border-seam sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 sm:gap-x-8">
            {about.interests.map(({ title, text }, index) => (
              <Reveal
                as="li"
                key={title}
                delay={(index % 3) * 0.07}
                className="group border-b border-seam py-6"
              >
                <h4 className="flex items-center gap-3 text-xl font-semibold">
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 bg-volt transition-[background-color,transform] duration-300 ease-settle group-hover:scale-150 group-hover:bg-ice"
                  />
                  {title}
                </h4>
                <p className="mt-2 max-w-[36ch] text-fog">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
