import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { BookOpen, X, Sparkles } from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { ArchaicWord } from '../../types';

interface Props {
  word: ArchaicWord | null;
  onClose: () => void;
}

export const DictionarySheet: React.FC<Props> = ({ word, onClose }) => {
  const { palette } = useThemeStore();

  if (!word) return null;

  return (
    <Modal visible={!!word} transparent animationType="slide" onRequestClose={onClose}>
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
          <View style={styles.sheetHeader}>
            <View style={styles.titleBadge}>
              <Sparkles size={18} color={palette.accent} style={{ marginRight: 6 }} />
              <Text style={[styles.wordTitle, { color: palette.textPrimary }]}>{word.word}</Text>
            </View>

            <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close definition" hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <X size={20} color={palette.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Meaning Section */}
          <View style={[styles.definitionBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Text style={[styles.sectionHeading, { color: palette.accent }]}>MODERN DEFINITION</Text>
            <Text style={[styles.meaningText, { color: palette.textPrimary }]}>{word.modernMeaning}</Text>
          </View>

          {/* Context & Strong's Metadata */}
          <View style={styles.metaRow}>
            {word.kjvContext ? (
              <View style={[styles.metaPill, { backgroundColor: palette.surfaceSubtle }]}>
                <BookOpen size={14} color={palette.textSecondary} style={{ marginRight: 4 }} />
                <Text style={[styles.metaText, { color: palette.textSecondary }]}>
                  Context: {word.kjvContext}
                </Text>
              </View>
            ) : null}

            {word.strongsId ? (
              <View style={[styles.metaPill, { backgroundColor: palette.surfaceSubtle }]}>
                <Text style={[styles.metaText, { color: palette.textSecondary }]}>
                  Strong’s: {word.strongsId}
                </Text>
              </View>
            ) : null}
          </View>

          <TouchableOpacity
            onPress={onClose}
            style={[styles.doneBtn, { backgroundColor: palette.accent }]}
            accessibilityLabel="Done viewing definition"
          >
            <Text style={[styles.doneBtnText, { color: palette.accentForeground }]}>Got it</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 22,
    borderWidth: 1,
    elevation: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  titleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wordTitle: {
    fontSize: 22,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  closeBtn: {
    padding: 6,
  },
  definitionBox: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 6,
  },
  meaningText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '600',
  },
  doneBtn: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
