export const EVENT_CONFIG = {
  companyName: 'Thryvvo Pvt. Ltd.',
  eventName: 'Thryvvo Christmas Celebration 2026',
  eventDateDisplay: '24 December 2026 (Thursday)',
  eventTimeDisplay: '10:00 AM onwards',
  // ISO timestamp in IST (+05:30)
  eventTargetISO: '2026-12-24T10:00:00+05:30',
  venue: 'Thryvvo Pvt. Ltd., Bhubaneswar',
  dressCodeLabel: 'RED | WHITE | GREEN',
  dressCodeColors: [
    {
      id: 'red',
      name: 'RED',
      emoji: '❤️',
      hex: '#B22222',
      accent: '#E04B4B',
      tagline: 'Velvet Crimson & Festive Warmth',
      tip: 'Sweaters, shirts, dresses, blazers or scarves in classic Christmas red.',
    },
    {
      id: 'white',
      name: 'WHITE',
      emoji: '🤍',
      hex: '#FFFDF7',
      accent: '#E8E3D5',
      tagline: 'Crisp Snowfall Elegance',
      tip: 'Winter whites, ivory knits, crisp shirts or snow-white festive looks.',
    },
    {
      id: 'green',
      name: 'GREEN',
      emoji: '💚',
      hex: '#12372A',
      accent: '#2B6E52',
      tagline: 'Deep Forest & Pine Magic',
      tip: 'Emerald, pine or deep forest green outfits for true holiday charm.',
    },
  ],
  invitationIntro: [
    'Festive vibes, delicious treats, fun games, and unforgettable Christmas magic — celebrate with the Thryvvo family!',
  ],
  invitationClosing: 'See you there!',
  greetingLines: [
    'May your Christmas be filled with happiness, laughter, love, beautiful memories, unexpected surprises, and endless reasons to smile.',
    "May your heart be warm, your dreams come true, and the coming year bring you everything you've been wishing for.",
    'Sending you lots of love, happiness, and Christmas magic!',
  ],
  finaleLines: [
    'May your life always sparkle brighter than Christmas lights.',
    'May your days be filled with love, your heart with happiness, and your journey with countless beautiful memories.',
    'Wishing you a very Merry Christmas and a Happy New Year!',
  ],
};

export const STORAGE_KEYS = {
  VISITOR_NAME: 'thryvvo_xmas_2026_name',
  RSVP: 'thryvvo_xmas_2026_rsvp',
  WISHES_META: 'thryvvo_xmas_2026_wishes_sent',
  MUSIC_ENABLED: 'thryvvo_xmas_2026_music',
};
