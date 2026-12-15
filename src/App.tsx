import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  QrCode,
  Sparkles,
} from 'lucide-react';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  CurrencyCode,
  INSTAGRAM_DM_URL,
  openExternalSecurely,
  openRateInquiry,
  PORTFOLIO_URL,
  RATE_PACKAGES,
  WHATSAPP_DIRECT_URL,
} from './data/packages';

const PORTFOLIO_QR_SRC = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
  PORTFOLIO_URL
)}`;

export default function App() {
  const [view, setView] = useState<'card' | 'rates'>('card');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [selectedPkgId, setSelectedPkgId] = useState<'simple' | 'ai-3d'>('ai-3d');
  const [businessNote, setBusinessNote] = useState('');
  const [qrError, setQrError] = useState(false);

  const selectedPkg =
    RATE_PACKAGES.find((pkg) => pkg.id === selectedPkgId) ?? RATE_PACKAGES[1];

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    openRateInquiry({
      packageName: selectedPkg.name,
      price: selectedPkg.prices[currency],
      note: businessNote,
    });
  };

  return (
    <div className="min-h-screen bg-[#EAE8E3] bg-[radial-gradient(circle_at_50%_20%,#F5F4EF_0%,#E4E1D9_100%)] text-[#14171F] flex flex-col items-center justify-center px-4 py-8 sm:px-6">
      {/* Authentic Physical Visiting Card Container (Flips cleanly between Card and Rates & Book) */}
      <main
        aria-label="Physical Visiting Card"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[#D4CFC4] shadow-[0_24px_48px_-14px_rgba(20,23,31,0.28),0_6px_16px_-4px_rgba(20,23,31,0.12)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {view === 'card' ? (
            <motion.div
              key="visiting-card-front"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-[1.12fr_1fr] sm:min-h-[304px]"
            >
              {/* Left Side: Matte Charcoal #14171F with subtle gold/brass foil accent line */}
              <div className="relative flex flex-col justify-between bg-[#14171F] bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.045),transparent_65%)] p-6 sm:p-7 sm:border-r sm:border-[#C5A059]/35">
                {/* Subtle Left Gold/Brass Foil Edge Line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#DFC07C] via-[#C5A059] to-[#8F6C2C]"
                />

                {/* Monogram Stamp + Identity */}
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-label="HM Monogram Stamp"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C5A059]/60 bg-[#1B1F2A] font-display text-sm font-bold tracking-widest text-[#DFC07C] shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]"
                    >
                      HM
                    </span>
                    <span
                      className="h-px flex-1 bg-gradient-to-r from-[#C5A059]/35 to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <h1 className="mt-5 font-display text-xl sm:text-[22px] font-bold tracking-tight text-[#FAF9F6] leading-snug [text-shadow:0_1px_2px_rgba(0,0,0,0.7)]">
                    Mohammad Hamza Murtaza
                  </h1>
                  <p className="mt-1 text-xs sm:text-[13px] font-medium tracking-wide text-[#D4B475]">
                    AI Mobile App &amp; 3D Web Developer
                  </p>
                </div>

                {/* Clean Contact Lines */}
                <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-xs text-[#E5E7EB]">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                    <span>Islamabad, Pakistan</span>
                  </div>

                  <a
                    href={INSTAGRAM_DM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      openExternalSecurely(INSTAGRAM_DM_URL);
                    }}
                    className="flex items-center gap-2.5 text-[#E5E7EB] transition-colors hover:text-[#DFC07C] focus-visible:outline-none focus-visible:underline"
                  >
                    <Instagram className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                    <span className="truncate">@hamzamurtaza.aiapps</span>
                  </a>

                  <a
                    href={PORTFOLIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      openExternalSecurely(PORTFOLIO_URL);
                    }}
                    className="flex items-center gap-2.5 text-[#E5E7EB] transition-colors hover:text-[#DFC07C] focus-visible:outline-none focus-visible:underline"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                    <span className="truncate">hamza-ai-mobile-app-portfolio.vercel.app</span>
                  </a>
                </div>
              </div>

              {/* Right Side: Warm Ivory #FAF9F6 Matte Card Stock */}
              <div className="flex flex-col items-center justify-center bg-[#FAF9F6] bg-[radial-gradient(circle_at_bottom_right,rgba(197,160,89,0.07),transparent_65%)] py-6 px-0">
                <div className="rounded-xl border border-[#E5E0D5] bg-white p-2 shadow-[0_2px_10px_rgba(20,23,31,0.06)]">
                  {!qrError ? (
                    <img
                      src={PORTFOLIO_QR_SRC}
                      alt="QR code to view Mohammad Hamza Murtaza Portfolio"
                      width={124}
                      height={124}
                      referrerPolicy="no-referrer"
                      onError={() => setQrError(true)}
                      className="h-[124px] w-[124px] rounded-md object-contain"
                    />
                  ) : (
                    <div className="flex h-[124px] w-[124px] flex-col items-center justify-center gap-1.5 rounded-md bg-[#FAF9F6] text-gray-500">
                      <QrCode className="h-9 w-9 text-gray-400" aria-hidden="true" />
                      <span className="text-[10px] font-medium">Portfolio QR</span>
                    </div>
                  )}
                </div>

                <p className="mt-2.5 text-center text-[11px] font-semibold tracking-wide text-[#4B5563]">
                  Scan to View Portfolio
                </p>

                {/* Sleek WhatsApp & Rates & Book Action Pair Inside Warm Ivory Section */}
                <div className="mt-3.5 flex items-center justify-center gap-2 w-full px-4">
                  <a
                    href={WHATSAPP_DIRECT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      openExternalSecurely(WHATSAPP_DIRECT_URL);
                    }}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setView('rates')}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-[#D4CFC4] bg-white px-3 py-2 text-xs font-semibold text-[#14171F] shadow-2xs transition-colors duration-150 hover:border-[#14171F]/40 hover:bg-[#F3F1EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14171F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3 shrink-0 text-[#C5A059]" aria-hidden="true" />
                    <span>Rates &amp; Book</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="visiting-card-rates"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col bg-[#FAF9F6]"
            >
              {/* Top Charcoal Bar with Back to Card & USD | PKR Toggle */}
              <div className="relative flex flex-wrap items-center justify-between gap-3 bg-[#14171F] px-5 py-3.5 text-white border-b border-[#C5A059]/35">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#DFC07C] via-[#C5A059] to-[#8F6C2C]"
                />

                <button
                  type="button"
                  onClick={() => setView('card')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-white/10 hover:text-[#DFC07C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC07C] whitespace-nowrap cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                  <span>Back to Card</span>
                </button>

                <div
                  role="group"
                  aria-label="Currency toggle"
                  className="inline-flex items-center rounded-full border border-white/15 bg-[#1B1F2A] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    aria-pressed={currency === 'USD'}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      currency === 'USD'
                        ? 'bg-[#C5A059] text-[#14171F]'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    USD
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('PKR')}
                    aria-pressed={currency === 'PKR'}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      currency === 'PKR'
                        ? 'bg-[#C5A059] text-[#14171F]'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    PKR
                  </button>
                </div>
              </div>

              {/* Compact Rate & Booking Form Inside Warm Ivory Card Stock */}
              <form onSubmit={handleSendInquiry} className="p-5 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {RATE_PACKAGES.map((pkg) => {
                    const isSelected = selectedPkgId === pkg.id;
                    const price = pkg.prices[currency];

                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkgId(pkg.id)}
                        aria-pressed={isSelected}
                        className={`relative flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14171F] ${
                          isSelected
                            ? 'border-[#14171F] bg-white shadow-[0_4px_14px_-4px_rgba(20,23,31,0.14)]'
                            : 'border-[#E5E0D5] bg-white/70 hover:border-[#C5A059]/70 hover:bg-white'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold tracking-wide text-[#987433]">
                              {pkg.label}
                            </span>
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                isSelected
                                  ? 'border-[#16A34A] bg-[#16A34A] text-white'
                                  : 'border-[#D4CFC4] bg-transparent'
                              }`}
                              aria-hidden="true"
                            >
                              {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                            </span>
                          </div>

                          <h2 className="mt-1.5 font-display text-sm font-bold text-[#14171F] leading-snug">
                            {pkg.name}
                          </h2>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-[#F0ECE3] pt-2.5">
                          <span className="font-mono tabular-nums text-lg font-bold text-[#14171F]">
                            {price}
                          </span>
                          <span className="text-[11px] font-medium text-[#4B5563] whitespace-nowrap">
                            {pkg.delivery}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Single Clean Business Type / Problem Input */}
                <div className="mt-3.5">
                  <input
                    type="text"
                    value={businessNote}
                    onChange={(e) => setBusinessNote(e.target.value)}
                    placeholder="Business Type / Problem (e.g. Clinic needing online booking)"
                    aria-label="Business Type or Problem"
                    className="w-full rounded-lg border border-[#DCD7CB] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#14171F] placeholder:text-gray-400 transition-colors focus:border-[#14171F] focus:outline-none"
                  />
                </div>

                {/* Primary Emerald WhatsApp Send Button */}
                <div className="mt-3.5 flex flex-col items-center gap-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] active:scale-[0.99] whitespace-nowrap cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Send Inquiry on WhatsApp</span>
                  </button>

                  <p className="text-[11px] font-medium text-[#6B7280]">
                    50% Advance <span aria-hidden="true">•</span> 50% on Delivery
                  </p>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <OfflineIndicator />
    </div>
  );
}
