import { useRef, useState } from 'react'
import { CircleAlert, CircleCheck, Send } from 'lucide-react'
import { sendMessage, validate } from '../../lib/contactForm'
import Button from '../ui/Button'

const FIELDS = [
  { name: 'name', label: 'Nama', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', inputMode: 'email' },
  { name: 'message', label: 'Pesan', multiline: true },
]

const RESULTS = {
  sent: { tone: 'good', text: 'Pesan terkirim. Terima kasih, saya balas lewat email.' },
  'mail-app': { tone: 'good', text: 'Aplikasi emailmu akan terbuka dengan pesan yang siap dikirim.' },
  unset: {
    tone: 'info',
    text: 'Form ini belum terhubung ke kotak masuk, jadi pesannya belum terkirim. Pemilik website perlu mengisi formEndpoint atau email di src/data/profile.js.',
  },
  failed: {
    tone: 'bad',
    text: 'Pesan gagal terkirim. Periksa koneksi lalu coba lagi, tulisanmu masih ada di sini.',
  },
}

const TONES = {
  good: 'bg-sky/15 text-ice',
  info: 'bg-lilac/15 text-[#d5caff]',
  bad: 'bg-[#ff8b9d]/15 text-[#ffb3bf]',
}

function Field({ field, error, onBlur, onInput }) {
  const { name, label, multiline, ...inputProps } = field
  const Control = multiline ? 'textarea' : 'input'
  const id = `contact-${name}`

  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      <Control
        id={id}
        name={name}
        rows={multiline ? 5 : undefined}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onBlur={onBlur}
        onInput={onInput}
        className="field"
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-[0.95rem] text-[#ffb3bf]">
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactForm() {
  const formRef = useRef(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | kunci RESULTS

  const readValues = () => Object.fromEntries(new FormData(formRef.current))

  /** Periksa satu kolom saja, saat pengguna selesai mengisinya. */
  const checkField = (event) => {
    const { name, value } = event.target
    if (!value) return
    setErrors((current) => ({ ...current, [name]: validate(readValues())[name] }))
  }

  /** Hapus pesan error begitu isiannya sudah benar. */
  const clearFixed = (event) => {
    const { name } = event.target
    if (errors[name] && !validate(readValues())[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const values = readValues()

    // Kolom jebakan: manusia tidak melihatnya, bot biasanya mengisinya.
    if (values.website) return

    const found = validate(values)
    setErrors(found)
    const firstError = FIELDS.find(({ name }) => found[name])
    if (firstError) {
      setStatus('idle')
      formRef.current.elements[firstError.name].focus()
      return
    }

    setStatus('sending')
    try {
      const result = await sendMessage(values)
      if (result === 'sent') formRef.current.reset()
      setStatus(result)
    } catch {
      setStatus('failed')
    }
  }

  const result = RESULTS[status]

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-9">
      <div className="space-y-6">
        {FIELDS.map((field) => (
          <Field
            key={field.name}
            field={field}
            error={errors[field.name]}
            onBlur={checkField}
            onInput={clearFixed}
          />
        ))}

        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <Button type="submit" icon={Send} disabled={status === 'sending'} className="w-full">
          {status === 'sending' ? 'Mengirim' : 'Kirim pesan'}
        </Button>
      </div>

      <div role="status" aria-live="polite">
        {result && (
          <p className={`mt-7 flex gap-3 rounded-lg p-4 ${TONES[result.tone]}`}>
            {result.tone === 'good' ? (
              <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            ) : (
              <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            )}
            <span className="min-w-0 break-words">{result.text}</span>
          </p>
        )}
      </div>
    </form>
  )
}
