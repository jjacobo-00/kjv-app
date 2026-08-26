import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { ArchaicWord, Verse } from '../../types';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';
import { getVerseTextStyle } from '../../theme/typography';
import { tokenizeVerseText } from '../../utils/archaicTokenizer';

interface Props {
  verse: Verse;
  dictionary: Record<string, ArchaicWord>;
  highlightColor?: string;
  hasDevotion?: boolean;
  isSelected: boolean;
  isSpeaking: boolean;
  onSelect: (verseNumber: number) => void;
  onPressArchaicWord: (wordDef: ArchaicWord) => void;
}

export const VerseRow: React.FC<Props> = React.memo(
  ({
    verse,
    dictionary,
    highlightColor,
    hasDevotion,
    isSelected,
    isSpeaking,
    onSelect,
    onPressArchaicWord,
  }) => {
    const { palette } = useThemeStore();
    const { fontSize, lineHeightMultiplier, fontFamily, showRedLetters, showArchaicUnderlines } = useReaderStore();

    const typographySettings = useMemo(
      () => ({
        fontSize,
        lineHeightMultiplier,
        fontFamily,
        showRedLetters,
      }),
      [fontSize, lineHeightMultiplier, fontFamily, showRedLetters]
    );

    const textStyle = useMemo(
      () =>
        getVerseTextStyle(
          typographySettings,
          verse.isRedLetter ?? false,
          palette.redLetter,
          palette.textPrimary
        ),
      [typographySettings, verse.isRedLetter, palette.redLetter, palette.textPrimary]
    );

    const tokens = useMemo(
      () => tokenizeVerseText(verse.text, dictionary),
      [verse.text, dictionary]
    );

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          try { Haptics.selectionAsync(); } catch {}
          onSelect(verse.verse);
        }}
        style={[
          styles.container,
          highlightColor ? { backgroundColor: highlightColor } : null,
          isSelected ? { borderColor: palette.accent, borderWidth: 1.5 } : null,
          isSpeaking ? { backgroundColor: palette.accentSubtle } : null,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Verse ${verse.verse}. ${verse.text}`}
      >
        <Text style={textStyle}>
          <Text
            style={[
              styles.verseNumber,
              {
                color: palette.accent,
                fontSize: Math.max(11, Math.round(fontSize * 0.72)),
              },
            ]}
          >
            {verse.verse}{hasDevotion ? ' ✍️ ' : '  '}
          </Text>
          {tokens.map((token, index) => {
            if (token.isArchaic && token.definition) {
              return (
                <Text
                  key={index}
                  onPress={() => {
                    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
                    onPressArchaicWord(token.definition!);
                  }}
                  style={[
                    textStyle,
                    showArchaicUnderlines
                      ? {
                          textDecorationLine: 'underline',
                          textDecorationColor: palette.accent + '70',
                          fontWeight: '500',
                        }
                      : null,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`Archaic word: ${token.text}. Tap for definition.`}
                >
                  {token.text}
                </Text>
              );
            }

            return (
              <Text key={index} style={textStyle}>
                {token.text}
              </Text>
            );
          })}
        </Text>
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignSelf: 'stretch',
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginVertical: 1,
  },
  verseNumber: {
    fontWeight: '800',
  },
});
