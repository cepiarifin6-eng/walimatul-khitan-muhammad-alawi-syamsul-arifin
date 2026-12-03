import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageSquareHeart, Send, XCircle } from 'lucide-react';
import type { AttendanceStatus, RsvpEntry, RsvpStats } from '../types';
import { SectionDivider } from './Ornaments';

const STORAGE_KEY = 'walimatul_khitan_syam_rsvp_v1';

interface RsvpSectionProps {
  initialGuestName?: string;
}

function computeStats(entries: RsvpEntry[]): RsvpStats {
  let hadir = 0;
  let tidakHadir = 0;
  for (const item of entries) {
    if (item.attendance === 'hadir') hadir += 1;
    else tidakHadir += 1;
  }
  return { hadir, tidakHadir, total: entries.length };
}

function formatDateIndo(isoString: string): string {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return '';
  }
}

export function RsvpSection({ initialGuestName = '' }: RsvpSectionProps) {
  const [name, setName] = useState(initialGuestName);
  const [attendance, setAttendance] = useState<AttendanceStatus>('hadir');
  const [message, setMessage] = useState('');
  const [entries, setEntries] = useState<RsvpEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadEntries() {
      let localEntries: RsvpEntry[] = [];
      try {
        const cached = localStorage.getItem(STORAGE_KEY);
        if (cached) {
          const parsed: unknown = JSON.parse(cached);
          if (Array.isArray(parsed)) {
            localEntries = parsed;
          }
        }
      } catch {
        // Ignore storage read error
      }

      try {
        const res = await fetch('/api/rsvp');
        const isJson = res.headers.get('content-type')?.includes('application/json');
        if (res.ok && isJson) {
          const data = (await res.json()) as { entries?: RsvpEntry[] };
          if (active && Array.isArray(data.entries)) {
            const merged =
              data.entries.length > 0 ? data.entries : localEntries;
            setEntries(merged);
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            } catch {
              // Ignore storage write error
            }
            setIsLoading(false);
            return;
          }
        }
      } catch {
        // Fallback to localStorage entries
      }

      if (active) {
        setEntries(localEntries);
        setIsLoading(false);
      }
    }

    loadEntries();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Mohon tuliskan nama Anda (minimal 2 karakter).');
      return;
    }
    if (trimmedMessage.length < 3) {
      setErrorMsg('Mohon tuliskan ucapan dan doa terbaik Anda.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          attendance,
          message: trimmedMessage,
        }),
      });

      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = (await res.json()) as { entries?: RsvpEntry[]; entry?: RsvpEntry };
        const updated = Array.isArray(data.entries)
          ? data.entries
          : data.entry
            ? [data.entry, ...entries]
            : entries;
        setEntries(updated);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage error
        }
        setMessage('');
        setSuccessMsg('Terima kasih, konfirmasi kehadiran dan doa Anda telah tersimpan.');
        setIsSubmitting(false);
        return;
      } else {
        const errData = (await res.json().catch(() => null)) as { error?: string } | null;
        if (errData?.error) {
          setErrorMsg(errData.error);
          setIsSubmitting(false);
          return;
        }
      }
    } catch {
      // Fallback to client-side local persistence if offline
    }

    const fallbackEntry: RsvpEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: trimmedName,
      attendance,
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
    };
    const updated = [fallbackEntry, ...entries];
    setEntries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage error
    }
    setMessage('');
    setSuccessMsg('Terima kasih, ucapan dan doa Anda berhasil ditambahkan.');
    setIsSubmitting(false);
  };

  const stats = computeStats(entries);

  return (
    <section id="rsvp" className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-medium tracking-[0.16em] text-[#966B1F]">
            Buku Tamu &amp; RSVP
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#5B1418]">
            Konfirmasi Kehadiran &amp; Ucapan Doa
          </h2>
          <div className="mt-3">
            <SectionDivider />
          </div>
          <p className="mt-3 font-serif italic text-sm sm:text-base text-[#5F4E4F] leading-relaxed">
            Kehadiran dan untaian doa Bapak/Ibu/Saudara/i merupakan kebahagiaan serta kehormatan
            bagi keluarga kami.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form RSVP */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#FCFBF8] border border-[#C99E48]/45 rounded-2xl p-6 sm:p-7 space-y-5"
          >
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-sm font-medium text-[#241718] mb-2"
              >
                Nama Lengkap
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={80}
                placeholder="Masukkan nama Anda"
                className="w-full min-h-[44px] rounded-xl border border-[#C99E48]/45 bg-white px-4 py-2.5 text-sm text-[#241718] placeholder:text-[#5F4E4F]/55 focus:outline-none focus:border-[#5B1418] focus:ring-2 focus:ring-[#5B1418]/15 transition-colors"
                required
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-[#241718] mb-2">
                Konfirmasi Kehadiran
              </span>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#F4EFE4] rounded-xl">
                <button
                  type="button"
                  onClick={() => setAttendance('hadir')}
                  className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    attendance === 'hadir'
                      ? 'bg-[#5B1418] text-[#FCFBF8] shadow-sm'
                      : 'text-[#5F4E4F] hover:text-[#241718]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Hadir</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('tidak_hadir')}
                  className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    attendance === 'tidak_hadir'
                      ? 'bg-[#5B1418] text-[#FCFBF8] shadow-sm'
                      : 'text-[#5F4E4F] hover:text-[#241718]'
                  }`}
                >
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Tidak Hadir</span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="rsvp-message"
                  className="block text-sm font-medium text-[#241718]"
                >
                  Ucapan &amp; Doa
                </label>
                <span className="text-xs text-[#5F4E4F] tabular-nums">
                  {message.length}/500
                </span>
              </div>
              <textarea
                id="rsvp-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                placeholder="Tuliskan ucapan selamat dan doa untuk ananda Syam..."
                className="w-full rounded-xl border border-[#C99E48]/45 bg-white px-4 py-3 text-sm text-[#241718] placeholder:text-[#5F4E4F]/55 focus:outline-none focus:border-[#5B1418] focus:ring-2 focus:ring-[#5B1418]/15 transition-colors resize-y"
                required
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5"
              >
                {errorMsg}
              </p>
            )}

            {successMsg && (
              <p
                role="status"
                className="text-sm text-[#5B1418] bg-[#F4EFE4] border border-[#C99E48]/50 rounded-xl px-4 py-2.5"
              >
                {successMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#5B1418] hover:bg-[#430D10] disabled:opacity-60 text-[#FCFBF8] text-sm font-semibold px-6 py-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1418] whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4 text-[#E5C170]" aria-hidden="true" />
              <span>{isSubmitting ? 'Mengirim...' : 'Kirim Ucapan & RSVP'}</span>
            </button>
          </motion.form>

          {/* Daftar Komentar / Buku Tamu */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#FCFBF8] border border-[#C99E48]/45 rounded-2xl p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#5B1418]/15">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#5B1418]">
                Daftar Ucapan Tamu
              </h3>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5F4E4F] tabular-nums">
                <span>{stats.hadir} Hadir</span>
                <span aria-hidden="true">·</span>
                <span>{stats.tidakHadir} Tidak Hadir</span>
                <span aria-hidden="true">·</span>
                <span>{stats.total} Ucapan</span>
              </div>
            </div>

            {isLoading ? (
              <div className="py-12 text-center text-sm text-[#5F4E4F]">
                Memuat ucapan tamu...
              </div>
            ) : entries.length === 0 ? (
              <div className="py-12 text-center">
                <MessageSquareHeart
                  className="w-8 h-8 text-[#966B1F]/70 mx-auto"
                  aria-hidden="true"
                />
                <p className="mt-3 font-serif text-lg text-[#241718]">
                  Belum ada ucapan doa
                </p>
                <p className="mt-1 text-sm text-[#5F4E4F]">
                  Jadilah yang pertama mengirimkan doa terbaik untuk Syam.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#5B1418]/10 max-h-[520px] overflow-y-auto pr-1">
                {entries.map((entry) => (
                  <li key={entry.id} className="py-5 first:pt-4 last:pb-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm sm:text-base text-[#241718]">
                        {entry.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F4E4F]">
                        {entry.attendance === 'hadir' ? (
                          <>
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#5B1418]"
                              aria-hidden="true"
                            />
                            <span className="text-[#5B1418]">Hadir</span>
                          </>
                        ) : (
                          <>
                            <XCircle
                              className="w-3.5 h-3.5 text-[#5F4E4F]"
                              aria-hidden="true"
                            />
                            <span>Tidak Hadir</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#241718]/85 leading-relaxed whitespace-pre-line">
                      {entry.message}
                    </p>
                    {entry.createdAt && (
                      <p className="mt-2 text-xs text-[#5F4E4F]/80 tabular-nums">
                        {formatDateIndo(entry.createdAt)}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
