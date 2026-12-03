import { useEffect, useState } from 'react';
import { CalendarPlus } from 'lucide-react';

// Sabtu, 26 Desember 2026, pukul 08:00 WIB (UTC+7)
const EVENT_TARGET_MS = new Date('2026-12-26T08:00:00+07:00').getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = EVENT_TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

function padTwo(val: number): string {
  return String(val).padStart(2, '0');
}

function downloadIcsFile() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Walimatul Khitan//Muhammad Alawi Syamsul Arifin//ID',
    'BEGIN:VEVENT',
    'UID:walimatul-khitan-syam-20261226@garut',
    'DTSTAMP:20261120T000000Z',
    'DTSTART:20261226T010000Z',
    'DTEND:20261226T080000Z',
    'SUMMARY:Walimatul Khitan - Muhammad Alawi Syamsul Arifin (Syam)',
    'DESCRIPTION:Syukuran Walimatul Khitan putra pertama Bapak Cepi Arifin & Ibu Ai Fatimah.',
    'LOCATION:Desa Sukawargi, Jalan Kp Panggilingan, RT.02 RW.04, Sukawargi, Cisurupan, Kabupaten Garut, Jawa Barat',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Walimatul-Khitan-Syam-26-Des-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Hari', value: String(timeLeft.days) },
    { label: 'Jam', value: padTwo(timeLeft.hours) },
    { label: 'Menit', value: padTwo(timeLeft.minutes) },
    { label: 'Detik', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <div className="bg-[#5B1418] text-[#FCFBF8] border border-[#C99E48]/50 rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full">
      <div>
        <p className="text-xs font-medium tracking-[0.16em] text-[#E5C170]">
          Menuju Hari Bahagia
        </p>
        <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#FCFBF8]">
          Hitung Mundur Acara
        </h3>
        <p className="mt-2 text-sm text-[#F3E7C8]/80 leading-relaxed">
          {timeLeft.isPast
            ? 'Acara Walimatul Khitan telah berlangsung. Terima kasih atas doa dan kehadirannya.'
            : 'InsyaAllah acara akan dilaksanakan pada Sabtu, 26 Desember 2026 pukul 08:00 WIB.'}
        </p>
      </div>

      <div className="my-8 grid grid-cols-4 divide-x divide-[#C99E48]/30 border border-[#C99E48]/40 rounded-xl bg-[#430D10]/85">
        {units.map((unit) => (
          <div key={unit.label} className="py-4 px-2 sm:py-5 text-center">
            <div className="font-serif text-2xl sm:text-4xl font-semibold text-[#E5C170] tabular-nums">
              {unit.value}
            </div>
            <div className="mt-1 text-xs text-[#F3E7C8]/80">{unit.label}</div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={downloadIcsFile}
        className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#C99E48]/60 hover:bg-[#C99E48]/20 text-[#FCFBF8] text-sm font-medium px-5 py-2.5 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C170] whitespace-nowrap shrink-0"
      >
        <CalendarPlus className="w-4 h-4 text-[#E5C170]" aria-hidden="true" />
        <span>Simpan ke Kalender</span>
      </button>
    </div>
  );
}
