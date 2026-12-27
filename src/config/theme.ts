import type { ThemeChoice } from '../types/app.ts';

export const SAUTILUME_TOKENS = {
  sand: '#F7F1EA',
  shea: '#FFFCF8',
  roseClay: '#F1DFD5',
  clay: '#9A4A32',
  deepClay: '#7A3824',
  lumeGold: '#E2B04A', // Decoration ONLY — never use for text
  ink: '#2B211D',
  muted: '#6B5A52',
  line: '#E6D8CC',
} as const;

export const LUME_GOLD = SAUTILUME_TOKENS.lumeGold;
export const INK = SAUTILUME_TOKENS.ink;

export interface AppThemeTokens {
  id: ThemeChoice;
  labelEn: string;
  labelSw: string;
  descriptionEn: string;
  descriptionSw: string;
  bg: string;
  surface: string;
  surfaceElevated: string;
  primary: string;
  primaryHover: string;
  accent: string;
  accentHover: string;
  secondary: string;
  secondaryTint: string;
  text: string;
  textMuted: string;
  border: string;
  shadow: string;
  urgent: string;
}

export const APP_THEMES: Record<ThemeChoice, AppThemeTokens> = {
  warm: {
    id: 'warm',
    labelEn: 'Warm',
    labelSw: 'Rangi za Joto',
    descriptionEn: 'Sand, shea, rose clay, clay and lume gold accents',
    descriptionSw: 'Mchanga, shea, udongo waridi, udongo na mapambo ya dhahabu',
    bg: '#F7F1EA',
    surface: '#FFFCF8',
    surfaceElevated: '#F1DFD5',
    primary: '#9A4A32',
    primaryHover: '#7A3824',
    accent: '#7A3824',
    accentHover: '#5E2A1B',
    secondary: '#E2B04A',
    secondaryTint: '#F1DFD5',
    text: '#2B211D',
    textMuted: '#6B5A52',
    border: '#E6D8CC',
    shadow: 'none',
    urgent: '#2B211D',
  },
  calm: {
    id: 'calm',
    labelEn: 'Calm',
    labelSw: 'Utulivu',
    descriptionEn: 'Muted lavender-grey, sage and sand',
    descriptionSw: 'Lavender-kijivu tulivu, sage na mchanga',
    bg: '#F7F1EA',
    surface: '#FFFCF8',
    surfaceElevated: '#EFEBF3',
    primary: '#534766',
    primaryHover: '#413752',
    accent: '#4F675A',
    accentHover: '#3E5247',
    secondary: '#B8AFC4',
    secondaryTint: '#E9EFEA',
    text: '#2B211D',
    textMuted: '#61565B',
    border: '#DFD7E3',
    shadow: 'none',
    urgent: '#2B211D',
  },
  neutral: {
    id: 'neutral',
    labelEn: 'Neutral',
    labelSw: 'Kawaida',
    descriptionEn: 'Soft sand stone with clay accents',
    descriptionSw: 'Mawe laini ya mchanga na rangi ya udongo',
    bg: '#F4F1ED',
    surface: '#FFFCF8',
    surfaceElevated: '#EAE4DE',
    primary: '#9A4A32',
    primaryHover: '#7A3824',
    accent: '#5E4E47',
    accentHover: '#493C36',
    secondary: '#C9BEB4',
    secondaryTint: '#EDE7E1',
    text: '#2B211D',
    textMuted: '#615650',
    border: '#DED5CC',
    shadow: 'none',
    urgent: '#2B211D',
  },
};

// Muted mood tokens strictly used in Pregnancy Loss Pathway & Remembrance Space
export const LOSS_MOOD_PALETTE = {
  bg: '#F7F1EA',
  surface: '#F1EDE8',
  lavenderGrey: '#B8AFC4',
  sage: '#8FA89A',
  sageTint: '#EAF0EC',
  primary: '#534766',
  text: '#2B211D',
  textMuted: '#6B5A52',
  border: '#E0D8D2',
};

// High-contrast urgent tokens used on Red-Flag & Emergency screens
export const URGENT_PALETTE = {
  bg: '#F7F1EA',
  surface: '#F1DFD5',
  red: '#2B211D',
  redHover: '#1A1310',
  text: '#2B211D',
  border: '#9A4A32',
};

// Neutral grey Discreet Mode ("Notes") branding tokens
export const DISCREET_NOTES_PALETTE = {
  bg: '#EFEFEF',
  surface: '#E2E2E2',
  text: '#333333',
  muted: '#5E5E5E',
  border: '#CCCCCC',
};

export function getThemeCssVars(themeId: ThemeChoice): Record<string, string> {
  const t = APP_THEMES[themeId] ?? APP_THEMES.warm;
  return {
    '--theme-bg': t.bg,
    '--theme-surface': t.surface,
    '--theme-surface-elevated': t.surfaceElevated,
    '--theme-primary': t.primary,
    '--theme-primary-hover': t.primaryHover,
    '--theme-accent': t.accent,
    '--theme-accent-hover': t.accentHover,
    '--theme-secondary': t.secondary,
    '--theme-secondary-tint': t.secondaryTint,
    '--theme-text': t.text,
    '--theme-text-muted': t.textMuted,
    '--theme-border': t.border,
    '--theme-shadow': t.shadow,
    '--theme-urgent': t.urgent,
  };
}
