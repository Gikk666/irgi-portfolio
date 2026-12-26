import { useEffect, useRef, useState } from 'react'

const TYPE_SPEED = 85 // ms per huruf saat mengetik
const ERASE_SPEED = 28 // ms per huruf saat menghapus
const HOLD_TIME = 1900 // ms berhenti setelah satu frasa selesai

/**
 * Efek mengetik bergantian untuk beberapa frasa.
 *
 * onType(teks) dipanggil setiap ada huruf baru, sehingga visual lain
 * (balok di hero) bisa ikut bereaksi.
 */
export function useTypewriter(phrases, { enabled = true, onType } = {}) {
  const [text, setText] = useState('')
  const onTypeRef = useRef(onType)

  useEffect(() => {
    onTypeRef.current = onType
  }, [onType])

  useEffect(() => {
    if (!enabled || phrases.length === 0) return undefined

    let phraseIndex = 0
    let length = 0
    let erasing = false
    let timer = 0

    const tick = () => {
      const phrase = phrases[phraseIndex]
      length += erasing ? -1 : 1
      const next = phrase.slice(0, length)
      setText(next)

      if (!erasing) onTypeRef.current?.(next)

      let wait = erasing ? ERASE_SPEED : TYPE_SPEED
      if (!erasing && length === phrase.length) {
        erasing = true
        wait = HOLD_TIME
      } else if (erasing && length === 0) {
        erasing = false
        phraseIndex = (phraseIndex + 1) % phrases.length
        wait = 320
      }
      timer = setTimeout(tick, wait)
    }

    timer = setTimeout(tick, TYPE_SPEED)
    return () => clearTimeout(timer)
  }, [phrases, enabled])

  return text
}
