/**
 * EDITABLE INVITATION DATA
 * ------------------------
 * Replace every placeholder below with the couple's real details.
 * Keep images inside `src/assets/images/` and import them statically
 * (or supply a public URL) so Vite bundles and optimizes them cleanly.
 */

export const invitationData = {
  theme: 'FOREVER BEGINS',

  couple: {
    brideName: '[BRIDE NAME]',
    groomName: '[GROOM NAME]',
    monogram: 'B & G',
    brideInitial: 'B',
    groomInitial: 'G',
  },

  opening: {
    eyebrow: 'A BEAUTIFUL JOURNEY BEGINS',
    subtitle: 'Two Hearts. One Forever.',
    ctaLabel: 'OPEN YOUR INVITATION ♡',
  },

  invitation: {
    topBlessing: 'WITH THE BLESSINGS OF OUR FAMILIES',
    familyLine: 'Together with our families',
    headline: 'WE ARE GETTING ENGAGED!',
    quote: 'Two souls, one heart, one beautiful journey.',
    body: 'We cordially invite you to celebrate the beginning of our forever journey as we exchange our rings and promise a lifetime of love.',
    closingNote: 'Your presence will make our celebration even more special.',
  },

  event: {
    date: '[ENGAGEMENT DATE]',
    day: '[DAY]',
    time: '[EVENT TIME]',
    reportingTime: '[REPORTING TIME]',
    venueName: '[VENUE NAME]',
    address: '[VENUE ADDRESS]',
    dressCode: '[DRESS CODE]',
    specialInstructions:
      '[SPECIAL INSTRUCTIONS — e.g., Complimentary valet parking is available at the main pavilion entrance.]',
    // Replace with the exact Google Maps share URL for the venue
    googleMapsUrl: 'https://maps.google.com/?q=[VENUE+NAME+VENUE+ADDRESS]',
    // ISO-8601 date & time used by the live countdown (edit to your real event date)
    targetDateISO: '2027-06-12T17:00:00+05:30',
    targetDateLabel: '[ENGAGEMENT DATE AND TIME]',
  },

  gallery: {
    heading: 'OUR BEAUTIFUL JOURNEY',
    subtitle: 'Every love story is beautiful, but ours is our favourite.',
    items: [
      {
        id: 'featured',
        layout: 'featured',
        imageUrl: null, // Replace with imported image, e.g. coupleFeatured
        placeholderLabel: '[FEATURED COUPLE PHOTO]',
        placeholderHint: 'Recommended: Portrait or 4:5 editorial photograph',
        caption: 'Where Our Forever Began',
        dateLabel: '[MOMENT DATE]',
      },
      {
        id: 'moment-1',
        layout: 'support',
        imageUrl: null, // Replace with imported image
        placeholderLabel: '[COUPLE PHOTO 02]',
        placeholderHint: 'Recommended: 3:4 portrait photograph',
        caption: 'Quiet Laughter & Warm Light',
        dateLabel: '[MOMENT DATE]',
      },
      {
        id: 'moment-2',
        layout: 'support',
        imageUrl: null, // Replace with imported image
        placeholderLabel: '[COUPLE PHOTO 03]',
        placeholderHint: 'Recommended: 3:4 portrait photograph',
        caption: 'Hand in Hand, Always',
        dateLabel: '[MOMENT DATE]',
      },
      {
        id: 'moment-3',
        layout: 'support',
        imageUrl: null, // Replace with imported image
        placeholderLabel: '[COUPLE PHOTO 04]',
        placeholderHint: 'Recommended: 4:3 landscape photograph',
        caption: 'The Promise of Tomorrow',
        dateLabel: '[MOMENT DATE]',
      },
    ],
  },

  rsvp: {
    heading: 'KINDLY RESPOND',
    subtitle: 'Please confirm your presence before [RSVP DEADLINE DATE]',
    maxGuests: 6,
    /**
     * Future backend configuration:
     * Set `provider` to 'firebase' or 'supabase' and wire up `submitRSVP`
     * inside `src/components/RSVPForm.jsx`.
     */
    provider: 'none',
  },

  final: {
    heading: "WE CAN'T WAIT TO CELEBRATE WITH YOU!",
    message: 'Thank you for being part of our special journey.',
  },

  audio: {
    // Optional: place a licensed MP3 at `public/audio/romantic-piano.mp3`.
    // When missing or unavailable, the app gracefully plays a soft
    // synthesized ambient piano progression via the Web Audio API.
    backgroundMusicUrl: '/audio/romantic-piano.mp3',
    trackTitle: 'Ambient Romantic Piano',
  },
}
