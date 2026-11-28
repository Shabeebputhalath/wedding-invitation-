import { CalendarPlus, Navigation } from 'lucide-react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import {
  buildGoogleCalendarUrl,
  buildGoogleMapsDirectionsUrl,
} from '../utils/invitationHelpers';

export function EventDetailsSection() {
  const { couple, events } = weddingConfig;

  return (
    <section id="events" className="relative px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 text-center sm:mb-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[var(--wedding-gold)]">
            WEDDING ITINERARY
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal tracking-wide text-[var(--wedding-cream)] sm:text-5xl">
            Celebration Events
          </h2>
        </motion.div>

        <div className="border-t border-[var(--wedding-gold)]/25">
          {events.map((event, index) => {
            const calendarUrl = buildGoogleCalendarUrl({
              title: `${couple.groomName} & ${couple.brideName} — ${event.name}`,
              startISO: event.startISO,
              endISO: event.endISO,
              location: `${event.venueName}, ${event.venueAddress}`,
              details: event.description,
            });
            const directionsUrl = buildGoogleMapsDirectionsUrl(event.mapsQuery);

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-b border-[var(--wedding-gold)]/25 py-10 sm:py-12"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  {/* Left: Event Name & Date/Time */}
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl font-normal uppercase tracking-[0.14em] text-[var(--wedding-cream)] sm:text-4xl">
                      {event.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm tracking-wide text-[var(--wedding-gold)] tabular-nums">
                      <span>{event.dateLabel}</span>
                      <span aria-hidden="true" className="text-[var(--wedding-gold)]/50">
                        ·
                      </span>
                      <span>{event.timeLabel}</span>
                    </div>
                  </div>

                  {/* Center/Right: Venue & Actions */}
                  <div className="flex flex-col items-start gap-5 md:items-end md:text-right">
                    <div className="space-y-0.5">
                      <p className="font-serif text-xl text-[var(--wedding-cream)]">
                        {event.venueName}
                      </p>
                      <p className="text-xs uppercase tracking-[0.2em] text-[var(--wedding-muted)]">
                        {event.venueAddress}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={calendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 border border-[var(--wedding-gold)]/45 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[var(--wedding-cream)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:bg-[var(--wedding-gold)] hover:text-[#380D20] whitespace-nowrap shrink-0"
                      >
                        <CalendarPlus size={14} aria-hidden="true" />
                        <span>Add to Calendar</span>
                      </a>

                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 border border-transparent px-3 py-2 text-xs uppercase tracking-[0.18em] text-[var(--wedding-gold)] transition-colors duration-200 hover:border-[var(--wedding-gold)]/45 hover:text-[var(--wedding-cream)] whitespace-nowrap shrink-0"
                      >
                        <Navigation size={14} aria-hidden="true" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
