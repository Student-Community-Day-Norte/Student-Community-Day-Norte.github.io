/** Official brand pairs: every vivid colour has one dark partner. */
export const BRAND_PAIRS = {
  orange: { vivid: '#FF6200', dark: '#A6360D' },
  green: { vivid: '#6EE750', dark: '#3B4400' },
  blue: { vivid: '#0578FF', dark: '#013357' },
  purple: { vivid: '#B052FF', dark: '#580E98' },
  pink: { vivid: '#FF4D8B', dark: '#8F0A3E' },
} as const;
export type BrandColor = keyof typeof BRAND_PAIRS;

/** Community days are pink across the AWS Student Builder Group sites. */
export const EVENT_COLOR: BrandColor = 'pink';
