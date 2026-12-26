import { motion } from 'framer-motion'

const settle = [0.16, 1, 0.3, 1]

/**
 * Memunculkan isinya sekali saat masuk layar.
 *
 * <Reveal delay={0.1} className="...">isi</Reveal>
 */
export default function Reveal({ as = 'div', delay = 0, y = 26, className, children, ...props }) {
  const Component = motion[as]

  return (
    <Component
      data-reveal
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: settle }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}

/**
 * Judul section: naik dari balik garis bawahnya, seperti nama di hero.
 */
export function SectionHeading({ id, title, children, className = '' }) {
  return (
    <div
      className={`flex flex-col gap-x-16 gap-y-4 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <h2 id={id} className="text-title leading-[1.04] font-semibold tracking-[-0.03em]">
        {/* Pemicunya elemen pembungkus, karena teks di dalamnya sedang tersembunyi. */}
        <motion.span
          className="block overflow-clip pb-[0.14em]"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
        >
          <motion.span
            data-reveal
            className="block"
            variants={{ hidden: { y: '112%' }, shown: { y: 0 } }}
            transition={{ duration: 0.95, ease: settle }}
          >
            {title}
          </motion.span>
        </motion.span>
      </h2>
      {children && (
        <Reveal delay={0.12} className="max-w-[40ch] text-fog md:max-w-[34ch] md:pb-[0.7em] lg:max-w-[40ch]">
          {children}
        </Reveal>
      )}
    </div>
  )
}
