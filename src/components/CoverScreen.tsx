import { motion } from 'motion/react';
import { MailOpen } from 'lucide-react';
import { BatikSideBorder, MegaMendungCloud } from './Ornaments';

interface CoverScreenProps {
  guestName: string;
  onOpen: () => void;
}

export function CoverScreen({ guestName, onOpen }: CoverScreenProps) {
  return (
    <div className="relative min-h-dvh w-full bg-[#5B1418] text-[#FCFBF8] flex items-stretch justify-between overflow-hidden">
      {/* Left Batik Border + Triple Gold Lines */}
      <div className="shrink-0">
        <BatikSideBorder side="left" />
      </div>

      {/* Center Royal Maroon Gate */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-4 py-10 sm:px-10 sm:py-14">
        {/* Subtle radial maroon warmth */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(201, 158, 72, 0.12) 0%, rgba(91, 20, 24, 0) 68%)',
          }}
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center text-center"
        >
          {/* Top Golden Mega Mendung Cloud */}
          <MegaMendungCloud className="w-36 sm:w-44 h-auto mb-6 sm:mb-8 opacity-95" />

          <p className="font-serif text-sm sm:text-base tracking-[0.12em] text-[#F3E7C8]">
            Walimatul Khitan
          </p>

          <h1 className="mt-3 font-script text-5xl sm:text-6xl lg:text-7xl text-[#E5C170] leading-[1.18] drop-shadow-sm">
            Muhammad Alawi
            <span className="block">Syamsul Arifin</span>
          </h1>

          <p className="mt-3 font-serif text-sm sm:text-base text-[#F3E7C8]/90 tracking-wide">
            Sabtu, 26 Desember 2026
          </p>

          {/* Dynamic Guest Invitation Box */}
          <div className="mt-8 w-full max-w-sm border border-[#C99E48]/50 bg-[#430D10]/85 rounded-xl px-5 py-4">
            <p className="text-xs text-[#F3E7C8]/75">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
            <p className="mt-1 font-serif text-lg sm:text-xl font-medium text-[#FCFBF8] break-words">
              {guestName}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="mt-6 min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#C99E48] hover:bg-[#DFB968] active:scale-[0.98] text-[#430D10] font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C170] whitespace-nowrap shrink-0"
          >
            <MailOpen className="w-5 h-5" aria-hidden="true" />
            <span>Buka Undangan</span>
          </button>

          {/* Bottom Golden Mega Mendung Cloud */}
          <MegaMendungCloud className="w-32 sm:w-40 h-auto mt-8 sm:mt-10 opacity-90 scale-x-[-1]" />
        </motion.div>
      </div>

      {/* Right Batik Border + Triple Gold Lines */}
      <div className="shrink-0">
        <BatikSideBorder side="right" />
      </div>
    </div>
  );
}
