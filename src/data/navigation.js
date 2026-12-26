import { models } from './models'

/** Menu navbar. `id` harus sama dengan id pada <section>. */
export const navigation = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'skills', label: 'Keahlian' },
  { id: 'projects', label: 'Proyek' },
  // Menu ini hilang sendiri kalau folder model kosong.
  ...(models.length > 0 ? [{ id: 'models', label: 'Model 3D' }] : []),
  { id: 'experience', label: 'Pengalaman' },
  { id: 'contact', label: 'Kontak' },
]
