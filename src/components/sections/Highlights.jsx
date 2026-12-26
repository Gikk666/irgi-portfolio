import { useState } from 'react'
import { motion } from 'framer-motion'
import { highlights } from '../../data/highlights'
import BlockSculpture from '../highlights/BlockSculpture'
import Reveal, { SectionHeading } from '../ui/Reveal'

export default function Highlights() {
  const [active, setActive] = useState(0)

  return (
    <section aria-labelledby="highlights-title" className="bg-abyss py-20 md:py-36">
      <div className="shell">
        <SectionHeading id="highlights-title" title="Cara saya bekerja">
          Delapan bit sama dengan satu byte. Ini delapan balok yang sama, disusun empat cara.
        </SectionHeading>

        <div className="mt-10 grid items-center gap-x-16 gap-y-8 md:mt-14 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="mx-auto w-full max-w-[30rem] max-lg:max-w-[22rem]">
            <BlockSculpture highlight={highlights[active]} className="h-auto w-full" />
          </Reveal>

          <ul className="border-t border-seam">
            {highlights.map(({ id, title, text }, index) => {
              const open = index === active
              return (
                <li key={id} className="border-b border-seam">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-text`}
                    onClick={() => setActive(index)}
                    onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
                    className="group flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={`size-3 shrink-0 transition-[background-color,transform] duration-300 ease-settle ${
                        open ? 'scale-125 bg-lilac' : 'bg-seam group-hover:bg-volt'
                      }`}
                    />
                    <span
                      className={`text-[clamp(1.45rem,2.8vw,2.3rem)] leading-tight font-semibold font-stretch-expanded tracking-[-0.02em] transition-colors duration-300 ${
                        open ? 'text-paper' : 'text-fog/75 group-hover:text-paper'
                      }`}
                    >
                      {title}
                    </span>
                  </button>
                  <motion.div
                    id={`${id}-text`}
                    initial={false}
                    animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                    inert={!open}
                  >
                    <p className="max-w-[48ch] pb-6 pl-7 text-fog">{text}</p>
                  </motion.div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
