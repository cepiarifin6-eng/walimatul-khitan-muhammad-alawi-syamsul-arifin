import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon, X } from 'lucide-react';
import { SectionDivider } from './Ornaments';

interface PhotoItem {
  src: string;
  alt: string;
  caption: string;
  subcaption: string;
}

const GALLERY_PHOTOS: PhotoItem[] = [
  {
    src: `${import.meta.env.BASE_URL}assets/aistudio/Potret_Tradisional_Modern_Anak_Jawa_1e4714e9.png`,
    alt: 'Muhammad Alawi Syamsul Arifin berdiri anggun mengenakan beskap hitam, bros emas, dan blangkon batik',
    caption: 'Gagah dalam Balutan Beskap & Blangkon',
    subcaption: 'Muhammad Alawi Syamsul Arifin',
  },
  {
    src: `${import.meta.env.BASE_URL}assets/aistudio/Potret_Formal_Batik_Nusantara_ef5a5c33.png`,
    alt: 'Syam duduk tenang di kursi dengan busana adat beskap hitam dan kain batik Nusantara',
    caption: 'Potret Formal Batik Nusantara',
    subcaption: 'Putra Pertama Bpk. Cepi Arifin & Ibu Ai Fatimah',
  },
  {
    src: `${import.meta.env.BASE_URL}assets/aistudio/Potret_Anak_dalam_Busana_Batik_Tradisional_b323e16c.png`,
    alt: 'Syam duduk bersila mengenakan beskap dan kain batik tradisional motif emas',
    caption: 'Langkah Awal Menuju Keshalihan',
    subcaption: 'Doa & Harapan Terbaik untuk Syam',
  },
];

export function GallerySection() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (selectedIdx === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIdx(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx]);

  const activePhoto = selectedIdx !== null ? GALLERY_PHOTOS[selectedIdx] : null;

  return (
    <section id="galeri" className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-medium tracking-[0.16em] text-[#966B1F]">Galeri Foto</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#5B1418]">
            Momen Hangat Syam
          </h2>
          <div className="mt-3">
            <SectionDivider />
          </div>
          <p className="mt-3 font-serif italic text-sm sm:text-base text-[#5F4E4F] leading-relaxed">
            Dokumentasi penuh rasa syukur mengiringi langkah kecil Syam menuju fase kedewasaan.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
          {GALLERY_PHOTOS.map((photo, index) => {
            const hasFailed = Boolean(failedImages[index]);
            return (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-[#FCFBF8] border border-[#C99E48]/45 rounded-2xl overflow-hidden p-2"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIdx(index)}
                  className="w-full text-left cursor-pointer rounded-xl overflow-hidden block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#966B1F]"
                  aria-label={`Perbesar foto: ${photo.caption}`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F4EFE4]">
                    {!hasFailed ? (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((prev) => ({ ...prev, [index]: true }))}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F4EFE4] text-[#5F4E4F]">
                        <ImageIcon className="w-8 h-8 text-[#966B1F]" aria-hidden="true" />
                        <p className="mt-2 font-serif text-base text-[#241718]">{photo.caption}</p>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#241718]/80 via-[#241718]/35 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-serif text-base sm:text-lg font-medium text-white">
                          {photo.caption}
                        </p>
                        <p className="text-xs text-[#F3E7C8]">{photo.subcaption}</p>
                      </div>
                      <span className="shrink-0 w-9 h-9 rounded-lg bg-white/15 backdrop-blur-sm border border-[#E5C170]/50 flex items-center justify-center text-white">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && selectedIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-[#5B1418] rounded-2xl overflow-hidden border border-[#C99E48]/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#C99E48]/30">
              <div className="min-w-0 pr-3">
                <p className="font-serif text-base text-[#FCFBF8] truncate">
                  {activePhoto.caption}
                </p>
                <p className="text-xs text-[#F3E7C8]/75">
                  Foto {selectedIdx + 1} dari {GALLERY_PHOTOS.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#FCFBF8] hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Tutup galeri"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[75vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx(
                    (selectedIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
                  )
                }
                className="absolute left-3 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/55 hover:bg-black/75 text-white transition-colors cursor-pointer"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIdx((selectedIdx + 1) % GALLERY_PHOTOS.length)}
                className="absolute right-3 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/55 hover:bg-black/75 text-white transition-colors cursor-pointer"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
