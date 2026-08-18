import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Sparkles, X, BookOpen, Volume2, Search, Check } from 'lucide-react-native';
import * as Speech from 'expo-speech';
import { speakMaleVoice } from '../../utils/audioVoice';
import { useThemeStore } from '../../store/useThemeStore';
import { ArchaicWord } from '../../types';

interface Props {
  word: ArchaicWord | null;
  onClose: () => void;
  onSearchWord?: (word: string) => void;
}

export const InlineWordTooltip: React.FC<Props> = ({ word, onClose, onSearchWord }) => {
  const { palette } = useThemeStore();
  const translateY = useRef(new Animated.Value(60)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (word) {
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          tension: 65,
          friction: 9,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [word]);

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 50,
        duration: 140,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 140,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const handlePronounce = () => {
    if (!word) return;
    Speech.stop();
    speakMaleVoice(word.word, {
      rate: 0.85,
      pitch: 0.86,
    });
  };

  const handleFindInScripture = () => {
    if (!word || !onSearchWord) return;
    handleDismiss();
    onSearchWord(word.word);
  };

  if (!word) return null;

  return (
    <Animated.View
      style={[
        styles.floatingWrapper,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}
      pointerEvents="box-none"
    >
      <View
        style={[
          styles.tooltipCard,
          {
            backgroundColor: palette.card,
            borderColor: palette.accent,
            shadowColor: '#000',
          },
        ]}
      >
        {/* Header Row */}
        <View style={styles.headerRow}>
          <View style={styles.titleGroup}>
            <View style={[styles.iconBadge, { backgroundColor: palette.accentSubtle }]}>
              <Sparkles size={14} color={palette.accent} />
            </View>
            <Text style={[styles.wordText, { color: palette.textPrimary }]}>
              {word.word}
            </Text>

            {/* Audio Speak Button */}
            <TouchableOpacity
              onPress={handlePronounce}
              style={[styles.audioBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityRole="button"
              accessibilityLabel={`Pronounce ${word.word}`}
            >
              <Volume2 size={14} color={palette.accent} />
            </TouchableOpacity>

            {/* Strong's Concordance Badge */}
            {word.strongsId ? (
              <View style={[styles.strongsBadge, { backgroundColor: palette.surfaceSubtle, borderColor: palette.border }]}>
                <Text style={[styles.strongsText, { color: palette.accent }]}>
                  {word.strongsId.startsWith('G') || word.strongsId.startsWith('H')
                    ? `Strong's ${word.strongsId}`
                    : word.strongsId}
                </Text>
              </View>
            ) : null}
          </View>

          <TouchableOpacity
            onPress={handleDismiss}
            style={styles.closeBtn}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel="Close definition"
          >
            <X size={18} color={palette.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Modern Meaning */}
        <View style={[styles.meaningContainer, { backgroundColor: palette.surface }]}>
          <Text style={[styles.meaningLabel, { color: palette.accent }]}>
            MODERN MEANING
          </Text>
          <Text style={[styles.meaningText, { color: palette.textPrimary }]}>
            {word.modernMeaning}
          </Text>
        </View>

        {/* Biblical Context Note */}
        {word.kjvContext ? (
          <View style={styles.contextRow}>
            <BookOpen size={13} color={palette.textMuted} style={{ marginRight: 5 }} />
            <Text style={[styles.contextText, { color: palette.textSecondary }]} numberOfLines={2}>
              {word.kjvContext}
            </Text>
          </View>
        ) : null}

        {/* Actions Row */}
        <View style={styles.actionsRow}>
          {onSearchWord ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleFindInScripture}
              style={[styles.actionBtn, styles.searchActionBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
              accessibilityRole="button"
              accessibilityLabel={`Find all occurrences of ${word.word} in the Bible`}
            >
              <Search size={14} color={palette.accent} style={{ marginRight: 5 }} />
              <Text style={[styles.searchBtnText, { color: palette.textPrimary }]}>
                Find in Bible
              </Text>
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleDismiss}
            style={[styles.actionBtn, styles.dismissBtn, { backgroundColor: palette.accent }]}
            accessibilityRole="button"
            accessibilityLabel="Dismiss definition tooltip"
          >
            <Check size={15} color={palette.accentForeground} style={{ marginRight: 4 }} />
            <Text style={[styles.dismissBtnText, { color: palette.accentForeground }]}>
              Got it
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  floatingWrapper: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    zIndex: 1000,
    elevation: 20,
  },
  tooltipCard: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    flexWrap: 'wrap',
  },
  iconBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordText: {
    fontSize: 18,
    fontWeight: '800',
    textTransform: 'capitalize',
    letterSpacing: -0.3,
  },
  audioBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  strongsBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
  },
  strongsText: {
    fontSize: 11,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  meaningContainer: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  meaningLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  meaningText: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  contextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  contextText: {
    fontSize: 12,
    fontStyle: 'italic',
    flex: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    height: 38,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchActionBtn: {
    flex: 1,
    borderWidth: 1,
  },
  searchBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  dismissBtn: {
    flex: 1,
  },
  dismissBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
