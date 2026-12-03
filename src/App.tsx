import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  Calendar,
  CalendarHeart,
  ChevronDown,
  Clock,
  ExternalLink,
  Gift,
  Images,
  MapPin,
  MessageSquareHeart,
  Music,
  Pause,
  User,
} from 'lucide-react';
import { CoverScreen } from './components/CoverScreen';
import { CountdownSection } from './components/CountdownSection';
import { GallerySection } from './components/GallerySection';
import { GiftSection } from './components/GiftSection';
import {
  BatikCurtainDoor,
  BatikSideBorder,
  MegaMendungCloud,
  SectionDivider,
} from './components/Ornaments';
import { RsvpSection } from './components/RsvpSection';
import { serenityAudio } from './utils/audioPlayer';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Jalan+Kp+Panggilingan+RT+02+RW+04+Sukawargi+Cisurupan+Kabupaten+Garut+Jawa+Barat';

function readGuestFromUrl(): { display: string; rawParam: string } {
  if (typeof window === 'undefined') {
    return { display: 'Bapak/Ibu/Saudara/i', rawParam: '' };
  }
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to')?.trim() ?? '';
  if (!raw) {
    return { display: 'Bapak/Ibu/Saudara/i', rawParam: '' };
  }
  return { display: raw, rawParam: raw };
}

type CurtainPhase = 'idle' | 'closing' | 'closed' | 'opening';

export default function App() {
  const [{ display: guestDisplayName, rawParam: guestQueryParam }] = useState(() =>
    readGuestFromUrl(),
  );
  const [isOpened, setIsOpened] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [profileImgError, setProfileImgError] = useState(false);
  const timersRef = useRef<number[]>([]);
  const rafIdRef = useRef<number | null>(null);
  const userScrolledRef = useRef(false);

  const stopAutoScroll = () => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    document.documentElement.style.scrollBehavior = '';
  };

  const clearAllTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
    stopAutoScroll();
  };

  const startReadingAutoScroll = () => {
    if (userScrolledRef.current) return;
    stopAutoScroll();

    document.documentElement.style.scrollBehavior = 'auto';
    let virtualY = window.scrollY;
    let lastTimestamp = performance.now();

    const step = (now: number) => {
      if (userScrolledRef.current) {
        stopAutoScroll();
        return;
      }

      const dtSeconds = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      // Kecepatan baca standar yang santai (~42 px/dtk di ponsel, ~36 px/dtk di desktop)
      const speedPxPerSec = window.innerWidth < 768 ? 42 : 36;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      if (virtualY >= maxScroll - 2) {
        stopAutoScroll();
        return;
      }

      virtualY = Math.min(maxScroll, virtualY + speedPxPerSec * dtSeconds);
      window.scrollTo(0, virtualY);
      rafIdRef.current = window.requestAnimationFrame(step);
    };

    rafIdRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    const cancelOnUserAction = () => {
      userScrolledRef.current = true;
      stopAutoScroll();
    };
    const cancelOnNavKey = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.key === ' '
      ) {
        cancelOnUserAction();
      }
    };
    const cancelOnAnchorOrInput = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest('a[href^="#"]') ||
        target.closest('input, textarea, select, form')
      ) {
        cancelOnUserAction();
      }
    };

    window.addEventListener('wheel', cancelOnUserAction, { passive: true });
    window.addEventListener('touchstart', cancelOnUserAction, { passive: true });
    window.addEventListener('keydown', cancelOnNavKey);
    document.addEventListener('pointerdown', cancelOnAnchorOrInput, { passive: true });
    document.addEventListener('focusin', cancelOnAnchorOrInput);

    return () => {
      clearAllTimers();
      serenityAudio.pause();
      window.removeEventListener('wheel', cancelOnUserAction);
      window.removeEventListener('touchstart', cancelOnUserAction);
      window.removeEventListener('keydown', cancelOnNavKey);
      document.removeEventListener('pointerdown', cancelOnAnchorOrInput);
      document.removeEventListener('focusin', cancelOnAnchorOrInput);
    };
  }, []);

  const handleOpenInvitation = async () => {
    clearAllTimers();
    userScrolledRef.current = false;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const started = await serenityAudio.play();
    setIsPlaying(started);

    if (prefersReducedMotion) {
      setIsOpened(true);
      setCurtainPhase('idle');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    // 1. Sweep Batik curtain doors inward gracefully to meet at the center
    setCurtainPhase('closing');

    // 2. While curtain is closed at center, swap CoverScreen -> Main Invitation
    const t1 = window.setTimeout(() => {
      setIsOpened(true);
      setCurtainPhase('closed');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 820);

    // 3. Part the Batik curtain doors outward slowly to reveal Maroon Hero
    const t2 = window.setTimeout(() => {
      setCurtainPhase('opening');
    }, 1340);

    // 4. Unmount curtain overlay after doors finish parting
    const t3 = window.setTimeout(() => {
      setCurtainPhase('idle');
    }, 3150);

    // 5. Tahan tampilan pembuka cukup lama agar terbaca santai, lalu auto-scroll perlahan ke bawah
    const t4 = window.setTimeout(() => {
      startReadingAutoScroll();
    }, 7500);

    timersRef.current.push(t1, t2, t3, t4);
  };

  const handleToggleMusic = async () => {
    if (isPlaying) {
      serenityAudio.pause();
      setIsPlaying(false);
    } else {
      const started = await serenityAudio.play();
      setIsPlaying(started);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#5B1418] text-[#241718] selection:bg-[#5B1418] selection:text-[#FCFBF8]">
        {!isOpened ? (
          <CoverScreen guestName={guestDisplayName} onOpen={handleOpenInvitation} />
        ) : (
          <motion.div
            key="invitation"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            className="relative flex items-stretch justify-between min-h-dvh pb-16 md:pb-0"
          >
              {/* Ornate Batik Side Border (Visible sm+ for full royal frame) */}
              <div className="hidden sm:block shrink-0">
                <BatikSideBorder side="left" />
              </div>

              {/* Main Center Invitation Column */}
              <div className="flex-1 min-w-0 bg-white border-x-4 sm:border-x-0 border-[#5B1418]">
                {/* Top Navigation Bar (Desktop 3-Zone Contract; Non-sticky on mobile to stay well under 15% sticky cap) */}
                <header className="relative md:sticky md:top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-[#C99E48]/35">
                  <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
                    <a
                      href="#salam"
                      className="font-serif text-base sm:text-lg font-semibold text-[#5B1418] whitespace-nowrap shrink-0"
                    >
                      Walimatul Khitan · Syam
                    </a>

                    <nav
                      aria-label="Navigasi Undangan"
                      className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5F4E4F]"
                    >
                      <a
                        href="#profil"
                        className="hover:text-[#5B1418] transition-colors whitespace-nowrap shrink-0"
                      >
                        Profil
                      </a>
                      <a
                        href="#acara"
                        className="hover:text-[#5B1418] transition-colors whitespace-nowrap shrink-0"
                      >
                        Acara
                      </a>
                      <a
                        href="#galeri"
                        className="hover:text-[#5B1418] transition-colors whitespace-nowrap shrink-0"
                      >
                        Galeri
                      </a>
                      <a
                        href="#amplop"
                        className="hover:text-[#5B1418] transition-colors whitespace-nowrap shrink-0"
                      >
                        Amplop
                      </a>
                      <a
                        href="#rsvp"
                        className="hover:text-[#5B1418] transition-colors whitespace-nowrap shrink-0"
                      >
                        RSVP
                      </a>
                    </nav>

                    <div className="flex items-center shrink-0">
                      <a
                        href="#rsvp"
                        className="min-h-[40px] inline-flex items-center justify-center rounded-xl bg-[#5B1418] hover:bg-[#430D10] text-[#FCFBF8] px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1418]"
                      >
                        Kirim Ucapan
                      </a>
                    </div>
                  </div>
                </header>

                {/* Section 0: Maroon Opening Hero with Mega Mendung Clouds (Matching Video 00:04-00:08) */}
                <section
                  id="hero"
                  className="relative bg-[#5B1418] text-[#FCFBF8] min-h-[78dvh] sm:min-h-[82dvh] flex flex-col items-center justify-center px-6 py-16 sm:py-24 overflow-hidden border-b-4 border-[#C99E48]/60"
                >
                  {/* Top-Left & Bottom-Right Golden Mega Mendung Clouds */}
                  <motion.div
                    initial={{ opacity: 0, x: -48 }}
                    animate={{ opacity: 0.95, x: 0 }}
                    transition={{ duration: 1.4, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-lg flex justify-start mb-8 sm:mb-12"
                  >
                    <MegaMendungCloud className="w-32 sm:w-44 h-auto" />
                  </motion.div>

                  <div className="relative z-10 text-center max-w-xl mx-auto">
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.9, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
                      className="font-serif text-sm sm:text-base tracking-[0.14em] text-[#F3E7C8]"
                    >
                      Syukuran Walimatul Khitan
                    </motion.p>

                    <motion.h1
                      initial={{ opacity: 0, y: 16, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 1.25, delay: 1.85, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-4 font-script text-5xl sm:text-6xl lg:text-7xl text-[#E5C170] leading-[1.16] drop-shadow-sm"
                    >
                      Muhammad Alawi
                      <span className="block">Syamsul Arifin</span>
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.9, delay: 2.45, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-4 font-serif text-sm sm:text-base text-[#F3E7C8]/90 tracking-wide"
                    >
                      Sabtu, 26 Desember 2026
                    </motion.p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: 48 }}
                    animate={{ opacity: 0.95, x: 0 }}
                    transition={{ duration: 1.4, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-lg flex justify-end mt-8 sm:mt-12"
                  >
                    <MegaMendungCloud className="w-32 sm:w-44 h-auto scale-x-[-1]" />
                  </motion.div>

                  <motion.a
                    href="#salam"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.85 }}
                    transition={{ duration: 0.8, delay: 2.9 }}
                    aria-label="Gulir ke isi undangan"
                    className="mt-8 inline-flex flex-col items-center gap-1 text-xs text-[#F3E7C8]/80 hover:text-[#E5C170] transition-colors"
                  >
                    <span>Gulir ke Bawah</span>
                    <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
                  </motion.a>
                </section>

                {/* Section 1 & 2: Crisp White Salam, Oval Portrait & Profil Anak */}
                <section
                  id="salam"
                  className="relative bg-white py-12 sm:py-20 px-4 sm:px-8 lg:px-12 overflow-hidden"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl mx-auto text-center"
                  >
                    {/* Bismillah Arabic Calligraphy */}
                    <p
                      className="text-2xl sm:text-3xl text-[#241718] font-serif leading-relaxed"
                      lang="ar"
                      dir="rtl"
                    >
                      بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                    </p>

                    <h2 className="mt-5 font-serif italic text-2xl sm:text-3xl lg:text-4xl font-medium text-[#241718] leading-snug">
                      Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
                    </h2>

                    <p className="mt-4 font-serif italic text-sm sm:text-base lg:text-lg text-[#5F4E4F] leading-relaxed max-w-xl mx-auto">
                      Dengan memohon Rahmat dan Ridho Allah SWT, kami bermaksud menyelenggarakan
                      Syukuran Walimatul Khitan putra tercinta kami untuk Bapak/Ibu/Saudara/i{' '}
                      <span className="text-[#5B1418] font-semibold not-italic">
                        {guestDisplayName}
                      </span>
                      :
                    </p>

                    {/* Oval Double-Ring Portrait Frame (Profil Anak) */}
                    <div id="profil" className="mt-10 flex flex-col items-center scroll-mt-20">
                      <div className="relative w-56 h-72 sm:w-64 sm:h-84 rounded-full p-1.5 border border-[#C99E48] bg-white shadow-sm">
                        <div className="w-full h-full rounded-full overflow-hidden border border-[#5B1418]/20 bg-[#F4EFE4]">
                          {!profileImgError ? (
                            <img
                              src={`${import.meta.env.BASE_URL}assets/aistudio/Potret_Formal_Batik_Nusantara_ef5a5c33.png`}
                              alt="Muhammad Alawi Syamsul Arifin mengenakan beskap hitam dan blangkon batik"
                              referrerPolicy="no-referrer"
                              onError={() => setProfileImgError(true)}
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                              <User className="w-10 h-10 text-[#966B1F]" aria-hidden="true" />
                              <p className="mt-2 font-serif text-base text-[#241718]">
                                Muhammad Alawi Syamsul Arifin
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      <h2 className="mt-7 font-script text-4xl sm:text-5xl lg:text-6xl text-[#966B1F] leading-tight">
                        Muhammad Alawi Syamsul Arifin
                      </h2>

                      <div className="mt-2 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#5F4E4F]">
                        <span>Panggilan: Syam</span>
                        <span aria-hidden="true">·</span>
                        <span>Anak Pertama</span>
                      </div>

                      <div className="mt-5 font-serif text-sm sm:text-base text-[#241718]">
                        <p className="italic text-[#5F4E4F]">Putra dari</p>
                        <p className="mt-1 font-semibold">Bapak Cepi Arifin</p>
                        <p className="font-semibold">Ibu Ai Fatimah</p>
                      </div>
                    </div>

                    {/* Doa Orang Tua */}
                    <div className="mt-10 border border-[#C99E48]/45 bg-[#FCFBF8] rounded-2xl p-6 sm:p-8 text-center">
                      <p className="font-serif italic text-sm sm:text-base text-[#241718] leading-relaxed max-w-xl mx-auto">
                        &ldquo;Ya Allah, anugerahkanlah kepada putra kami keshalihan, akhlak yang
                        mulia, kesehatan yang paripurna, ilmu yang bermanfaat, serta jadikanlah ia
                        penyejuk hati bagi kedua orang tuanya. Aamiin Ya Robbal&apos;alamin.&rdquo;
                      </p>
                    </div>
                  </motion.div>
                </section>

                {/* Section 3: Hitung Mundur & Detail Acara (Alternating Royal Maroon Accent Band) */}
                <section
                  id="acara"
                  className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-[#FCFBF8] border-y border-[#C99E48]/30"
                >
                  <div className="max-w-4xl mx-auto">
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="text-center max-w-2xl mx-auto flex flex-col items-center"
                    >
                      <MegaMendungCloud className="w-28 h-auto mb-3 opacity-90" />
                      <p className="text-xs font-medium tracking-[0.16em] text-[#966B1F]">
                        Waktu &amp; Lokasi
                      </p>
                      <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#5B1418]">
                        Detail Acara Walimatul Khitan
                      </h2>
                      <div className="mt-3">
                        <SectionDivider />
                      </div>
                    </motion.div>

                    <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6"
                      >
                        <CountdownSection />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6 bg-white border border-[#C99E48]/50 rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
                      >
                        <div>
                          <p className="text-xs font-medium tracking-[0.16em] text-[#966B1F]">
                            Resepsi &amp; Tasyakuran
                          </p>
                          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#5B1418]">
                            Jadwal Pelaksanaan
                          </h3>

                          <div className="mt-6 space-y-5">
                            <div className="flex items-start gap-3.5">
                              <div className="w-10 h-10 rounded-xl bg-[#FCFBF8] border border-[#C99E48]/40 flex items-center justify-center shrink-0 text-[#966B1F]">
                                <Calendar className="w-5 h-5" aria-hidden="true" />
                              </div>
                              <div>
                                <p className="text-xs text-[#5F4E4F]">Hari &amp; Tanggal</p>
                                <p className="mt-0.5 text-base font-semibold text-[#241718]">
                                  Sabtu, 26 Desember 2026
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                              <div className="w-10 h-10 rounded-xl bg-[#FCFBF8] border border-[#C99E48]/40 flex items-center justify-center shrink-0 text-[#966B1F]">
                                <Clock className="w-5 h-5" aria-hidden="true" />
                              </div>
                              <div>
                                <p className="text-xs text-[#5F4E4F]">Waktu</p>
                                <p className="mt-0.5 text-base font-semibold text-[#241718] tabular-nums">
                                  08:00 WIB – Selesai
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                              <div className="w-10 h-10 rounded-xl bg-[#FCFBF8] border border-[#C99E48]/40 flex items-center justify-center shrink-0 text-[#966B1F]">
                                <MapPin className="w-5 h-5" aria-hidden="true" />
                              </div>
                              <div>
                                <p className="text-xs text-[#5F4E4F]">Lokasi Acara</p>
                                <p className="mt-0.5 text-sm sm:text-base font-medium text-[#241718] leading-relaxed">
                                  Desa Sukawargi, Jalan Kp Panggilingan, RT.02 RW.04, Sukawargi,
                                  Cisurupan, Kabupaten Garut, Jawa Barat
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-[#C99E48]/30">
                          <a
                            href={GOOGLE_MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#5B1418] hover:bg-[#430D10] text-[#FCFBF8] text-sm font-semibold px-6 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1418] whitespace-nowrap shrink-0"
                          >
                            <MapPin className="w-4 h-4 text-[#E5C170]" aria-hidden="true" />
                            <span>Buka di Google Maps</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                          </a>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </section>

                {/* Section 4: Galeri Foto */}
                <GallerySection />

                {/* Section 5: Amplop Digital */}
                <GiftSection />

                {/* Section 6: Buku Tamu & RSVP */}
                <RsvpSection initialGuestName={guestQueryParam} />

                {/* Footer */}
                <footer className="bg-[#430D10] text-[#FCFBF8] py-12 px-4 sm:px-8 border-t border-[#C99E48]/40">
                  <div className="max-w-3xl mx-auto text-center">
                    <p className="font-serif italic text-lg sm:text-xl text-[#E5C170]">
                      Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
                    </p>
                    <p className="mt-2 text-sm text-[#F3E7C8]/80">
                      Terima kasih atas doa restu dan kehadirannya.
                    </p>
                    <p className="mt-4 font-serif text-base sm:text-lg text-[#FCFBF8]">
                      Keluarga Bapak Cepi Arifin &amp; Ibu Ai Fatimah
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-[#F3E7C8]/75">
                      <button
                        type="button"
                        onClick={() => setIsOpened(false)}
                        className="min-h-[44px] px-3 underline underline-offset-4 hover:text-[#E5C170] transition-colors cursor-pointer"
                      >
                        Kembali ke Sampul
                      </button>
                    </div>
                  </div>
                </footer>
              </div>

              {/* Right Ornate Batik Side Border */}
              <div className="hidden sm:block shrink-0">
                <BatikSideBorder side="right" />
              </div>

              {/* Floating Circular Gold Music Button (Matches Video Bottom-Right) */}
              <button
                type="button"
                onClick={handleToggleMusic}
                aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
                title={isPlaying ? 'Jeda musik' : 'Putar musik'}
                className="fixed bottom-18 right-3 sm:bottom-6 sm:right-6 z-40 w-12 h-12 rounded-full bg-[#D4A84E] hover:bg-[#C99E48] active:scale-95 text-[#430D10] shadow-lg shadow-black/25 border border-[#F3E7C8]/70 flex items-center justify-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C170]"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Music className="w-5 h-5" aria-hidden="true" />
                )}
              </button>

              {/* Mobile Bottom Thumb Navigation Bar (56px height, <8% viewport height) */}
              <nav
                aria-label="Navigasi Cepat Seluler"
                className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#430D10]/95 backdrop-blur-md border-t border-[#C99E48]/40 grid grid-cols-4 items-center text-[#F3E7C8]"
              >
                <a
                  href="#profil"
                  className="min-h-[44px] flex flex-col items-center justify-center hover:text-[#E5C170] transition-colors"
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                  <span className="text-[10px] font-medium mt-0.5">Profil</span>
                </a>
                <a
                  href="#acara"
                  className="min-h-[44px] flex flex-col items-center justify-center hover:text-[#E5C170] transition-colors"
                >
                  <CalendarHeart className="w-4 h-4" aria-hidden="true" />
                  <span className="text-[10px] font-medium mt-0.5">Acara</span>
                </a>
                <a
                  href="#galeri"
                  className="min-h-[44px] flex flex-col items-center justify-center hover:text-[#E5C170] transition-colors"
                >
                  <Images className="w-4 h-4" aria-hidden="true" />
                  <span className="text-[10px] font-medium mt-0.5">Galeri</span>
                </a>
                <a
                  href="#rsvp"
                  className="min-h-[44px] flex flex-col items-center justify-center hover:text-[#E5C170] transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                    <MessageSquareHeart className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] font-medium mt-0.5">RSVP</span>
                </a>
              </nav>
            </motion.div>
          )}

          {/* Root-level Symmetrical Batik Gate Curtain Overlay (Sweeps closed over Cover, then parts open to reveal Hero) */}
          {curtainPhase !== 'idle' && (
            <div
              className="fixed inset-0 z-50 pointer-events-none flex overflow-hidden"
              aria-hidden="true"
            >
              <motion.div
                initial={{ x: '-100%' }}
                animate={{
                  x:
                    curtainPhase === 'closing' || curtainPhase === 'closed'
                      ? '0%'
                      : '-100%',
                }}
                transition={{
                  duration: curtainPhase === 'opening' ? 1.75 : 0.78,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-1/2 h-full"
              >
                <BatikCurtainDoor side="left" />
              </motion.div>
              <motion.div
                initial={{ x: '100%' }}
                animate={{
                  x:
                    curtainPhase === 'closing' || curtainPhase === 'closed'
                      ? '0%'
                      : '100%',
                }}
                transition={{
                  duration: curtainPhase === 'opening' ? 1.75 : 0.78,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-1/2 h-full"
              >
                <BatikCurtainDoor side="right" />
              </motion.div>
            </div>
          )}
      </div>
    </MotionConfig>
  );
}
