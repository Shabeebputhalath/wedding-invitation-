import { Check, Copy, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { buildWhatsAppShareUrl } from '../utils/invitationHelpers';

export function Footer() {
  const { couple, wedding, sharing } = weddingConfig;
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const whatsappShareUrl = buildWhatsAppShareUrl({
    introText: sharing.whatsappShareIntro,
    pageUrl: currentUrl || 'https://example.com',
  });

  const handleCopyLink = async () => {
    const urlToCopy = window.location.href;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(urlToCopy);
      } else {
        const input = document.createElement('input');
        input.value = urlToCopy;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="border-t border-[var(--wedding-gold)]/20 px-6 py-20 text-center sm:px-10 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <p className="font-serif text-3xl font-normal uppercase tracking-[0.18em] text-[var(--wedding-cream)] sm:text-4xl">
          {couple.groomName} &amp; {couple.brideName}
        </p>

        <p className="mt-3 text-xs font-medium uppercase tracking-[0.34em] text-[var(--wedding-gold)] tabular-nums">
          {wedding.shortDate}
        </p>

        <p className="mt-7 font-serif text-xl italic text-[var(--wedding-cream)]/85 sm:text-2xl">
          &ldquo;{couple.footerQuote}&rdquo;
        </p>

        {/* Share & Copy Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--wedding-gold)]/55 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--wedding-cream)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:bg-[var(--wedding-gold)] hover:text-[#380D20] whitespace-nowrap shrink-0"
          >
            <Share2 size={14} aria-hidden="true" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--wedding-gold)]/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--wedding-gold)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:text-[var(--wedding-cream)] cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>Copy Invitation Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
