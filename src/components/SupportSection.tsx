import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Copy,
  Check,
  Coffee,
  X,
  HeartHandshake,
  ExternalLink,
  ShieldAlert,
  CreditCard
} from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { ExpressiveCookie, WavyCardRibbon } from './ExpressiveShapes';

export const SupportSection: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const [showThankYouModal, setShowThankYouModal] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleCopyUpi = async () => {
    const upi = OFFICIAL_LINKS.upiId;
    setCopyError(null);

    let success = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(upi);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = upi;
        textarea.style.position = 'fixed';
        textarea.style.left = '-999999px';
        textarea.style.top = '-999999px';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      setShowThankYouModal(true);
      setTimeout(() => setCopied(false), 3500);
    } else {
      setCopyError('Unable to copy automatically. Please copy the UPI ID manually.');
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (showThankYouModal && !dialog.open) {
      dialog.showModal();
    } else if (!showThankYouModal && dialog.open) {
      dialog.close();
    }
  }, [showThankYouModal]);

  return (
    <section id="support" className="py-24 md:py-32 relative overflow-hidden" aria-label="Support & Voluntary Contributions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-anime-cream tracking-tight mb-5">
            Keep MKR Music{' '}
            <span className="text-anime-green">100% Free &amp; Ad-Free.</span>
          </h2>
          <p className="text-base sm:text-lg text-anime-cream/75 leading-relaxed">
            MKR Music is an independent open-source project. Voluntary support is completely optional and helps fund builds and release testing.
          </p>
        </div>

        {/* Support Cards Grid (container-aware) */}
        <div className="fluid-container max-w-4xl mx-auto">
          <div className="fluid-two-col">
            {/* Card 1: Direct UPI (India) */}
            <div className="clay-emerald p-7 sm:p-9 flex flex-col justify-between">
              <div className="mb-4">
                <WavyCardRibbon tone="emerald" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-anime-green/15 text-anime-green flex items-center justify-center border border-anime-green/30">
                    <CreditCard size={22} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-anime-green">
                    Direct UPI (India)
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-anime-cream mb-2">
                  Instant UPI Contribution
                </h3>
                <p className="text-sm text-anime-cream/75 leading-relaxed mb-5">
                  Send voluntary contributions directly through Google Pay, PhonePe, Paytm, BHIM, or any UPI app.
                </p>

                {/* Static UPI ID Display Field */}
                <div className="p-4 rounded-2xl bg-graphite-950/90 border border-white/10 mb-5 select-all flex items-center justify-between text-sm">
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] font-semibold text-anime-cream/70 uppercase tracking-wider">Official UPI ID</span>
                    <span className="font-mono text-anime-green font-bold text-base sm:text-lg break-all">{OFFICIAL_LINKS.upiId}</span>
                  </div>
                </div>

                {copyError && (
                  <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-300 flex items-center gap-2 mb-4">
                    <ShieldAlert size={14} aria-hidden="true" />
                    <span>{copyError}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleCopyUpi}
                className={`${copied ? 'clay-cookie-btn' : 'clay-cookie-secondary'} w-full text-sm`}
                aria-label="Copy UPI ID to clipboard"
              >
                {copied ? (
                  <>
                    <Check size={18} className="stroke-[3]" aria-hidden="true" />
                    <span>UPI ID Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} className="text-anime-green" aria-hidden="true" />
                    <span>Copy UPI ID ({OFFICIAL_LINKS.upiId})</span>
                  </>
                )}
              </button>
            </div>

            {/* Card 2: Buy Me a Coffee (International) */}
            <div className="clay-amber p-7 sm:p-9 flex flex-col justify-between">
              <div className="mb-4">
                <WavyCardRibbon tone="amber" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-anime-yellow/15 text-anime-yellow flex items-center justify-center border border-anime-yellow/30">
                    <Coffee size={22} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-anime-yellow">
                    Cards &amp; PayPal
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-anime-cream mb-2">
                  Buy Me a Coffee
                </h3>
                <p className="text-sm text-anime-cream/75 leading-relaxed mb-5">
                  Back development using international debit/credit cards, Apple Pay, Google Pay, or PayPal via the official Buy Me a Coffee page.
                </p>

                <div className="p-4 rounded-2xl bg-graphite-950/90 border border-white/10 mb-5 flex items-center justify-between text-sm">
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] font-semibold text-anime-cream/70 uppercase tracking-wider">Creator Page</span>
                    <span className="font-mono text-anime-yellow font-bold break-all">buymeacoffee.com/mkr_infinity</span>
                  </div>
                </div>
              </div>

              <a
                href={OFFICIAL_LINKS.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-cookie-btn w-full text-sm"
                aria-label="Support via Buy Me a Coffee"
              >
                <Heart size={16} aria-hidden="true" />
                <span>Support on Buy Me a Coffee</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Voluntary Disclaimer */}
        <p className="text-center mt-10 text-xs text-anime-cream/70 max-w-lg mx-auto">
          Contributions are entirely voluntary. Copying the UPI ID does not make a payment until you paste it into your preferred UPI app.
        </p>
      </div>

      {/* Native Dialog Thank-You Popup (focus-trapped + Escape-handled by browser) */}
      <dialog
        ref={dialogRef}
        onClose={() => setShowThankYouModal(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setShowThankYouModal(false);
        }}
        aria-labelledby="thank-you-heading"
        className="clay-dialog clay-popup m-auto max-h-[92dvh] overflow-y-auto overscroll-contain w-[min(92dvw,28rem)] p-5 sm:p-8 text-center text-anime-cream"
      >
        <div className="flex justify-end mb-1">
          <button
            type="button"
            onClick={() => setShowThankYouModal(false)}
            className="clay-cookie-secondary shrink-0"
            style={{ padding: '0.5rem' }}
            aria-label="Close thank-you message"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="relative mx-auto w-16 h-16 mb-5 flex items-center justify-center">
          <ExpressiveCookie className="h-14 w-14">
            <HeartHandshake size={24} className="text-graphite-950" aria-hidden="true" />
          </ExpressiveCookie>
        </div>

        <h3 id="thank-you-heading" className="text-2xl font-bold text-anime-cream mb-2">
          Thank You So Much
        </h3>
        <p className="text-sm text-anime-cream/80 leading-relaxed mb-6">
          Your voluntary backing powers MKR Music’s independent development, keeping it <strong className="text-anime-green">100% free, private, and ad-free</strong> for listeners worldwide.
        </p>

        <div className="p-3.5 rounded-2xl bg-graphite-950 border border-anime-green/30 flex items-center justify-between mb-6 font-mono text-xs">
          <div className="flex items-center gap-2">
            <Check size={16} className="text-anime-green stroke-[3]" aria-hidden="true" />
            <span className="text-anime-cream font-bold">{OFFICIAL_LINKS.upiId}</span>
          </div>
          <span className="text-[11px] font-bold text-anime-green px-2 py-0.5 rounded-full bg-anime-green/15">
            Copied
          </span>
        </div>

        <p className="text-xs text-anime-cream/70 mb-6">
          Open your preferred UPI app (Google Pay, PhonePe, Paytm, or BHIM) and paste to complete your contribution.
        </p>

        <button
          type="button"
          onClick={() => setShowThankYouModal(false)}
          className="clay-cookie-btn w-full text-sm"
        >
          Close
        </button>
      </dialog>
    </section>
  );
};
