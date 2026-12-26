/** Daftar teknologi sebuah proyek, atau placeholder kalau belum diisi. */
export default function TechStack({ stack }) {
  if (stack.length === 0) {
    return (
      <p className="w-fit rounded-md border border-dashed border-sky/35 px-3 py-1 text-[0.95rem] text-fog">
        Teknologi menyusul
      </p>
    )
  }

  return (
    <ul aria-label="Teknologi" className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li key={tech} className="rounded-md bg-sky/12 px-3 py-1 text-[0.95rem] text-sky">
          {tech}
        </li>
      ))}
    </ul>
  )
}
