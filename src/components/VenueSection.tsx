import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
} from '../utils/invitationHelpers';

export function VenueSection() {
  const { venue } = weddingConfig;

  const embedUrl = buildGoogleMapsEmbedUrl(venue.mapsQuery);
  const directionsUrl = buildGoogleMapsDirectionsUrl(venue.mapsQuery);
  const openMapsUrl = buildGoogleMapsSearchUrl(venue.mapsQuery);

  return (
    <section
      id="venue"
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
            {venue.sectionTitle}
          </p>

          <h2 className="mt-5 font-serif text-3xl font-normal tracking-wide text-[var(--wedding-cream)] sm:text-5xl text-balance">
            {venue.name}
          </h2>

          <p className="mt-3 inline-flex items-center justify-center gap-2 text-sm tracking-[0.18em] uppercase text-[var(--wedding-muted)]">
            <MapPin size={14} aria-hidden="true" className="text-[var(--wedding-gold)]" />
            <span>{venue.addressLine}</span>
          </p>
        </motion.div>

        {/* Small Embedded Google Map */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-12 max-w-2xl border border-[var(--wedding-gold)]/30 bg-[#2E0A1A] p-2"
        >
          <div className="relative h-[260px] w-full overflow-hidden bg-[#2E0A1A] sm:h-[310px]">
            <iframe
              title={`Map showing ${venue.fullAddress}`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 opacity-90 contrast-105 saturate-75"
            />
          </div>
        </motion.div>

        {/* Venue Actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--wedding-gold)] px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[var(--wedding-cream)] transition-colors duration-200 hover:bg-[var(--wedding-gold)] hover:text-[#380D20] whitespace-nowrap shrink-0"
          >
            <Navigation size={14} aria-hidden="true" />
            <span>Get Directions</span>
          </a>

          <a
            href={openMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--wedding-gold)]/45 px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[var(--wedding-gold)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:text-[var(--wedding-cream)] whitespace-nowrap shrink-0"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>Open in Google Maps</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
