import React, { useState } from 'react';
import { Globe, Instagram, MapPin, MessageCircle, QrCode } from 'lucide-react';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  INSTAGRAM_DM_URL,
  openExternalSecurely,
  PORTFOLIO_URL,
  WHATSAPP_DIRECT_URL,
} from './data/packages';

const PORTFOLIO_QR_SRC = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
  PORTFOLIO_URL
)}`;

export default function App() {
  const [qrError, setQrError] = useState(false);

  return (
    <div className="min-h-screen bg-[#EAE8E3] bg-[radial-gradient(circle_at_50%_20%,#F5F4EF_0%,#E4E1D9_100%)] text-[#14171F] flex flex-col items-center justify-center px-4 py-8 sm:px-6">
      {/* Authentic Physical Visiting Card (Matte Charcoal & Warm Ivory Split) */}
      <main
        aria-label="Physical Visiting Card"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[#D4CFC4] shadow-[0_24px_48px_-14px_rgba(20,23,31,0.28),0_6px_16px_-4px_rgba(20,23,31,0.12)]"
      >
        <div className="grid grid-cols-1 sm:grid-cols-12 sm:min-h-[304px]">
          {/* Left Side: Matte Charcoal #14171F with subtle gold/brass foil accent line */}
          <div className="relative flex flex-col justify-between bg-[#14171F] bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.045),transparent_65%)] p-6 sm:col-span-7 sm:p-7 sm:border-r sm:border-[#C5A059]/35">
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
                <span className="h-px flex-1 bg-gradient-to-r from-[#C5A059]/35 to-transparent" aria-hidden="true" />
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
          <div className="flex flex-col items-center justify-center bg-[#FAF9F6] bg-[radial-gradient(circle_at_bottom_right,rgba(197,160,89,0.07),transparent_65%)] p-6 sm:col-span-5 sm:p-7">
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-2.5 shadow-[0_2px_10px_rgba(20,23,31,0.06)]">
              {!qrError ? (
                <img
                  src={PORTFOLIO_QR_SRC}
                  alt="QR code to view Mohammad Hamza Murtaza Portfolio"
                  width={136}
                  height={136}
                  referrerPolicy="no-referrer"
                  onError={() => setQrError(true)}
                  className="h-[136px] w-[136px] rounded-md object-contain"
                />
              ) : (
                <div className="flex h-[136px] w-[136px] flex-col items-center justify-center gap-1.5 rounded-md bg-[#FAF9F6] text-gray-500">
                  <QrCode className="h-9 w-9 text-gray-400" aria-hidden="true" />
                  <span className="text-[10px] font-medium">Portfolio QR</span>
                </div>
              )}
            </div>

            <p className="mt-2.5 text-center text-[11px] font-semibold tracking-wide text-[#4B5563]">
              Scan to View Portfolio
            </p>

            {/* Single Sleek Emerald Green WhatsApp Button Inside Warm Ivory Section */}
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                openExternalSecurely(WHATSAPP_DIRECT_URL);
              }}
              className="mt-3.5 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] active:scale-[0.98] whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </main>

      <OfflineIndicator />
    </div>
  );
}
