import { ArrowDown } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CountdownTime, padTwoDigits } from '../utils/invitationHelpers';

interface HeroSectionProps {
  countdown: CountdownTime;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: LUXURY_EASE,
    },
  },
};

const coupleLockupVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const coupleNameVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: LUXURY_EASE,
    },
  },
};

export function HeroSection({ countdown }: HeroSectionProps) {
  const { couple, wedding } = weddingConfig;

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-88px)] flex-col items-center justify-center px-6 py-16 text-center sm:px-10"
    >
      {/* Subtle radial warmth centered behind the couple names — pure CSS gradient, no photos or glassmorphism */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(217, 189, 145, 0.08) 0%, rgba(118, 31, 61, 0.16) 38%, transparent 72%)',
        }}
      />

      <motion.div
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        {/* Typographic Ornament */}
        <motion.div
          variants={heroItemVariants}
          className="mb-8 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-[var(--wedding-gold)]/55 sm:w-14" />
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rotate-45 border border-[var(--wedding-gold)]"
          />
          <span className="h-px w-10 bg-[var(--wedding-gold)]/55 sm:w-14" />
        </motion.div>

        <motion.p
          variants={heroItemVariants}
          className="mb-8 text-xs font-medium uppercase tracking-[0.34em] text-[var(--wedding-gold)] sm:text-sm"
        >
          {couple.heroKicker}
        </motion.p>

        {/* Grand Couple Names with staggered cascade */}
        <motion.h1
          variants={coupleLockupVariants}
          className="font-serif font-normal uppercase tracking-[0.12em] text-[var(--wedding-cream)]"
        >
          <motion.span
            variants={coupleNameVariants}
            className="block text-[clamp(3.25rem,9vw,6.75rem)] leading-[0.95]"
          >
            {couple.groomName}
          </motion.span>
          <motion.span
            variants={coupleNameVariants}
            className="my-2 block font-serif text-[clamp(2rem,4.5vw,3.25rem)] italic font-normal text-[var(--wedding-gold)] sm:my-3"
          >
            &amp;
          </motion.span>
          <motion.span
            variants={coupleNameVariants}
            className="block text-[clamp(3.25rem,9vw,6.75rem)] leading-[0.95]"
          >
            {couple.brideName}
          </motion.span>
        </motion.h1>

        {/* Invitation Line */}
        <motion.p
          variants={heroItemVariants}
          className="mt-8 max-w-md whitespace-pre-line font-serif text-lg leading-relaxed tracking-wide text-[var(--wedding-cream)]/90 sm:mt-10 sm:text-xl"
        >
          {couple.invitationMessage}
        </motion.p>

        {/* Date Line */}
        <motion.div
          variants={heroItemVariants}
          className="mt-8 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.32em] text-[var(--wedding-gold)] sm:text-sm"
        >
          <span className="h-px w-6 bg-[var(--wedding-gold)]/45" />
          <span className="tabular-nums">{wedding.heroDate}</span>
          <span className="h-px w-6 bg-[var(--wedding-gold)]/45" />
        </motion.div>

        {/* Subtle Hero Countdown */}
        <motion.div variants={heroItemVariants} className="mt-9">
          {countdown.isPast ? (
            <p className="text-xs uppercase tracking-[0.26em] text-[var(--wedding-muted)]">
              Celebration Day Has Arrived
            </p>
          ) : (
            <div
              aria-label="Countdown to wedding"
              className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.2em] text-[var(--wedding-muted)] tabular-nums sm:gap-6"
            >
              <span>
                <strong className="font-serif text-xl font-normal text-[var(--wedding-cream)] sm:text-2xl">
                  {padTwoDigits(countdown.days)}
                </strong>{' '}
                Days
              </span>
              <span aria-hidden="true" className="text-[var(--wedding-gold)]/50">
                /
              </span>
              <span>
                <strong className="font-serif text-xl font-normal text-[var(--wedding-cream)] sm:text-2xl">
                  {padTwoDigits(countdown.hours)}
                </strong>{' '}
                Hrs
              </span>
              <span aria-hidden="true" className="text-[var(--wedding-gold)]/50">
                /
              </span>
              <span>
                <strong className="font-serif text-xl font-normal text-[var(--wedding-cream)] sm:text-2xl">
                  {padTwoDigits(countdown.minutes)}
                </strong>{' '}
                Min
              </span>
              <span aria-hidden="true" className="text-[var(--wedding-gold)]/50">
                /
              </span>
              <span>
                <strong className="font-serif text-xl font-normal text-[var(--wedding-cream)] sm:text-2xl">
                  {padTwoDigits(countdown.seconds)}
                </strong>{' '}
                Sec
              </span>
            </div>
          )}
        </motion.div>

        {/* Primary CTA */}
        <motion.div variants={heroItemVariants} className="mt-11">
          <a
            href="#wedding-details"
            className="group inline-flex min-h-[44px] items-center gap-3 border border-[var(--wedding-gold)] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[var(--wedding-cream)] transition-colors duration-200 hover:bg-[var(--wedding-gold)] hover:text-[#380D20] whitespace-nowrap shrink-0"
          >
            <span>Explore Invitation</span>
            <ArrowDown
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
