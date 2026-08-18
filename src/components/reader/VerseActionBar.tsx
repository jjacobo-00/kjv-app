import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { Bookmark, BookmarkCheck, Copy, Share2, Sparkles, X, Volume2 } from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { Verse } from '../../types';

interface Props {
  selectedVerse: Verse;
  bookName: string;
  onOpenWordStudy?: () => void;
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

export const VerseActionBar: React.FC<Props> = ({ selectedVerse, bookName, onOpenWordStudy, onPlayFromVerse, onClose }) => {
  const { palette } = useThemeStore();
  const { highlights, bookmarks, toggleHighlight, addBookmark, removeBookmark } = useUserDataStore();

  const currentHighlight = highlights[selectedVerse.id];
  const existingBookmark = bookmarks.find((b) => b.verseId === selectedVerse.id);

  const handleCopy = () => {
    const citation = `${bookName} ${selectedVerse.chapter}:${selectedVerse.verse} - "${selectedVerse.text}" (KJV)`;
    // In mobile apps, Share / Clipboard can be called:
    Share.share({
      message: citation,
    });
  };

  const handleShare = () => {
    const citation = `${bookName} ${selectedVerse.chapter}:${selectedVerse.verse}\n\n"${selectedVerse.text}"\n\n— King James Bible (KJV)`;
    Share.share({
      message: citation,
      title: `${bookName} ${selectedVerse.chapter}:${selectedVerse.verse}`,
    });
  };

  const handleToggleBookmark = () => {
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
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: palette.textPrimary }]}>
          {bookName} {selectedVerse.chapter}:{selectedVerse.verse}
        </Text>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close verse action menu">
          <X size={18} color={palette.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Color Highlights */}
      <View style={styles.actionsRow}>
        <View style={styles.colorPills}>
          {HIGHLIGHT_OPTIONS.map((item) => {
            const isCurrent = currentHighlight?.color === item.colorKey;
            return (
              <TouchableOpacity
                key={item.colorKey}
                onPress={() =>
                  toggleHighlight(
                    selectedVerse.id,
                    selectedVerse.bookId,
                    bookName,
                    selectedVerse.chapter,
                    selectedVerse.verse,
                    selectedVerse.text,
                    item.colorKey
                  )
                }
                style={[
                  styles.colorCircle,
                  { backgroundColor: item.circleColor },
                  isCurrent ? { borderWidth: 2, borderColor: palette.textPrimary, transform: [{ scale: 1.15 }] } : null,
                ]}
                accessibilityLabel={`Highlight in ${item.colorKey}`}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              />
            );
          })}
        </View>

        <View style={styles.btnGroup}>
          {onPlayFromVerse ? (
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: palette.accentSubtle }]}
              onPress={() => onPlayFromVerse(selectedVerse.verse)}
              accessibilityRole="button"
              accessibilityLabel={`Listen from verse ${selectedVerse.verse}`}
            >
              <Volume2 size={18} color={palette.accent} />
            </TouchableOpacity>
          ) : null}

          {onOpenWordStudy ? (
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: palette.surface }]}
              onPress={onOpenWordStudy}
              accessibilityRole="button"
              accessibilityLabel="Word Study & Definitions"
            >
              <Sparkles size={18} color={palette.textPrimary} />
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: palette.surface }]}
            onPress={handleToggleBookmark}
            accessibilityRole="button"
            accessibilityLabel={existingBookmark ? 'Remove Bookmark' : 'Bookmark Verse'}
          >
            {existingBookmark ? (
              <BookmarkCheck size={18} color={palette.accent} />
            ) : (
              <Bookmark size={18} color={palette.textPrimary} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: palette.surface }]}
            onPress={handleCopy}
            accessibilityRole="button"
            accessibilityLabel="Copy Verse"
          >
            <Copy size={18} color={palette.textPrimary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: palette.surface }]}
            onPress={handleShare}
            accessibilityRole="button"
            accessibilityLabel="Share Verse"
          >
            <Share2 size={18} color={palette.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  colorPills: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  btnGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
