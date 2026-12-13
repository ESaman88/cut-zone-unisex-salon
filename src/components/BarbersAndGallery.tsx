import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Camera, Expand, X } from 'lucide-react';
import {
  BARBERS,
  GALLERY_PHOTOS,
  buildWhatsAppBookingUrl,
  type Barber,
  type GalleryPhoto,
} from '../data/salonData';
import WhatsAppIcon from './WhatsAppIcon';

interface BarbersAndGalleryProps {
  selectedBarberId: string;
  onSelectBarberForBooking: (barber: Barber) => void;
}

const PHOTO_BORDER_ACCENTS = [
  'hover:border-[#FF6B35]',
  'hover:border-[#E84393]',
  'hover:border-[#8B5CF6]',
  'hover:border-[#22D3EE]',
];

export default function BarbersAndGallery({
  selectedBarberId,
  onSelectBarberForBooking,
}: BarbersAndGalleryProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <>
      {/* Founder / Lead Stylist Section */}
      <section
        id="barbers"
        className="border-b border-white/10 bg-[#121220] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="vivid-gradient h-0.5 w-6 rounded-full" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#FBBF24]">
                Master Stylist & Founder
              </p>
            </div>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#F8F7FC] sm:text-4xl [text-wrap:balance]">
              Precision led from the front chair
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B7B5CC]">
              Every cut, shave, and grooming ritual at Cut Zone reflects over fourteen years of
              hands-on experience in Greater Noida.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6">
            {BARBERS.map((barber) => {
              const isSelected = selectedBarberId === barber.id;
              return (
                <motion.article
                  key={barber.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid grid-cols-1 items-center gap-8 rounded-xl border p-6 sm:p-8 lg:grid-cols-12 ${
                    isSelected
                      ? 'border-[#FF6B35] bg-gradient-to-br from-[#231932] to-[#171728] shadow-[0_16px_40px_rgba(255,107,53,0.16)]'
                      : 'border-[#8B5CF6]/35 bg-gradient-to-br from-[#1C1A33] to-[#171728] shadow-[0_12px_36px_rgba(0,0,0,0.4)]'
                  }`}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-7">
                    <div
                      aria-hidden="true"
                      className="font-display vivid-gradient flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-xl font-semibold text-white shadow-[0_8px_28px_rgba(232,67,147,0.35)]"
                    >
                      {barber.monogram}
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#FF8A5B] tabular-nums">
                        {barber.role} · {barber.experience}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-semibold text-[#F8F7FC] sm:text-3xl">
                        {barber.name}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-[#22D3EE]">
                        Specialty: {barber.specialty}
                      </p>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B7B5CC]">
                        {barber.bio}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-white/10 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <button
                      type="button"
                      onClick={() => onSelectBarberForBooking(barber)}
                      className="vivid-gradient inline-flex min-h-[46px] w-full cursor-pointer items-center justify-between rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(232,67,147,0.28)] transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
                    >
                      <span>Book Chair with {barber.name}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={buildWhatsAppBookingUrl({ barberName: barber.name })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-between rounded-lg bg-[#1FAF6B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#19945A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FAF6B]"
                    >
                      <span>Message {barber.name.split(' ')[1]} on WhatsApp</span>
                      <WhatsAppIcon className="h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio Gallery Section */}
      <section id="gallery" className="border-b border-white/10 bg-[#0B0B14] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="vivid-gradient h-0.5 w-6 rounded-full" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#A78BFA]">
                Inside Cut Zone
              </p>
            </div>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#F8F7FC] sm:text-4xl [text-wrap:balance]">
              Our Greater Noida studio
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B7B5CC]">
              Inspect our grooming stations, illuminated mirrors, and clinical skin therapy
              equipment. Click any photograph to enlarge.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {GALLERY_PHOTOS.map((photo, idx) => {
              const hasError = Boolean(failedImages[photo.id]);
              const borderHover = PHOTO_BORDER_ACCENTS[idx % PHOTO_BORDER_ACCENTS.length];
              return (
                <motion.figure
                  key={photo.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.06, 0.22),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative overflow-hidden rounded-xl border border-white/12 bg-[#151526] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-colors duration-200 ${borderHover} ${photo.spanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => !hasError && setLightboxPhoto(photo)}
                    aria-label={`Enlarge ${photo.title}`}
                    className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
                  >
                    {!hasError ? (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <Camera className="h-8 w-8 text-[#FF8A5B]" aria-hidden="true" />
                        <p className="font-display mt-3 text-lg text-[#F8F7FC]">{photo.title}</p>
                      </div>
                    )}

                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B14]/92 via-[#0B0B14]/20 to-transparent"
                      aria-hidden="true"
                    />

                    {!hasError && (
                      <span
                        aria-hidden="true"
                        className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0B0B14]/75 text-[#F8F7FC] opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4 text-[#22D3EE]" />
                      </span>
                    )}

                    <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="font-display text-lg font-semibold text-[#F8F7FC] sm:text-xl">
                        {photo.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#D8D6EB] sm:text-sm">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.title}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-[#8B5CF6]/45 bg-[#151526] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo preview"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#0B0B14]/85 text-white transition-colors hover:border-[#FF6B35] hover:text-[#FF8A5B]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="max-h-[75vh] overflow-hidden bg-[#0B0B14]">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>

              <div className="border-t border-white/10 bg-[#151526] px-6 py-4">
                <p className="font-display text-xl font-semibold text-[#F8F7FC]">
                  {lightboxPhoto.title}
                </p>
                <p className="mt-1 text-sm text-[#B7B5CC]">{lightboxPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
