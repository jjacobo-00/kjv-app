import { Platform, TextStyle } from 'react-native';
import { FontFamily } from '../types';

export interface TypographySettings {
  fontSize: number; // 14 to 32
  lineHeightMultiplier: number; // 1.4 to 2.2
  fontFamily: FontFamily;
  showRedLetters: boolean;
}

export const DEFAULT_TYPOGRAPHY: TypographySettings = {
  fontSize: 18,
  lineHeightMultiplier: 1.65,
  fontFamily: 'serif',
  showRedLetters: true,
};

export const MIN_FONT_SIZE = 14;
export const MAX_FONT_SIZE = 32;

export function getVerseTextStyle(
  settings: TypographySettings,
  isRedLetter: boolean | undefined,
  redColor: string,
  defaultTextColor: string
): TextStyle {
  const calculatedLineHeight = Math.round(settings.fontSize * settings.lineHeightMultiplier);

  const fontFamilyStyle: TextStyle = {
    fontFamily:
      settings.fontFamily === 'serif'
        ? Platform.select({
            ios: 'Georgia',
            android: 'serif',
            default: 'serif',
          })
        : Platform.select({
            ios: 'System',
            android: 'sans-serif',
            default: 'sans-serif',
          }),
  };

  return {
    fontSize: settings.fontSize,
    lineHeight: calculatedLineHeight,
    letterSpacing: settings.fontSize >= 22 ? 0.3 : 0.15,
    color: settings.showRedLetters && isRedLetter ? redColor : defaultTextColor,
    ...fontFamilyStyle,
  };
}
