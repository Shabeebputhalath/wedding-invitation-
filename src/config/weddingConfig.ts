export interface WeddingEventConfig {
  id: string;
  name: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueAddress: string;
  /** ISO 8601 datetime with timezone offset, used for Google Calendar links */
  startISO: string;
  endISO: string;
  description: string;
  mapsQuery: string;
}

export interface GalleryPhotoConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface WeddingThemeConfig {
  gradientStart: string;
  gradientMid: string;
  gradientEnd: string;
  accentGold: string;
  textPrimary: string;
  textMuted: string;
}

export interface WeddingConfig {
  couple: {
    groomName: string;
    brideName: string;
    monogram: string;
    heroKicker: string;
    invitationMessage: string;
    footerQuote: string;
  };
  gallery: {
    sectionTitle: string;
    heading: string;
    photos: GalleryPhotoConfig[];
  };
  wedding: {
    sectionTitle: string;
    displayDate: string;
    heroDate: string;
    shortDate: string;
    dayAndTime: string;
    /** Target ISO timestamp for the live countdown timer */
    targetDateISO: string;
  };
  events: WeddingEventConfig[];
  venue: {
    sectionTitle: string;
    name: string;
    addressLine: string;
    fullAddress: string;
    mapsQuery: string;
  };
  rsvp: {
    heading: string;
    subheading: string;
    /** Digits only in international format without '+', e.g. '919876543210' */
    whatsappNumber: string;
    maxGuests: number;
  };
  sharing: {
    whatsappShareIntro: string;
  };
  seo: {
    title: string;
    description: string;
  };
  music: {
    enabled: boolean;
    trackLabel: string;
    /** Optional path to a custom MP3/WAV file (e.g. '/audio/wedding-theme.mp3'). Leave empty to use built-in ambient piano. */
    customAudioUrl?: string;
  };
  theme: WeddingThemeConfig;
}

/**
 * Centralized Commercial Wedding Configuration
 * Edit this single file to customize names, dates, events, venue, WhatsApp number, and colors.
 */
export const weddingConfig: WeddingConfig = {
  couple: {
    groomName: 'AMEEN',
    brideName: 'FATHIMA',
    monogram: 'A & F',
    heroKicker: 'A CELEBRATION OF LOVE',
    invitationMessage:
      'Together with our families,\nwe invite you to celebrate our special day.',
    footerQuote: 'Two hearts, one beautiful beginning.',
  },
  gallery: {
    sectionTitle: 'MOMENTS TOGETHER',
    heading: 'Our Story in Frames',
    photos: [
      {
        id: 'courtyard',
        src: '/src/assets/images/couple_golden_courtyard_1795878889410.jpg',
        alt: 'Ameen and Fathima smiling together in a sunlit heritage courtyard in Kerala',
        caption: 'Golden afternoon in the courtyard',
      },
      {
        id: 'archway',
        src: '/src/assets/images/couple_twilight_archway_1795878890532.jpg',
        alt: 'Ameen and Fathima walking hand in hand beneath warm lantern-lit stone archways at twilight',
        caption: 'Evening walk beneath the lanterns',
      },
      {
        id: 'mehndi',
        src: '/src/assets/images/couple_hands_mehndi_1795878891171.jpg',
        alt: 'Close-up of Ameen and Fathima holding hands with intricate mehndi henna and warm candlelight',
        caption: 'A quiet promise in candlelight',
      },
      {
        id: 'terrace',
        src: '/src/assets/images/couple_evening_terrace_1795878891316.jpg',
        alt: 'Ameen and Fathima standing together on a palatial stone terrace overlooking Kerala palms at sunset',
        caption: 'Dusk over the Malappuram hills',
      },
    ],
  },
  wedding: {
    sectionTitle: 'THE BIG DAY',
    displayDate: '20 December 2026',
    heroDate: '20 DECEMBER 2026',
    shortDate: '20.12.2026',
    dayAndTime: 'Sunday | 10:00 AM',
    targetDateISO: '2026-12-20T10:00:00+05:30',
  },
  events: [
    {
      id: 'mehndi',
      name: 'MEHNDI',
      dateLabel: '18 December 2026',
      timeLabel: '5:00 PM',
      venueName: 'Grand Palace Courtyard',
      venueAddress: 'Malappuram, Kerala, India',
      startISO: '2026-12-18T17:00:00+05:30',
      endISO: '2026-12-18T21:00:00+05:30',
      description: 'Mehndi celebration for Ameen & Fathima.',
      mapsQuery: 'Grand Palace Convention Centre, Malappuram, Kerala, India',
    },
    {
      id: 'nikah',
      name: 'NIKAH',
      dateLabel: '20 December 2026',
      timeLabel: '10:00 AM',
      venueName: 'Grand Palace Convention Centre',
      venueAddress: 'Malappuram, Kerala, India',
      startISO: '2026-12-20T10:00:00+05:30',
      endISO: '2026-12-20T13:00:00+05:30',
      description: 'Nikah ceremony of Ameen & Fathima.',
      mapsQuery: 'Grand Palace Convention Centre, Malappuram, Kerala, India',
    },
    {
      id: 'reception',
      name: 'RECEPTION',
      dateLabel: '20 December 2026',
      timeLabel: '6:30 PM',
      venueName: 'Grand Palace Convention Centre',
      venueAddress: 'Malappuram, Kerala, India',
      startISO: '2026-12-20T18:30:00+05:30',
      endISO: '2026-12-20T22:00:00+05:30',
      description: 'Evening wedding reception celebrating Ameen & Fathima.',
      mapsQuery: 'Grand Palace Convention Centre, Malappuram, Kerala, India',
    },
  ],
  venue: {
    sectionTitle: 'THE VENUE',
    name: 'Grand Palace Convention Centre',
    addressLine: 'Malappuram, Kerala, India',
    fullAddress: 'Grand Palace Convention Centre, Malappuram, Kerala, India',
    mapsQuery: 'Grand Palace Convention Centre, Malappuram, Kerala, India',
  },
  rsvp: {
    heading: 'WE WOULD LOVE TO SEE YOU THERE',
    subheading: 'Kindly confirm your presence via WhatsApp so we may welcome you warmly.',
    whatsappNumber: '919876543210',
    maxGuests: 10,
  },
  sharing: {
    whatsappShareIntro:
      'You are warmly invited to the wedding celebration of Ameen & Fathima on 20 December 2026 in Malappuram, Kerala.',
  },
  seo: {
    title: 'Ameen & Fathima — Wedding Invitation | 20 December 2026',
    description:
      'Together with our families, Ameen and Fathima invite you to celebrate our wedding on 20 December 2026 at Grand Palace Convention Centre, Malappuram.',
  },
  music: {
    enabled: true,
    trackLabel: 'Ambient Instrumental',
    customAudioUrl: '',
  },
  theme: {
    gradientStart: '#380D20',
    gradientMid: '#571630',
    gradientEnd: '#761F3D',
    accentGold: '#D9BD91',
    textPrimary: '#F5EBDD',
    textMuted: '#D4C1B6',
  },
};
