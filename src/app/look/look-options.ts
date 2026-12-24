/** Every look the panel offers. The colours and fonts themselves are set in src/styles.css. */
export const LOOK_OPTIONS = {
  colour: {
    label: 'Colour',
    values: {
      velvet: 'Velvet red',
      blackout: 'Blackout',
      white: 'White screen',
      blueprint: 'Blueprint',
    },
  },
  lettering: {
    label: 'Lettering',
    values: {
      credits: 'Poster credits',
      titlecard: 'Title card',
      festival: 'Festival',
      wide: 'Wide',
    },
  },
  films: { label: 'Films page', values: { room: 'Full screen', grid: 'Grid', reel: 'Film strip' } },
  photos: { label: 'Photography page', values: { wall: 'Wall', strip: 'One at a time' } },
} as const;

export type LookGroup = keyof typeof LOOK_OPTIONS;

/** One valid value per group, for example { colour: 'velvet', … }. */
export type LookChoices = {
  readonly [G in LookGroup]: keyof (typeof LOOK_OPTIONS)[G]['values'];
};

/** Google Fonts needed by each lettering choice. Only the chosen one is downloaded. */
export const LETTERING_FONTS: Record<LookChoices['lettering'], string> = {
  credits: 'Sofia+Sans+Extra+Condensed:wght@700&family=Sofia+Sans:wght@400;600',
  titlecard: 'Bodoni+Moda:opsz,wght@6..96,500&family=Figtree:wght@400;600',
  festival: 'Familjen+Grotesk:wght@500;700',
  wide: 'Syne:wght@500;600;800',
};
