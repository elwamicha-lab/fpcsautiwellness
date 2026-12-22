import type { ThemeChoice } from '../types/app.ts';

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
    labelSw: 'Joto la Upole',
    descriptionEn: 'Warm cream, blush, plum, terracotta and sage',
    descriptionSw: 'Kirimu ya joto, waridi hafifu, plamu, udongo mwekundu na sage',
    bg: '#FBF6F1',
    surface: '#F6E3DE',
    surfaceElevated: '#FDF8F4',
    primary: '#6B2D5C',
    primaryHover: '#56234A',
    accent: '#A4513F',
    accentHover: '#8B4333',
    secondary: '#8FA89A',
    secondaryTint: '#E9F0EB',
    text: '#3A2A33',
    textMuted: '#5C4752',
    border: '#E5CFC9',
    shadow: '0 2px 12px rgba(58, 42, 51, 0.06)',
    urgent: '#B3261E',
  },
  calm: {
    id: 'calm',
    labelEn: 'Calm',
    labelSw: 'Utulivu',
    descriptionEn: 'Muted lavender-grey, sage and warm cream',
    descriptionSw: 'Lavender-kijivu tulivu, sage na kirimu ya joto',
    bg: '#FBF6F1',
    surface: '#ECE8F1',
    surfaceElevated: '#F5F2F8',
    primary: '#534766',
    primaryHover: '#413752',
    accent: '#597466',
    accentHover: '#475E52',
    secondary: '#B8AFC4',
    secondaryTint: '#E7EFEA',
    text: '#3A2A33',
    textMuted: '#5A5063',
    border: '#D7D0E0',
    shadow: '0 2px 12px rgba(58, 42, 51, 0.05)',
    urgent: '#B3261E',
  },
  neutral: {
    id: 'neutral',
    labelEn: 'Neutral',
    labelSw: 'Kawaida',
    descriptionEn: 'Soft stone greys with plum accents',
    descriptionSw: 'Kijivu laini na rangi ya plamu',
    bg: '#F6F4F1',
    surface: '#EAE7E2',
    surfaceElevated: '#FAF9F7',
    primary: '#6B2D5C',
    primaryHover: '#56234A',
    accent: '#5A4E54',
    accentHover: '#453B40',
    secondary: '#9E979B',
    secondaryTint: '#E8E5E2',
    text: '#3A2A33',
    textMuted: '#5B5156',
    border: '#D8D3CC',
    shadow: '0 2px 12px rgba(58, 42, 51, 0.05)',
    urgent: '#B3261E',
  },
};

// Muted mood tokens strictly used in Pregnancy Loss Pathway & Remembrance Space
export const LOSS_MOOD_PALETTE = {
  bg: '#FBF6F1',
  surface: '#ECE8F1',
  lavenderGrey: '#B8AFC4',
  sage: '#8FA89A',
  sageTint: '#EAF0EC',
  primary: '#534766',
  text: '#3A2A33',
  textMuted: '#5B5263',
  border: '#D6CFE0',
};

// High-contrast urgent tokens strictly used on Red-Flag screens
export const URGENT_PALETTE = {
  bg: '#FBF6F1',
  surface: '#F6E4E1',
  red: '#B3261E',
  redHover: '#921D17',
  text: '#3A2A33',
  border: '#D89691',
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
