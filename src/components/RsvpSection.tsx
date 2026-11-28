import { Check, Minus, Plus, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { MouseEvent, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { buildWhatsAppRsvpUrl } from '../utils/invitationHelpers';

export function RsvpSection() {
  const { couple, rsvp, wedding } = weddingConfig;

  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'attending' | 'not_attending'>('attending');
  const [guestCount, setGuestCount] = useState(1);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const coupleLabel = `${couple.groomName} & ${couple.brideName}`;
  const whatsappUrl = buildWhatsAppRsvpUrl({
    phoneNumber: rsvp.whatsappNumber,
    guestName: guestName || 'Guest',
    attending,
    guestCount: attending === 'attending' ? guestCount : 0,
    coupleLabel,
    weddingDate: wedding.displayDate,
  });

  const handleDecrementGuests = () => {
    setGuestCount((prev) => Math.max(1, prev - 1));
  };

  const handleIncrementGuests = () => {
    setGuestCount((prev) => Math.min(rsvp.maxGuests, prev + 1));
  };

  const handleWhatsAppClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!guestName.trim()) {
      event.preventDefault();
      setErrorMessage('Please enter your name before sending your RSVP.');
      setSubmitted(false);
      return;
    }

    setErrorMessage(null);
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="relative px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[var(--wedding-gold)]">
            RSVP
          </p>
          <h2 className="mt-5 font-serif text-3xl font-normal uppercase tracking-[0.08em] text-[var(--wedding-cream)] sm:text-5xl text-balance">
            {rsvp.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--wedding-muted)]">
            {rsvp.subheading}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-8 text-left"
        >
          {/* Guest Name Field */}
          <div>
            <label
              htmlFor="rsvp-guest-name"
              className="block text-xs font-medium uppercase tracking-[0.24em] text-[var(--wedding-gold)]"
            >
              Your Name
            </label>
            <input
              id="rsvp-guest-name"
              type="text"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                if (errorMessage) setErrorMessage(null);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Enter your full name"
              autoComplete="name"
              className="mt-3 w-full border-b border-[var(--wedding-gold)]/45 bg-transparent pb-3 font-serif text-xl text-[var(--wedding-cream)] placeholder:text-[var(--wedding-muted)]/55 transition-colors duration-200 focus:border-[var(--wedding-gold)] focus:outline-none"
            />
            {errorMessage && (
              <p role="alert" className="mt-2 text-xs text-[#F5C2C7]">
                {errorMessage}
              </p>
            )}
          </div>

          {/* Attendance Toggle */}
          <div>
            <span className="block text-xs font-medium uppercase tracking-[0.24em] text-[var(--wedding-gold)]">
              Attendance
            </span>
            <div
              role="group"
              aria-label="Attendance status"
              className="mt-3 grid grid-cols-2 gap-3"
            >
              <button
                type="button"
                onClick={() => {
                  setAttending('attending');
                  setSubmitted(false);
                }}
                aria-pressed={attending === 'attending'}
                className={`min-h-[44px] border px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  attending === 'attending'
                    ? 'border-[var(--wedding-gold)] bg-[var(--wedding-gold)] text-[#380D20]'
                    : 'border-[var(--wedding-gold)]/35 text-[var(--wedding-cream)] hover:border-[var(--wedding-gold)]'
                }`}
              >
                Attending
              </button>

              <button
                type="button"
                onClick={() => {
                  setAttending('not_attending');
                  setSubmitted(false);
                }}
                aria-pressed={attending === 'not_attending'}
                className={`min-h-[44px] border px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  attending === 'not_attending'
                    ? 'border-[var(--wedding-gold)] bg-[var(--wedding-gold)] text-[#380D20]'
                    : 'border-[var(--wedding-gold)]/35 text-[var(--wedding-cream)] hover:border-[var(--wedding-gold)]'
                }`}
              >
                Not Attending
              </button>
            </div>
          </div>

          {/* Number of Guests */}
          <div
            className={`transition-opacity duration-200 ${
              attending === 'not_attending' ? 'opacity-45' : 'opacity-100'
            }`}
          >
            <span className="block text-xs font-medium uppercase tracking-[0.24em] text-[var(--wedding-gold)]">
              Number of Guests
            </span>
            <div className="mt-3 flex items-center justify-between border-b border-[var(--wedding-gold)]/35 pb-3">
              <span className="font-serif text-xl text-[var(--wedding-cream)] tabular-nums">
                {attending === 'attending'
                  ? `${guestCount} ${guestCount === 1 ? 'Guest' : 'Guests'}`
                  : '0 Guests'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDecrementGuests}
                  disabled={attending === 'not_attending' || guestCount <= 1}
                  aria-label="Decrease number of guests"
                  className="flex h-10 w-10 items-center justify-center border border-[var(--wedding-gold)]/40 text-[var(--wedding-cream)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:text-[var(--wedding-gold)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Minus size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleIncrementGuests}
                  disabled={
                    attending === 'not_attending' || guestCount >= rsvp.maxGuests
                  }
                  aria-label="Increase number of guests"
                  className="flex h-10 w-10 items-center justify-center border border-[var(--wedding-gold)]/40 text-[var(--wedding-cream)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:text-[var(--wedding-gold)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* WhatsApp Submit Link */}
          <div className="pt-2 text-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[var(--wedding-gold)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#380D20] transition-opacity duration-200 hover:opacity-90 whitespace-nowrap"
            >
              <Send size={14} aria-hidden="true" />
              <span>Send RSVP via WhatsApp</span>
            </a>

            {submitted && (
              <p
                role="status"
                className="mt-4 inline-flex items-center gap-2 text-xs tracking-wide text-[var(--wedding-gold)]"
              >
                <Check size={14} aria-hidden="true" />
                <span>
                  WhatsApp RSVP prepared for {guestName.trim()}. Thank you for responding.
                </span>
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
