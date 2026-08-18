import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ArchaicWord, Verse } from '../../types';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';
import { getVerseTextStyle } from '../../theme/typography';
import { tokenizeVerseText } from '../../utils/archaicTokenizer';

interface Props {
  verse: Verse;
  dictionary: Record<string, ArchaicWord>;
  highlightColor?: string;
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
    isSelected,
    isSpeaking,
    onSelect,
    onPressArchaicWord,
  }) => {
    const { palette } = useThemeStore();
    const { fontSize, lineHeightMultiplier, fontFamily, showRedLetters } = useReaderStore();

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
        onPress={() => onSelect(verse.verse)}
        style={[
          styles.container,
          highlightColor ? { backgroundColor: highlightColor } : null,
          isSelected ? { borderColor: palette.accent, borderWidth: 1.5 } : null,
          isSpeaking ? { backgroundColor: palette.accentSubtle } : null,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Verse ${verse.verse}. ${verse.text}`}
      >
        <Text
          style={[
            styles.verseNumber,
            {
              color: palette.accent,
              fontSize: Math.max(12, fontSize * 0.65),
              lineHeight: Math.round(fontSize * lineHeightMultiplier),
            },
          ]}
        >
          {verse.verse}{' '}
        </Text>
        {/* Note: Native text selection (selectable={true}) is not compatible with the custom archaic word tokenizer that wraps words in Text spans. This is an acceptable trade-off for the archaic dictionary features. */}
        <Text style={textStyle}>
          {tokens.map((token, index) => {
            if (token.isArchaic && token.definition) {
              return (
                <Text
                  key={index}
                  onPress={() => onPressArchaicWord(token.definition!)}
                  style={[
                    textStyle,
                    {
                      textDecorationLine: 'underline',
                      textDecorationStyle: 'dashed',
                      textDecorationColor: palette.accent,
                      fontWeight: '600',
                    },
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
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginVertical: 2,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  verseNumber: {
    fontWeight: '800',
    marginRight: 4,
  },
});
