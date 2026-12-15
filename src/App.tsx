import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import html2canvas from 'html2canvas-pro';
import {
  ArrowUpRight,
  Check,
  ImageDown,
  Instagram,
  Loader2,
  MapPin,
  MessageCircle,
  QrCode,
  Share2,
  UserPlus,
} from 'lucide-react';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import {
  buildWhatsAppPackageUrl,
  CurrencyCode,
  downloadVCard,
  INSTAGRAM_DM_URL,
  LOCATION_TEXT,
  openExternalSecurely,
  openWhatsAppPackage,
  PACKAGES,
  WHATSAPP_DIRECT_URL,
} from './data/packages';

export default function App() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [pageUrl, setPageUrl] = useState<string>('');
  const [qrError, setQrError] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setPageUrl(window.location.href);
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const qrImageUrl = pageUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(pageUrl)}`
    : '';

  const copyTextToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleShareLink = async () => {
    const urlToShare = pageUrl || window.location.href;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Hamza Murtaza — AI & 3D Web App Developer',
          text: 'Connect with Hamza Murtaza or view Web App packages.',
          url: urlToShare,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          return;
        }
      }
    }
    await copyTextToClipboard(urlToShare);
    showToast('Link Copied!');
  };

  const handleCopyLocation = async () => {
    await copyTextToClipboard(LOCATION_TEXT);
    showToast('Address Copied!');
  };

  const handleSaveVCard = () => {
    downloadVCard();
    showToast('Contact (.vcf) Saved!');
  };

  const handleDownloadCardPng = async () => {
    if (!cardRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2.5,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#FFFFFF',
        logging: false,
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'Hamza-Murtaza-Business-Card.png';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Card PNG Downloaded!');
    } catch {
      showToast('Could not export image. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] flex flex-col items-center justify-center px-4 py-6 sm:py-10">
      {/* Subtle Top PWA Install Action Outside Captured Card */}
      <div className="mb-3 flex w-full max-w-[440px] items-center justify-end">
        <PWAInstallButton />
      </div>

      {/* Main Digital Business Card Container (Captured via cardRef) */}
      <main
        ref={cardRef}
        className="w-full max-w-[440px] overflow-hidden rounded-3xl border border-gray-200/90 bg-white shadow-[0_8px_30px_-8px_rgba(17,24,39,0.1),0_1px_3px_rgba(17,24,39,0.05)]"
      >
        {/* 1. Curved Dark Slate Top Banner */}
        <div className="relative bg-[#111827] px-6 pt-7 pb-14 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(22,163,74,0.18),transparent_60%)]"
          />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider text-gray-300 uppercase">
              Digital Business Card
            </span>
            <span className="text-[11px] font-medium text-emerald-400">
              Available for Projects
            </span>
          </div>

          {/* Subtle Geometric Wave Divider */}
          <svg
            aria-hidden="true"
            viewBox="0 0 440 36"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-9 w-full text-white"
          >
            <path
              d="M0,18 C115,42 300,-6 440,22 L440,36 L0,36 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Overlapping Circular HM Monogram Avatar + Scannable QR Code */}
        <div className="relative z-10 -mt-11 flex items-end justify-between gap-4 px-6">
          <div
            aria-label="Hamza Murtaza monogram"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#111827] font-display text-2xl font-bold tracking-tight text-white shadow-md"
          >
            HM
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm">
            {qrImageUrl && !qrError ? (
              <img
                src={qrImageUrl}
                alt="QR code for Hamza Murtaza Digital Business Card"
                width={76}
                height={76}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                onError={() => setQrError(true)}
                className="h-[76px] w-[76px] rounded-lg object-contain"
              />
            ) : (
              <div className="flex h-[76px] w-[76px] items-center justify-center rounded-lg bg-gray-50 text-gray-400">
                <QrCode className="h-8 w-8" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>

        {/* Identity Section */}
        <div className="px-6 pt-3.5 pb-6">
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#111827]">
            Hamza Murtaza
          </h1>
          <p className="mt-1 text-sm font-medium text-gray-600">
            AI &amp; 3D Web App Developer <span aria-hidden="true">•</span> Islamabad, Pakistan
          </p>

          {/* 2. Interactive Direct Contact Rows */}
          <div className="mt-5 divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200/90 bg-gray-50/50">
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                openExternalSecurely(WHATSAPP_DIRECT_URL);
              }}
              className="flex min-h-[54px] items-center justify-between gap-3 px-3.5 py-2.5 transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#16A34A]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-gray-500">WhatsApp</p>
                  <p className="truncate font-mono text-sm font-semibold text-[#111827]">
                    +92 348 6417933
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            </a>

            <a
              href={INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                openExternalSecurely(INSTAGRAM_DM_URL);
              }}
              className="flex min-h-[54px] items-center justify-between gap-3 px-3.5 py-2.5 transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#111827]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-[#111827]">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-gray-500">Instagram</p>
                  <p className="truncate text-sm font-semibold text-[#111827]">
                    @hamzamurtaza.aiapps
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyLocation}
              className="flex min-h-[54px] w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#111827] cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-gray-500">Location</p>
                  <p className="truncate text-sm font-semibold text-[#111827]">
                    {LOCATION_TEXT}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-medium text-gray-400">Copy</span>
            </button>
          </div>

          {/* Three Action Buttons (Ignored in PNG Export for Clean Card Image) */}
          <div data-html2canvas-ignore="true" className="mt-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleSaveVCard}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#111827] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Save Contact (.vcf)</span>
              </button>

              <button
                type="button"
                onClick={handleShareLink}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#111827] transition-colors duration-150 hover:border-gray-300 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <Share2 className="h-4 w-4 shrink-0 text-gray-600" aria-hidden="true" />
                <span>Share Link</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadCardPng}
              disabled={isExporting}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#15803D] transition-colors duration-150 hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-60 whitespace-nowrap cursor-pointer"
            >
              {isExporting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
                  <span>Exporting Card PNG...</span>
                </>
              ) : (
                <>
                  <ImageDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download Card (PNG)</span>
                </>
              )}
            </button>
          </div>

          {/* 3. Compact Integrated Packages & Currency Toggle (USD / PKR) */}
          <section
            aria-labelledby="compact-packages-heading"
            className="mt-6 border-t border-gray-200 pt-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h2
                id="compact-packages-heading"
                className="font-display text-sm font-bold tracking-tight text-[#111827]"
              >
                Web App Packages
              </h2>

              <div
                role="group"
                aria-label="Currency toggle"
                className="inline-flex items-center rounded-full border border-gray-200 bg-gray-100 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  aria-pressed={currency === 'USD'}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    currency === 'USD'
                      ? 'bg-white text-[#111827] shadow-2xs'
                      : 'text-gray-600 hover:text-[#111827]'
                  }`}
                >
                  USD
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('PKR')}
                  aria-pressed={currency === 'PKR'}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    currency === 'PKR'
                      ? 'bg-white text-[#111827] shadow-2xs'
                      : 'text-gray-600 hover:text-[#111827]'
                  }`}
                >
                  PKR
                </button>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5">
              {PACKAGES.map((pkg) => {
                const activePrice = pkg.prices[currency];
                const whatsappPkgUrl = buildWhatsAppPackageUrl(pkg.name, activePrice);

                return (
                  <div
                    key={pkg.id}
                    className={`rounded-2xl border p-3.5 transition-colors ${
                      pkg.highlighted
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-bold text-[#111827] leading-snug">
                          {pkg.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {pkg.delivery}
                        </p>
                      </div>

                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={`${pkg.id}-${currency}`}
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -3 }}
                          transition={{ duration: 0.14 }}
                          className="shrink-0 font-mono tabular-nums text-base font-bold text-[#111827]"
                        >
                          {activePrice}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    <a
                      href={whatsappPkgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.preventDefault();
                        openWhatsAppPackage(pkg.name, activePrice);
                      }}
                      data-html2canvas-ignore="true"
                      className={`mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 active:scale-[0.98] whitespace-nowrap ${
                        pkg.highlighted
                          ? 'bg-[#16A34A] hover:bg-[#15803D]'
                          : 'bg-[#111827] hover:bg-gray-800'
                      }`}
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Book on WhatsApp</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bottom Footer Note */}
          <footer className="mt-5 border-t border-gray-100 pt-3.5 text-center">
            <p className="text-xs font-medium text-gray-500">
              50% Advance <span aria-hidden="true">•</span> 50% Upon Delivery
            </p>
          </footer>
        </div>
      </main>

      {/* Floating Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.16 }}
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-xs font-semibold text-white shadow-lg"
          >
            <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <OfflineIndicator />
    </div>
  );
}
