import React, { useEffect, useRef, useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showGuide) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowGuide(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide((prev) => !prev);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-[#111827] shadow-xs transition-colors duration-150 hover:border-gray-400 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
        aria-expanded={showGuide}
        aria-label="Install App"
      >
        <Download className="h-3.5 w-3.5 text-gray-600 shrink-0" aria-hidden="true" />
        <span>Install App</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-label="Install instructions"
          className="absolute right-0 top-full z-50 mt-2 w-72 sm:w-80 rounded-xl border border-gray-200 bg-white p-4 shadow-lg"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
              {isIOS ? <Share className="h-4 w-4 text-gray-700 shrink-0" /> : <Smartphone className="h-4 w-4 text-gray-700 shrink-0" />}
              <span>{isIOS ? 'Install on iPhone / iPad' : 'Install Rate Card App'}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] cursor-pointer"
              aria-label="Close install instructions"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {isIOS ? (
            <p className="mt-2 text-xs leading-relaxed text-gray-600">
              Tap <strong className="text-[#111827]">Share</strong> in Safari, then choose{' '}
              <strong className="text-[#111827]">Add to Home Screen</strong>.
            </p>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-gray-600">
              Open in Chrome/Edge and click <strong className="text-[#111827]">Install</strong> in the address bar, or scan the QR code below on mobile.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
