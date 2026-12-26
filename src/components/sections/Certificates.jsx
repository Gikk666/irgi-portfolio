import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { certificates } from '../../data/certificates'
import { asset } from '../../lib/asset'
import Modal from '../ui/Modal'
import Reveal, { SectionHeading } from '../ui/Reveal'

/** Kartu sertifikat: seluruh kartunya bisa diklik untuk memperbesar. */
function CertificateCard({ certificate, onOpen }) {
  const { title, issuer, date, image, preview } = certificate

  return (
    <button
      type="button"
      onClick={() => onOpen(certificate)}
      aria-haspopup="dialog"
      className="certificate-card group flex h-full w-full flex-col p-3 text-left sm:p-4"
    >
      <span className="relative block w-full overflow-hidden rounded-md bg-white">
        <img
          src={asset(preview ?? image)}
          alt=""
          width="900"
          height="637"
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-lg bg-midnight/85 text-ice transition-colors duration-200 group-hover:bg-volt group-hover:text-white"
        >
          <Maximize2 className="size-4.5" />
        </span>
      </span>
      <span className="mt-5 block px-2 text-[clamp(1.2rem,1.7vw,1.5rem)] leading-tight font-semibold font-stretch-expanded tracking-[-0.015em]">
        <span className="sr-only">Lihat sertifikat </span>
        {title}
      </span>
      <span className="mt-2 block px-2 text-fog">{issuer}</span>
      <span className="mt-auto block px-2 pt-3 pb-2 text-sky tabular-nums">{date}</span>
    </button>
  )
}

function CertificateDialog({ certificate, onClose }) {
  return (
    <Modal
      open={Boolean(certificate)}
      onClose={onClose}
      titleId="certificate-dialog-title"
      closeLabel="Tutup sertifikat"
      className="modal-wide"
    >
      {certificate && (
        <>
          {/* Di HP gambarnya bisa digeser ke samping supaya tulisannya tetap terbaca. */}
          <div
            role="region"
            aria-label="Gambar sertifikat"
            tabIndex={0}
            className="overflow-x-auto overscroll-x-contain bg-white"
          >
            <img
              src={asset(certificate.image)}
              alt={`Sertifikat ${certificate.title} atas nama Irgi Riandi, diterbitkan oleh ${certificate.issuer}`}
              width="1800"
              height="1273"
              className="mx-auto block h-auto w-full max-w-none max-md:w-[46rem] md:max-h-[74dvh] md:w-auto md:max-w-full"
            />
          </div>
          <div className="grid gap-x-10 gap-y-3 p-6 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <h2
                id="certificate-dialog-title"
                className="text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.015em]"
              >
                {certificate.title}
              </h2>
              <p className="mt-2 max-w-[62ch] text-fog">{certificate.text}</p>
            </div>
            <div className="md:text-right">
              <p className="font-medium">{certificate.issuer}</p>
              <p className="text-sky tabular-nums">{certificate.date}</p>
              {certificate.number && <p className="text-sm text-fog">No. {certificate.number}</p>}
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}

export default function Certificates() {
  const [selected, setSelected] = useState(null)

  if (certificates.length === 0) return null

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-title"
      className="pb-20 md:pb-36"
    >
      <div className="shell">
        <SectionHeading id="certificates-title" title="Sertifikat">
          Klik salah satu untuk membaca versi besarnya.
        </SectionHeading>

        <ul className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 lg:gap-8">
          {certificates.map((certificate, index) => (
            <Reveal as="li" key={certificate.id} y={40} delay={(index % 2) * 0.09}>
              <CertificateCard certificate={certificate} onOpen={setSelected} />
            </Reveal>
          ))}
        </ul>
      </div>

      <CertificateDialog certificate={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
