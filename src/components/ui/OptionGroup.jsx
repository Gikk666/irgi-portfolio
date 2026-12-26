/**
 * Sekelompok tombol pilihan, hanya satu yang aktif.
 *
 * options: [{ value: 'clay', label: 'Clay' }, ...]
 */
export default function OptionGroup({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-sm text-fog">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={`min-h-11 rounded-md px-4 text-[0.95rem] font-medium transition-colors duration-200 ${
                active
                  ? 'bg-volt text-white'
                  : 'bg-sky/10 text-paper ring-1 ring-sky/15 ring-inset hover:bg-sky/20'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
