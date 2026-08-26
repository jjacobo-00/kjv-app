import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { Bookmark, BookmarkCheck, Copy, Share2, Sparkles, X, Volume2, Check, PenTool, BookOpen, RotateCcw } from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { Verse } from '../../types';

interface Props {
  selectedVerse: Verse;
  bookName: string;
  onOpenWordStudy?: () => void;
  onOpenDevotion?: () => void;
  onPlayFromVerse?: (verseNum: number) => void;
  onClose: () => void;
}

const HIGHLIGHT_OPTIONS: Array<{
  colorKey: 'yellow' | 'green' | 'blue' | 'pink' | 'purple';
  circleColor: string;
}> = [
  { colorKey: 'yellow', circleColor: '#FACC15' },
  { colorKey: 'green', circleColor: '#4ADE80' },
  { colorKey: 'blue', circleColor: '#60A5FA' },
  { colorKey: 'pink', circleColor: '#F472B6' },
  { colorKey: 'purple', circleColor: '#C084FC' },
];

export const VerseActionBar: React.FC<Props> = ({
  selectedVerse,
  bookName,
  onOpenWordStudy,
  onOpenDevotion,
  onPlayFromVerse,
  onClose,
}) => {
  const { palette } = useThemeStore();
  const {
    highlights,
    bookmarks,
    devotions,
    toggleHighlight,
    removeHighlight,
    addBookmark,
    removeBookmark,
  } = useUserDataStore();
  const [copied, setCopied] = useState(false);

  const currentHighlight = highlights[selectedVerse.id];
  const existingBookmark = bookmarks.find((b) => b.verseId === selectedVerse.id);
  const existingDevotion = devotions.find((d) => d.verseId === selectedVerse.id);

  const handleCopy = async () => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {}
    const citation = `${bookName} ${selectedVerse.chapter}:${selectedVerse.verse} - "${selectedVerse.text}" (KJV)`;
    await Clipboard.setStringAsync(citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    const citation = `${bookName} ${selectedVerse.chapter}:${selectedVerse.verse}\n\n"${selectedVerse.text}"\n\n— King James Bible (KJV)`;
    Share.share({
      message: citation,
      title: `${bookName} ${selectedVerse.chapter}:${selectedVerse.verse}`,
    });
  };

  const handleToggleBookmark = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    if (existingBookmark) {
      removeBookmark(existingBookmark.id);
    } else {
      addBookmark(
        selectedVerse.id,
        selectedVerse.bookId,
        bookName,
        selectedVerse.chapter,
        selectedVerse.verse,
        selectedVerse.text
      );
    }
  };

  const handleHighlight = (colorKey: 'yellow' | 'green' | 'blue' | 'pink' | 'purple') => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    toggleHighlight(
      selectedVerse.id,
      selectedVerse.bookId,
      bookName,
      selectedVerse.chapter,
      selectedVerse.verse,
      selectedVerse.text,
      colorKey
    );
  };

  const handleClearHighlight = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    removeHighlight(selectedVerse.id);
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.card,
          borderColor: palette.border,
        },
      ]}
    >
      {/* Header Row */}
      <View style={styles.headerRow}>
        <View style={[styles.refPill, { backgroundColor: palette.accentSubtle }]}>
          <BookOpen size={13} color={palette.accent} style={{ marginRight: 5 }} />
          <Text style={[styles.title, { color: palette.accent }]}>
            {bookName} {selectedVerse.chapter}:{selectedVerse.verse}
          </Text>
        </View>

        {copied && (
          <View style={[styles.copiedBadge, { backgroundColor: palette.accentSubtle }]}>
            <Check size={12} color={palette.accent} style={{ marginRight: 4 }} />
            <Text style={[styles.copiedText, { color: palette.accent }]}>Copied</Text>
          </View>
        )}

        <TouchableOpacity
          onPress={onClose}
          style={[styles.closeBtn, { backgroundColor: palette.surface }]}
          accessibilityLabel="Close verse action menu"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <X size={16} color={palette.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Row 1: Highlight Color Palette */}
      <View style={[styles.highlightRow, { borderBottomColor: palette.borderSubtle }]}>
        <Text style={[styles.sectionLabel, { color: palette.textSecondary }]}>HIGHLIGHT</Text>
        <View style={styles.colorPills}>
          {HIGHLIGHT_OPTIONS.map((item) => {
            const isCurrent = currentHighlight?.color === item.colorKey;
            return (
              <TouchableOpacity
                key={item.colorKey}
                onPress={() => handleHighlight(item.colorKey)}
                style={[
                  styles.colorCircle,
                  { backgroundColor: item.circleColor },
                  isCurrent ? { borderWidth: 2.5, borderColor: palette.textPrimary, transform: [{ scale: 1.15 }] } : null,
                ]}
                accessibilityLabel={`Highlight in ${item.colorKey}`}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              />
            );
          })}

          {currentHighlight && (
            <TouchableOpacity
              onPress={handleClearHighlight}
              style={[styles.clearHighlightBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
              accessibilityLabel="Remove highlight"
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
            >
              <RotateCcw size={12} color={palette.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Row 2: Primary Study & Devotion Actions Grid */}
      <View style={styles.gridContainer}>
        {/* Row A: High-Value Study Actions */}
        <View style={styles.gridRow}>
          {onOpenDevotion && (
            <TouchableOpacity
              style={[
                styles.actionBtn,
                {
                  backgroundColor: existingDevotion ? palette.accentSubtle : palette.surface,
                  borderColor: existingDevotion ? palette.accent : palette.border,
                },
              ]}
              onPress={() => {
                try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
                onOpenDevotion();
              }}
              accessibilityRole="button"
              accessibilityLabel={existingDevotion ? 'Edit Verse Devotion' : 'Add Verse Devotion'}
            >
              <PenTool size={16} color={existingDevotion ? palette.accent : palette.textPrimary} />
              <Text
                style={[
                  styles.actionBtnLabel,
                  { color: existingDevotion ? palette.accent : palette.textPrimary },
                ]}
              >
                {existingDevotion ? 'Devoted' : 'Devotion'}
              </Text>
            </TouchableOpacity>
          )}

          {onOpenWordStudy && (
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
              onPress={() => {
                try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
                onOpenWordStudy();
              }}
              accessibilityRole="button"
              accessibilityLabel="Word Study & Definitions"
            >
              <Sparkles size={16} color={palette.accent} />
              <Text style={[styles.actionBtnLabel, { color: palette.textPrimary }]}>Study</Text>
            </TouchableOpacity>
          )}

          {onPlayFromVerse && (
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
              onPress={() => {
                try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
                onPlayFromVerse(selectedVerse.verse);
              }}
              accessibilityRole="button"
              accessibilityLabel={`Listen from verse ${selectedVerse.verse}`}
            >
              <Volume2 size={16} color={palette.accent} />
              <Text style={[styles.actionBtnLabel, { color: palette.textPrimary }]}>Listen</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Row B: Utility Actions */}
        <View style={styles.gridRow}>
          <TouchableOpacity
            style={[
              styles.actionBtn,
              {
                backgroundColor: existingBookmark ? palette.accentSubtle : palette.surface,
                borderColor: existingBookmark ? palette.accent : palette.border,
              },
            ]}
            onPress={handleToggleBookmark}
            accessibilityRole="button"
            accessibilityLabel={existingBookmark ? 'Remove Bookmark' : 'Bookmark Verse'}
          >
            {existingBookmark ? (
              <BookmarkCheck size={16} color={palette.accent} />
            ) : (
              <Bookmark size={16} color={palette.textPrimary} />
            )}
            <Text
              style={[
                styles.actionBtnLabel,
                { color: existingBookmark ? palette.accent : palette.textPrimary },
              ]}
            >
              {existingBookmark ? 'Saved' : 'Bookmark'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
            onPress={handleCopy}
            accessibilityRole="button"
            accessibilityLabel="Copy Verse"
          >
            <Copy size={16} color={palette.textPrimary} />
            <Text style={[styles.actionBtnLabel, { color: palette.textPrimary }]}>Copy</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
            onPress={handleShare}
            accessibilityRole="button"
            accessibilityLabel="Share Verse"
          >
            <Share2 size={16} color={palette.textPrimary} />
            <Text style={[styles.actionBtnLabel, { color: palette.textPrimary }]}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 18,
    left: 12,
    right: 12,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1.5,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  refPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: '800',
  },
  copiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  copiedText: {
    fontSize: 11,
    fontWeight: '700',
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    marginBottom: 10,
    borderBottomWidth: 1,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  colorPills: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  colorCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  clearHighlightBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
  },
  gridContainer: {
    gap: 8,
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  actionBtnLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
});
