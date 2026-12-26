import { contacts, formEndpoint } from '../data/profile'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Periksa isian form. Hasilnya objek pesan error per kolom,
 * atau objek kosong {} kalau semuanya benar.
 */
export function validate({ name, email, message }) {
  const errors = {}

  if (name.trim().length < 2) errors.name = 'Isi nama dulu.'
  if (!email.trim()) errors.email = 'Isi email supaya saya bisa membalas.'
  else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Email ini belum lengkap. Contoh: nama@email.com'
  }
  if (message.trim().length < 10) errors.message = 'Tulis minimal 10 karakter.'

  return errors
}

/**
 * Kirim pesan. Urutannya:
 * 1. formEndpoint terisi -> kirim lewat layanan form (misalnya Formspree)
 * 2. hanya email terisi  -> buka aplikasi email dengan isi yang sudah siap
 * 3. keduanya kosong     -> kembalikan 'unset' supaya halaman memberi tahu
 */
export async function sendMessage({ name, email, message }) {
  if (formEndpoint) {
    const response = await fetch(formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, message }),
    })
    if (!response.ok) throw new Error(`Layanan form menjawab ${response.status}`)
    return 'sent'
  }

  const address = contacts.find((contact) => contact.id === 'email')?.value
  if (address) {
    const subject = encodeURIComponent(`Pesan portofolio dari ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${address}?subject=${subject}&body=${body}`
    return 'mail-app'
  }

  return 'unset'
}
