import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet } from 'react-native';
import { Sparkles, X, BookOpen, Volume2, Search } from 'lucide-react-native';
import * as Speech from 'expo-speech';
import { speakMaleVoice } from '../../utils/audioVoice';
import { useThemeStore } from '../../store/useThemeStore';
import { ArchaicWord, Verse } from '../../types';

interface Props {
  visible: boolean;
  verse: Verse | null;
  bookName: string;
  dictionary: Record<string, ArchaicWord>;
  onClose: () => void;
  onSearchWord?: (word: string) => void;
}

export const WordStudyModal: React.FC<Props> = ({
  visible,
  verse,
  bookName,
  dictionary,
  onClose,
  onSearchWord,
}) => {
  const { palette } = useThemeStore();

  if (!verse || !visible) return null;

  // Extract all unique archaic words & phrases present in this verse
  const wordsInVerse: ArchaicWord[] = [];
  const seen = new Set<string>();
  const verseTextLower = verse.text.toLowerCase();

  // 1. Check multi-word phrases (e.g. "keeper of sheep", "tiller of the ground")
  for (const [key, def] of Object.entries(dictionary)) {
    if (key.includes(' ') && verseTextLower.includes(key)) {
      if (!seen.has(key)) {
        seen.add(key);
        wordsInVerse.push(def);
      }
    }
  }

  // 2. Check single words
  const words = verseTextLower.replace(/[^a-z-\s]/g, '').split(/\s+/);
  for (const w of words) {
    if (dictionary[w] && !seen.has(w)) {
      seen.add(w);
      wordsInVerse.push(dictionary[w]);
    }
  }

  const handlePronounce = (term: string) => {
    Speech.stop();
    speakMaleVoice(term, {
      rate: 0.85,
      pitch: 0.86,
    });
  };

  const handleSearchTerm = (term: string) => {
    if (onSearchWord) {
      onClose();
      onSearchWord(term);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View
          style={[
            styles.sheetContainer,
            {
              backgroundColor: palette.card,
              borderColor: palette.border,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Sparkles size={18} color={palette.accent} style={{ marginRight: 6 }} />
              <Text style={[styles.headerTitle, { color: palette.textPrimary }]}>
                Word Study & Insights
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityRole="button"
              accessibilityLabel="Close word study"
            >
              <X size={20} color={palette.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Reference & Passage Snippet */}
          <View style={[styles.verseSnippetBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Text style={[styles.verseRef, { color: palette.accent }]}>
              {bookName} {verse.chapter}:{verse.verse}
            </Text>
            <Text numberOfLines={3} style={[styles.verseSnippetText, { color: palette.textPrimary }]}>
              “{verse.text}”
            </Text>
          </View>

          {/* Words List */}
          <Text style={[styles.sectionTitle, { color: palette.textSecondary }]}>
            KEY VOCABULARY ({wordsInVerse.length} {wordsInVerse.length === 1 ? 'word' : 'words'} found)
          </Text>

          <ScrollView style={styles.wordsScroll} showsVerticalScrollIndicator={false}>
            {wordsInVerse.length === 0 ? (
              <View style={[styles.emptyBox, { backgroundColor: palette.surface }]}>
                <Text style={[styles.emptyText, { color: palette.textSecondary }]}>
                  All words in this verse are modern standard English. Tap other verses to study deep King James terminology!
                </Text>
              </View>
            ) : (
              wordsInVerse.map((word) => (
                <View
                  key={word.id}
                  style={[
                    styles.wordCard,
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <View style={styles.wordCardHeader}>
                    <View style={styles.wordTitleRow}>
                      <Text style={[styles.wordTitle, { color: palette.accent }]}>
                        {word.word}
                      </Text>
                      <TouchableOpacity
                        onPress={() => handlePronounce(word.word)}
                        style={[styles.audioSmallBtn, { backgroundColor: palette.surfaceSubtle, borderColor: palette.border }]}
                        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                        accessibilityRole="button"
                        accessibilityLabel={`Pronounce ${word.word}`}
                      >
                        <Volume2 size={12} color={palette.accent} />
                      </TouchableOpacity>
                    </View>

                    <View style={styles.headerRightActions}>
                      {word.strongsId ? (
                        <View style={[styles.strongsChip, { backgroundColor: palette.surfaceSubtle, borderColor: palette.border }]}>
                          <Text style={[styles.strongsChipText, { color: palette.accent }]}>
                            {word.strongsId.startsWith('G') || word.strongsId.startsWith('H')
                              ? `Strong's ${word.strongsId}`
                              : word.strongsId}
                          </Text>
                        </View>
                      ) : null}

                      {onSearchWord ? (
                        <TouchableOpacity
                          onPress={() => handleSearchTerm(word.word)}
                          style={[styles.findChip, { backgroundColor: palette.accentSubtle }]}
                          accessibilityRole="button"
                          accessibilityLabel={`Search ${word.word} in Bible`}
                        >
                          <Search size={11} color={palette.accent} style={{ marginRight: 3 }} />
                          <Text style={[styles.findChipText, { color: palette.accent }]}>Find</Text>
                        </TouchableOpacity>
                      ) : null}
                    </View>
                  </View>

                  <Text style={[styles.wordMeaning, { color: palette.textPrimary }]}>
                    {word.modernMeaning}
                  </Text>

                  {word.kjvContext ? (
                    <View style={styles.contextRow}>
                      <BookOpen size={12} color={palette.textMuted} style={{ marginRight: 4 }} />
                      <Text style={[styles.contextText, { color: palette.textSecondary }]}>
                        {word.kjvContext}
                      </Text>
                    </View>
                  ) : null}
                </View>
              ))
            )}
          </ScrollView>

          {/* Close button */}
          <TouchableOpacity
            onPress={onClose}
            style={[styles.doneBtn, { backgroundColor: palette.accent }]}
            accessibilityRole="button"
            accessibilityLabel="Done viewing word study"
          >
            <Text style={[styles.doneBtnText, { color: palette.accentForeground }]}>
              Done
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    padding: 20,
    borderWidth: 1,
    elevation: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  closeBtn: {
    padding: 4,
  },
  verseSnippetBox: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 14,
  },
  verseRef: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  verseSnippetText: {
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  wordsScroll: {
    maxHeight: 280,
    marginBottom: 16,
  },
  wordCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  wordCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
    flexWrap: 'wrap',
    gap: 6,
  },
  wordTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  wordTitle: {
    fontSize: 16,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  audioSmallBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  strongsChip: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  strongsChipText: {
    fontSize: 10,
    fontWeight: '700',
  },
  findChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  findChipText: {
    fontSize: 11,
    fontWeight: '700',
  },
  wordMeaning: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 6,
  },
  contextRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contextText: {
    fontSize: 12,
    fontStyle: 'italic',
  },
  emptyBox: {
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  doneBtn: {
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
