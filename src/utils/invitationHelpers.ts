export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export function calculateCountdown(targetDateISO: string): CountdownTime {
  const target = new Date(targetDateISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

export function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

function toGoogleCalendarUTC(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  startISO: string;
  endISO: string;
  location: string;
  details: string;
}): string {
  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    dates: `${toGoogleCalendarUTC(params.startISO)}/${toGoogleCalendarUTC(params.endISO)}`,
    location: params.location,
    details: params.details,
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

export function buildGoogleMapsDirectionsUrl(destinationQuery: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    destinationQuery,
  )}`;
}

export function buildGoogleMapsSearchUrl(locationQuery: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    locationQuery,
  )}`;
}

export function buildGoogleMapsEmbedUrl(locationQuery: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    locationQuery,
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

export function buildWhatsAppRsvpUrl(params: {
  phoneNumber: string;
  guestName: string;
  attending: 'attending' | 'not_attending';
  guestCount: number;
  coupleLabel: string;
  weddingDate: string;
}): string {
  const sanitizedPhone = params.phoneNumber.replace(/\D/g, '');
  const statusLine =
    params.attending === 'attending'
      ? `Yes, I will be delighted to attend (${params.guestCount} ${
          params.guestCount === 1 ? 'guest' : 'guests'
        }).`
      : 'Regretfully, I will not be able to attend.';

  const message = [
    `Assalamu Alaikum / Hello!`,
    `RSVP for ${params.coupleLabel} (${params.weddingDate})`,
    `Name: ${params.guestName.trim()}`,
    `Response: ${statusLine}`,
  ].join('\n');

  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppShareUrl(params: {
  introText: string;
  pageUrl: string;
}): string {
  const message = `${params.introText}\n\nView Invitation: ${params.pageUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
