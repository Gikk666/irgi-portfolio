import { createContext, use } from 'react'

export const ToastContext = createContext(() => {})

/** Mengembalikan fungsi notify(pesan). Lihat components/ui/Toast.jsx. */
export const useToast = () => use(ToastContext)
