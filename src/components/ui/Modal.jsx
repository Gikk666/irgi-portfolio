import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

/**
 * Jendela di atas halaman, dipakai untuk detail proyek dan sertifikat.
 *
 * Memakai elemen <dialog> bawaan browser: fokus terkunci di dalam, Esc
 * menutup, dan halaman di belakangnya tidak aktif.
 */
export default function Modal({ open, onClose, titleId, closeLabel, className = '', children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (open) dialogRef.current?.showModal()
  }, [open])

  const close = () => dialogRef.current?.close()
  const closeOnBackdrop = (event) => {
    if (event.target === dialogRef.current) close()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={closeOnBackdrop}
      aria-labelledby={titleId}
      className={`modal ${className}`}
    >
      {open && (
        <div className="relative">
          <button
            type="button"
            onClick={close}
            aria-label={closeLabel}
            className="modal-close"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}
