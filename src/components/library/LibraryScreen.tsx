import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Bookmark, Highlighter, Trash2, Cloud, CloudCheck, Flame, BookOpen } from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { syncEngine } from '../../services/syncEngine';
import { ActiveTab, BookmarkItem, HighlightItem } from '../../types';
import { Header } from '../common/Header';

interface Props {
  onNavigateTab: (tab: ActiveTab) => void;
}

type LibrarySubTab = 'bookmarks' | 'highlights' | 'streaks';

export const LibraryScreen: React.FC<Props> = ({ onNavigateTab }) => {
  const { palette } = useThemeStore();
  const { setBookAndChapter } = useReaderStore();
  const {
    bookmarks,
    highlights,
    readingStreak,
    removeBookmark,
    removeHighlight,
    syncPending,
  } = useUserDataStore();

  const [activeSubTab, setActiveSubTab] = useState<LibrarySubTab>('bookmarks');
  const [syncing, setSyncing] = useState(false);
  const [selectedColorFilter, setSelectedColorFilter] = useState<string | null>(null);

  const highlightsList: HighlightItem[] = Object.values(highlights);
  const filteredHighlights = selectedColorFilter
    ? highlightsList.filter((h) => h.color === selectedColorFilter)
    : highlightsList;

  const handleManualSync = async () => {
    setSyncing(true);
    try {
      const res = await syncEngine.syncWithCloud(
        'user_local_offline',
        highlights,
        bookmarks,
        readingStreak
      );
      Alert.alert('Cloud Sync Status', res.message);
    } catch (err) {
      Alert.alert('Sync Info', 'App is in offline-first mode.');
    } finally {
      setSyncing(false);
    }
  };

  const handleJumpToVerse = (bookId: number, bookName: string, chapter: number, verse: number) => {
    setBookAndChapter(bookId, bookName, chapter, verse);
    onNavigateTab('read');
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Header title="Your Library" subtitle="Bookmarks, Highlights & Streaks" />

      {/* Sync Status Banner */}
      <View style={[styles.syncBanner, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <View style={styles.syncLeft}>
          <CloudCheck size={18} color={palette.accent} />
          <Text style={[styles.syncText, { color: palette.textSecondary }]}>
            100% Offline Active • Ready for Neon Sync
          </Text>
        </View>
        <TouchableOpacity
          onPress={handleManualSync}
          disabled={syncing}
          style={[styles.syncBtn, { backgroundColor: palette.accentSubtle }]}
        >
          <Text style={[styles.syncBtnText, { color: palette.accent }]}>
            {syncing ? 'Syncing...' : 'Sync Now'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sub Tab Navigation */}
      <View style={[styles.subTabRow, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <TouchableOpacity
          onPress={() => setActiveSubTab('bookmarks')}
          style={[
            styles.subTabBtn,
            activeSubTab === 'bookmarks' ? { backgroundColor: palette.accent } : null,
          ]}
        >
          <Bookmark
            size={16}
            color={activeSubTab === 'bookmarks' ? palette.accentForeground : palette.textSecondary}
          />
          <Text
            style={[
              styles.subTabText,
              { color: activeSubTab === 'bookmarks' ? palette.accentForeground : palette.textSecondary },
            ]}
          >
            Bookmarks ({bookmarks.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveSubTab('highlights')}
          style={[
            styles.subTabBtn,
            activeSubTab === 'highlights' ? { backgroundColor: palette.accent } : null,
          ]}
        >
          <Highlighter
            size={16}
            color={activeSubTab === 'highlights' ? palette.accentForeground : palette.textSecondary}
          />
          <Text
            style={[
              styles.subTabText,
              { color: activeSubTab === 'highlights' ? palette.accentForeground : palette.textSecondary },
            ]}
          >
            Highlights ({highlightsList.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveSubTab('streaks')}
          style={[
            styles.subTabBtn,
            activeSubTab === 'streaks' ? { backgroundColor: palette.accent } : null,
          ]}
        >
          <Flame
            size={16}
            color={activeSubTab === 'streaks' ? palette.accentForeground : palette.textSecondary}
          />
          <Text
            style={[
              styles.subTabText,
              { color: activeSubTab === 'streaks' ? palette.accentForeground : palette.textSecondary },
            ]}
          >
            Streaks
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bookmarks Tab Content */}
      {activeSubTab === 'bookmarks' ? (
        <FlatList
          data={bookmarks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Bookmark size={40} color={palette.textMuted} style={{ marginBottom: 12 }} />
              <Text style={[styles.emptyTitle, { color: palette.textPrimary }]}>No Bookmarks Saved</Text>
              <Text style={[styles.emptySubtitle, { color: palette.textSecondary }]}>
                Tap any verse in the reader to save it to your bookmarks.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemCard,
                {
                  backgroundColor: palette.card,
                  borderColor: palette.border,
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => handleJumpToVerse(item.bookId, item.bookName, item.chapter, item.verse)}
                style={styles.itemContent}
              >
                <Text style={[styles.itemRef, { color: palette.accent }]}>
                  {item.bookName} {item.chapter}:{item.verse}
                </Text>
                <Text style={[styles.itemText, { color: palette.textPrimary }]}>{item.text}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => removeBookmark(item.id)}
                style={styles.deleteBtn}
                accessibilityLabel="Delete bookmark"
              >
                <Trash2 size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
          )}
        />
      ) : null}

      {/* Highlights Tab Content */}
      {activeSubTab === 'highlights' ? (
        <View style={{ flex: 1 }}>
          {/* Color Filter Chips */}
          <View style={styles.filterRow}>
            <TouchableOpacity
              onPress={() => setSelectedColorFilter(null)}
              style={[
                styles.filterChip,
                !selectedColorFilter ? { backgroundColor: palette.accent } : { backgroundColor: palette.surface },
              ]}
            >
              <Text
                style={[
                  styles.filterChipText,
                  { color: !selectedColorFilter ? palette.accentForeground : palette.textSecondary },
                ]}
              >
                All Colors
              </Text>
            </TouchableOpacity>

            {(['yellow', 'green', 'blue', 'pink', 'purple'] as const).map((colorKey) => (
              <TouchableOpacity
                key={colorKey}
                onPress={() => setSelectedColorFilter(colorKey)}
                style={[
                  styles.filterColorCircle,
                  { backgroundColor: palette.highlightColors[colorKey] },
                  selectedColorFilter === colorKey ? { borderWidth: 2, borderColor: palette.textPrimary } : null,
                ]}
              />
            ))}
          </View>

          <FlatList
            data={filteredHighlights}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Highlighter size={40} color={palette.textMuted} style={{ marginBottom: 12 }} />
                <Text style={[styles.emptyTitle, { color: palette.textPrimary }]}>No Highlights</Text>
                <Text style={[styles.emptySubtitle, { color: palette.textSecondary }]}>
                  Select a verse in the reader and pick a color to highlight it.
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <View
                style={[
                  styles.itemCard,
                  {
                    backgroundColor: palette.highlightColors[item.color] || palette.card,
                    borderColor: palette.border,
                  },
                ]}
              >
                <TouchableOpacity
                  onPress={() => handleJumpToVerse(item.bookId, item.bookName, item.chapter, item.verse)}
                  style={styles.itemContent}
                >
                  <Text style={[styles.itemRef, { color: palette.textPrimary }]}>
                    {item.bookName} {item.chapter}:{item.verse}
                  </Text>
                  <Text style={[styles.itemText, { color: palette.textPrimary }]}>{item.text}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => removeHighlight(item.verseId)}
                  style={styles.deleteBtn}
                  accessibilityLabel="Remove highlight"
                >
                  <Trash2 size={18} color="#DC2626" />
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      ) : null}

      {/* Streaks & Stats Content */}
      {activeSubTab === 'streaks' ? (
        <View style={styles.streaksContainer}>
          <View
            style={[
              styles.streakHeroCard,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}
          >
            <Flame size={48} color="#EF4444" />
            <Text style={[styles.streakHeroNumber, { color: palette.textPrimary }]}>
              {readingStreak.currentStreak} Days
            </Text>
            <Text style={[styles.streakHeroLabel, { color: palette.textSecondary }]}>
              Current Daily Reading Streak
            </Text>
          </View>

          <View style={styles.statsGrid}>
            <View style={[styles.statBox, { backgroundColor: palette.card, borderColor: palette.border }]}>
              <Text style={[styles.statBoxNum, { color: palette.accent }]}>{readingStreak.bestStreak}</Text>
              <Text style={[styles.statBoxLabel, { color: palette.textSecondary }]}>Best Streak (Days)</Text>
            </View>

            <View style={[styles.statBox, { backgroundColor: palette.card, borderColor: palette.border }]}>
              <Text style={[styles.statBoxNum, { color: palette.accent }]}>{readingStreak.totalChaptersRead}</Text>
              <Text style={[styles.statBoxLabel, { color: palette.textSecondary }]}>Chapters Read</Text>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  syncBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  syncLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  syncText: {
    fontSize: 12,
    fontWeight: '600',
  },
  syncBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  syncBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  subTabRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
  },
  subTabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  subTabText: {
    fontSize: 12,
    fontWeight: '700',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
    gap: 10,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  filterColorCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  itemCard: {
    width: '100%',
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  itemContent: {
    flex: 1,
  },
  itemRef: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  itemText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'serif',
  },
  deleteBtn: {
    padding: 8,
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 48,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  emptySubtitle: {
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  streaksContainer: {
    padding: 16,
  },
  streakHeroCard: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 16,
  },
  streakHeroNumber: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 10,
  },
  streakHeroLabel: {
    fontSize: 13,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
  },
  statBoxNum: {
    fontSize: 22,
    fontWeight: '800',
  },
  statBoxLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});
