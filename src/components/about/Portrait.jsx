import { useState } from 'react'
import { asset } from '../../lib/asset'
import { fnv1a } from '../../lib/hash'

const COLUMNS = 24
const ROWS = 30

const inEllipse = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2

const SHADES = 14

/**
 * Siluet dari kotak-kotak kecil sebagai pengganti foto. Terang-gelapnya
 * dihitung seolah ada cahaya dari kiri atas, lalu kotak dengan terang yang
 * sama digabung menjadi satu <path> supaya halaman tetap ringan.
 */
function drawSilhouette() {
  const shades = Array.from({ length: SHADES + 1 }, () => '')

  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLUMNS; x += 1) {
      const px = x + 0.5
      const py = y + 0.5
      const inHead = inEllipse(px, py, 12, 11.6, 4.8, 6.2) < 1
      const inBody = inEllipse(px, py, 12, 30, 10.8, 10.2) < 1
      const inNeck = Math.abs(px - 12) < 2.1 && y > 15 && y < 21
      const inHair =
        inEllipse(px, py, 12.2, 10, 5.6, 5.6) < 1 && y < 8.2 + Math.max(0, x - 12) * 0.75

      let light = 0.04 + ((fnv1a(`p${x},${y}`) % 10) / 10) * 0.06
      if (inBody) light = 0.6 - (x / COLUMNS) * 0.42 - ((y - 20) / ROWS) * 0.3
      if (inNeck) light = 0.36 - (x / COLUMNS) * 0.2
      if (inHead) light = 0.95 - ((x - 7) / 10) * 0.5 - ((y - 6) / 12) * 0.12
      if (inHair) light = 0.3 - ((x - 6) / 12) * 0.14

      const shade = Math.round(Math.max(0.04, Math.min(1, light)) * SHADES)
      shades[shade] += `M${x} ${y}h.92v.92h-.92z`
    }
  }

  return shades.map((path, shade) => ({ path, opacity: Math.max(shade, 0.6) / SHADES }))
}

const SILHOUETTE = drawSilhouette()

function PortraitPlaceholder() {
  return (
    <>
      <svg
        viewBox={`0 0 ${COLUMNS} ${ROWS}`}
        className="size-full"
        role="img"
        aria-label="Tempat foto profil"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="portrait-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c4f1ff" />
            <stop offset="0.5" stopColor="#4a86ff" />
            <stop offset="1" stopColor="#7c63ff" />
          </linearGradient>
          <mask id="portrait-mask">
            {SILHOUETTE.map(({ path, opacity }) => (
              <path key={opacity} d={path} fill="white" opacity={opacity} />
            ))}
          </mask>
        </defs>
        <rect width={COLUMNS} height={ROWS} fill="url(#portrait-light)" mask="url(#portrait-mask)" />
      </svg>
      <p className="glass absolute bottom-3 left-3 rounded-md px-3 py-1.5 text-sm">
        Foto menyusul
      </p>
    </>
  )
}

/** Foto profil. Kalau belum ada atau gagal dimuat, siluet kotak yang tampil. */
export default function Portrait({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  const showPhoto = src && !failed

  return (
    <figure
      className={`relative m-0 aspect-[4/5] overflow-hidden rounded-xl bg-hull ${className}`}
    >
      {showPhoto ? (
        <img
          src={asset(src)}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        <PortraitPlaceholder />
      )}
    </figure>
  )
}
