import { Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CountdownTime, padTwoDigits } from '../utils/invitationHelpers';

interface WeddingDetailsSectionProps {
  countdown: CountdownTime;
  savedReminderLabel: string | null;
  onOpenReminder: () => void;
}

export function WeddingDetailsSection({
  countdown,
  savedReminderLabel,
  onOpenReminder,
}: WeddingDetailsSectionProps) {
  const { wedding } = weddingConfig;

  const units = [
    { label: 'DAYS', value: padTwoDigits(countdown.days) },
    { label: 'HOURS', value: padTwoDigits(countdown.hours) },
    { label: 'MINUTES', value: padTwoDigits(countdown.minutes) },
    { label: 'SECONDS', value: padTwoDigits(countdown.seconds) },
  ];

  return (
    <section
      id="wedding-details"
      className="relative px-6 py-24 text-center sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[var(--wedding-gold)]">
            {wedding.sectionTitle}
          </p>

          <h2 className="mt-5 font-serif text-4xl font-normal tracking-wide text-[var(--wedding-cream)] sm:text-6xl">
            {wedding.displayDate}
          </h2>

          <p className="mt-4 text-sm uppercase tracking-[0.24em] text-[var(--wedding-muted)] tabular-nums sm:text-base">
            {wedding.dayAndTime}
          </p>
        </motion.div>

        {/* Minimal Architectural Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 border-y border-[var(--wedding-gold)]/25 py-10 sm:py-12"
        >
          {countdown.isPast ? (
            <p className="font-serif text-2xl italic text-[var(--wedding-gold)] sm:text-3xl">
              The wedding celebration is underway.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-[var(--wedding-gold)]/20">
              {units.map((unit) => (
                <div key={unit.label} className="px-4">
                  <div className="font-serif text-5xl font-normal leading-none text-[var(--wedding-cream)] tabular-nums sm:text-6xl">
                    {unit.value}
                  </div>
                  <div className="mt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--wedding-gold)]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Reminder Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={onOpenReminder}
            className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--wedding-gold)]/60 px-7 py-3 text-xs font-medium uppercase tracking-[0.24em] text-[var(--wedding-gold)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:bg-[var(--wedding-gold)] hover:text-[#380D20] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Bell size={14} aria-hidden="true" />
            <span>Remind Me</span>
          </button>

          {savedReminderLabel && (
            <p className="text-xs tracking-wide text-[var(--wedding-muted)]">
              Saved preference: {savedReminderLabel}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
