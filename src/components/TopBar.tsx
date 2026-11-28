import { Pause, Play } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface TopBarProps {
  onOpenReminder: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

const navLinks = [
  { label: 'Gallery', href: '#gallery' },
  { label: 'Details', href: '#wedding-details' },
  { label: 'Events', href: '#events' },
  { label: 'Venue', href: '#venue' },
  { label: 'RSVP', href: '#rsvp' },
];

export function TopBar({
  onOpenReminder,
  isMusicPlaying,
  onToggleMusic,
}: TopBarProps) {
  return (
    <header className="relative z-20 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6 sm:gap-8 sm:px-10">
        <a
          href="#top"
          className="font-serif text-xl tracking-[0.18em] text-[var(--wedding-cream)] transition-colors duration-200 hover:text-[var(--wedding-gold)] whitespace-nowrap shrink-0"
        >
          {weddingConfig.couple.monogram}
        </a>

        <nav
          aria-label="Invitation sections"
          className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.22em] text-[var(--wedding-muted)]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="border-b border-transparent pb-0.5 transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:text-[var(--wedding-cream)] whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {weddingConfig.music.enabled && (
            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={isMusicPlaying}
              aria-label={
                isMusicPlaying
                  ? `Pause ${weddingConfig.music.trackLabel}`
                  : `Play ${weddingConfig.music.trackLabel}`
              }
              title={weddingConfig.music.trackLabel}
              className={`inline-flex min-h-[40px] items-center gap-2 border px-3.5 py-2 text-xs uppercase tracking-[0.18em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                isMusicPlaying
                  ? 'border-[var(--wedding-gold)]/75 text-[var(--wedding-cream)]'
                  : 'border-[var(--wedding-gold)]/25 text-[var(--wedding-muted)] hover:border-[var(--wedding-gold)]/60 hover:text-[var(--wedding-cream)]'
              }`}
            >
              {isMusicPlaying ? (
                <Pause size={12} aria-hidden="true" className="text-[var(--wedding-gold)]" />
              ) : (
                <Play size={12} aria-hidden="true" className="text-[var(--wedding-gold)]" />
              )}
              <span>{isMusicPlaying ? 'Pause' : 'Play'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenReminder}
            className="border border-[var(--wedding-gold)]/55 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--wedding-gold)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:bg-[var(--wedding-gold)] hover:text-[#380D20] cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Remind Me
          </button>
        </div>
      </div>
    </header>
  );
}
