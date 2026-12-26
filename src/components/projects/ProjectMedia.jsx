import { useState } from 'react'
import { asset } from '../../lib/asset'
import { previews } from '../previews'

/**
 * Gambar proyek. Urutannya: screenshot (kalau ada) lalu ilustrasi interaktif.
 * Kalau file screenshot salah nama atau hilang, ilustrasi otomatis dipakai.
 */
export default function ProjectMedia({ project }) {
  const [failed, setFailed] = useState(false)
  const Preview = previews[project.preview] ?? previews.recommender

  if (project.image && !failed) {
    return (
      <img
        src={asset(project.image)}
        alt={`Tangkapan layar ${project.title}`}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="size-full object-cover"
      />
    )
  }

  return <Preview />
}
