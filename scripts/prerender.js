/**
 * PRERENDER
 * ---------
 * React biasanya baru mengisi halaman setelah JavaScript berjalan. Skrip ini
 * menuliskan isi halaman ke dist/index.html saat build, sehingga Google dan
 * pratinjau tautan bisa langsung membaca nama, proyek, dan teks lainnya.
 *
 * Kalau langkah ini gagal, build tetap berhasil dan website tetap berjalan
 * seperti aplikasi React biasa.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const htmlFile = resolve('dist/index.html')
const serverFolder = resolve('dist-server')

try {
  const { render } = await import(pathToFileURL(resolve(serverFolder, 'entry-server.js')).href)
  const template = await readFile(htmlFile, 'utf8')

  if (!template.includes('<!--app-->')) throw new Error('Tanda <!--app--> tidak ada di index.html')

  // Fungsi (bukan teks biasa) dipakai supaya tanda "$" di isi halaman aman.
  await writeFile(
    htmlFile,
    template.replace('<!--app-->', () => render()),
  )
  console.log('Prerender selesai: isi halaman sudah tertulis di dist/index.html')
} catch (error) {
  console.warn('Prerender dilewati, website tetap bisa dipakai.')
  console.warn(error)
} finally {
  await rm(serverFolder, { recursive: true, force: true })
}
