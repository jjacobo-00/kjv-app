import { ThemeMode } from '../types';

export interface ColorPalette {
  mode: ThemeMode;
  isDark: boolean;
  background: string;
  surface: string;
  surfaceSubtle: string;
  card: string;
  border: string;
  borderSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSubtle: string;
  accentForeground: string;
  redLetter: string;
  highlightUnderline: string;
  tabBarBackground: string;
  tabBarBorder: string;
  tabBarActive: string;
  tabBarInactive: string;
  statusBar: 'light' | 'dark';
  highlightColors: {
    yellow: string;
    green: string;
    blue: string;
    pink: string;
    purple: string;
  };
}

export const themes: Record<ThemeMode, ColorPalette> = {
  light: {
    mode: 'light',
    isDark: false,
    background: '#FFFFFF',
    surface: '#F8FAFC',
    surfaceSubtle: '#F1F5F9',
    card: '#FFFFFF',
    border: '#E2E8F0',
    borderSubtle: '#F1F5F9',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    accent: '#2563EB',
    accentSubtle: '#DBEAFE',
    accentForeground: '#FFFFFF',
    redLetter: '#B91C1C',
    highlightUnderline: '#93C5FD',
    tabBarBackground: '#FFFFFF',
    tabBarBorder: '#E2E8F0',
    tabBarActive: '#2563EB',
    tabBarInactive: '#64748B',
    statusBar: 'dark',
    highlightColors: {
      yellow: 'rgba(254, 240, 138, 0.65)',
      green: 'rgba(187, 247, 208, 0.65)',
      blue: 'rgba(191, 219, 254, 0.65)',
      pink: 'rgba(251, 207, 232, 0.65)',
      purple: 'rgba(233, 213, 255, 0.65)',
    },
  },
  sepia: {
    mode: 'sepia',
    isDark: false,
    background: '#FBF0D9',
    surface: '#F4E4C1',
    surfaceSubtle: '#EDE0BF',
    card: '#FAF3E0',
    border: '#E5D1A4',
    borderSubtle: '#EFE5CC',
    textPrimary: '#3B2A14',
    textSecondary: '#6E5232',
    textMuted: '#967954',
    accent: '#A16207',
    accentSubtle: '#FEF3C7',
    accentForeground: '#FFFFFF',
    redLetter: '#991B1B',
    highlightUnderline: '#D97706',
    tabBarBackground: '#F4E4C1',
    tabBarBorder: '#E5D1A4',
    tabBarActive: '#854D0E',
    tabBarInactive: '#786144',
    statusBar: 'dark',
    highlightColors: {
      yellow: 'rgba(245, 208, 92, 0.6)',
      green: 'rgba(167, 215, 156, 0.6)',
      blue: 'rgba(165, 201, 235, 0.6)',
      pink: 'rgba(239, 178, 196, 0.6)',
      purple: 'rgba(206, 178, 230, 0.6)',
    },
  },
  dark: {
    mode: 'dark',
    isDark: true,
    background: '#0F172A',
    surface: '#1E293B',
    surfaceSubtle: '#334155',
    card: '#1E293B',
    border: '#334155',
    borderSubtle: '#1E293B',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
    accent: '#38BDF8',
    accentSubtle: '#0C4A6E',
    accentForeground: '#0F172A',
    redLetter: '#EF4444',
    highlightUnderline: '#38BDF8',
    tabBarBackground: '#0F172A',
    tabBarBorder: '#1E293B',
    tabBarActive: '#38BDF8',
    tabBarInactive: '#94A3B8',
    statusBar: 'light',
    highlightColors: {
      yellow: 'rgba(234, 179, 8, 0.35)',
      green: 'rgba(34, 197, 94, 0.35)',
      blue: 'rgba(56, 189, 248, 0.35)',
      pink: 'rgba(244, 114, 182, 0.35)',
      purple: 'rgba(168, 85, 247, 0.35)',
    },
  },
  oled: {
    mode: 'oled',
    isDark: true,
    background: '#000000',
    surface: '#121212',
    surfaceSubtle: '#1E1E1E',
    card: '#121212',
    border: '#27272A',
    borderSubtle: '#18181B',
    textPrimary: '#FAFAFA',
    textSecondary: '#D4D4D8',
    textMuted: '#71717A',
    accent: '#60A5FA',
    accentSubtle: '#1E3A8A',
    accentForeground: '#FFFFFF',
    redLetter: '#F87171',
    highlightUnderline: '#60A5FA',
    tabBarBackground: '#000000',
    tabBarBorder: '#27272A',
    tabBarActive: '#60A5FA',
    tabBarInactive: '#71717A',
    statusBar: 'light',
    highlightColors: {
      yellow: 'rgba(250, 204, 21, 0.32)',
      green: 'rgba(74, 222, 128, 0.32)',
      blue: 'rgba(96, 165, 250, 0.32)',
      pink: 'rgba(244, 114, 182, 0.32)',
      purple: 'rgba(192, 132, 252, 0.32)',
    },
  },
};
