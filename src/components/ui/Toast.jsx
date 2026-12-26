import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ToastContext } from '../../hooks/useToast'

/**
 * Pesan singkat di bawah layar, misalnya saat tautan belum tersedia.
 *
 * Cara pakai di komponen mana pun:
 *   const notify = useToast()
 *   notify('Teks pesannya')
 */
export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const notify = useCallback((message) => setToast({ id: Date.now(), message }), [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 4200)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={notify}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-5 z-[70] flex justify-center"
      >
        <AnimatePresence mode="wait">
          {toast && (
            <motion.p
              key={toast.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md rounded-lg bg-paper px-5 py-3 text-[0.95rem] font-medium text-midnight shadow-[0_5px_0_0_#8f9cc9]"
            >
              {toast.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </ToastContext>
  )
}
