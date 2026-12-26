import { motion } from 'framer-motion'
import { hashDelay } from '../../lib/hash'

/**
 * Nama besar di hero. Titik pada setiap huruf "i" diganti balok yang jatuh
 * dari atas, senada dengan balok 3D di belakangnya.
 *
 * Teks aslinya tetap ada (sr-only) untuk Google dan pembaca layar; huruf
 * hiasnya dicetak lewat CSS sehingga tidak terbaca dua kali.
 */
function Letter({ char, id }) {
  const isDotted = char === 'i'

  return (
    <span className="wordmark-letter" data-char={isDotted ? 'ı' : char}>
      {isDotted && (
        <motion.span
          className="wordmark-dot"
          initial={{ y: '-5.5em', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 1 + hashDelay(id, 0.45),
            y: { type: 'spring', stiffness: 260, damping: 19, delay: 1 + hashDelay(id, 0.45) },
            opacity: { duration: 0.12, delay: 1 + hashDelay(id, 0.45) },
          }}
        />
      )}
    </span>
  )
}

export default function Wordmark({ name, className = '' }) {
  const words = name.split(' ')

  return (
    <h1 id="hero-title" className={className}>
      <span className="sr-only">{name}</span>
      <span aria-hidden="true" className="wordmark">
        {words.map((word, wordIndex) => (
          <span key={word} className="wordmark-word">
            <motion.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 + wordIndex * 0.09, ease: [0.16, 1, 0.3, 1] }}
            >
              {[...word].map((char, index) => (
                <Letter key={index} char={char} id={`${word}-${index}`} />
              ))}
            </motion.span>
          </span>
        ))}
      </span>
    </h1>
  )
}
