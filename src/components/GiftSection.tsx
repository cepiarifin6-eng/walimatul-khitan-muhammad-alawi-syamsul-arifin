import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, CreditCard, Smartphone } from 'lucide-react';
import { MegaMendungCloud, SectionDivider } from './Ornaments';

interface GiftAccount {
  id: string;
  provider: string;
  type: 'bank' | 'ewallet';
  accountNumber: string;
  accountName: string;
}

const ACCOUNTS: GiftAccount[] = [
  {
    id: 'seabank',
    provider: 'SeaBank',
    type: 'bank',
    accountNumber: '901426221603',
    accountName: 'Cepi Arifin',
  },
  {
    id: 'gopay',
    provider: 'GoPay',
    type: 'ewallet',
    accountNumber: '08980160781',
    accountName: 'Cepi Arifin',
  },
];

async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function GiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (account: GiftAccount) => {
    const ok = await copyText(account.accountNumber);
    if (ok) {
      setCopiedId(account.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === account.id ? null : current));
      }, 2400);
    }
  };

  return (
    <section id="amplop" className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-[#5B1418] text-[#FCFBF8]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto flex flex-col items-center"
        >
          <MegaMendungCloud className="w-28 h-auto mb-4 opacity-90" />
          <p className="text-xs font-medium tracking-[0.16em] text-[#E5C170]">
            Amplop Digital
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#FCFBF8]">
            Tanda Kasih &amp; Kado Cashless
          </h2>
          <div className="mt-3">
            <SectionDivider light />
          </div>
          <p className="mt-3 font-serif italic text-sm sm:text-base text-[#F3E7C8]/85 leading-relaxed">
            Doa restu dan kehadiran Bapak/Ibu/Saudara/i merupakan karunia terindah bagi kami.
            Apabila berkenan menyampaikan tanda kasih secara cashless, dapat melalui rekening berikut:
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACCOUNTS.map((account, idx) => {
            const isCopied = copiedId === account.id;
            return (
              <motion.div
                key={account.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FCFBF8] text-[#241718] border border-[#C99E48]/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#5B1418]/15">
                    <div>
                      <p className="text-xs text-[#5F4E4F]">
                        {account.type === 'bank' ? 'Transfer Bank' : 'Dompet Digital'}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-[#5B1418]">
                        {account.provider}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#F4EFE4] border border-[#C99E48]/40 flex items-center justify-center text-[#966B1F]">
                      {account.type === 'bank' ? (
                        <CreditCard className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Smartphone className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                  </div>

                  <div className="py-6">
                    <p className="text-xs text-[#5F4E4F]">Nomor Rekening / Akun</p>
                    <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-[#241718] tabular-nums select-all">
                      {account.accountNumber}
                    </p>
                    <p className="mt-2 text-sm text-[#5F4E4F]">
                      Atas Nama:{' '}
                      <span className="font-semibold text-[#241718]">{account.accountName}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(account)}
                  className={`min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1418] whitespace-nowrap shrink-0 ${
                    isCopied
                      ? 'bg-[#5B1418] text-[#FCFBF8]'
                      : 'bg-[#F4EFE4] hover:bg-[#5B1418] text-[#5B1418] hover:text-[#FCFBF8] border border-[#C99E48]/60'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#E5C170]" aria-hidden="true" />
                      <span>Nomor Rekening Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Salin Nomor Rekening</span>
                    </>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
