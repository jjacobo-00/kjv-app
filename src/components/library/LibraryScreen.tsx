import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Share, TextInput } from 'react-native';
import * as Haptics from 'expo-haptics';
import {
  Bookmark,
  Highlighter,
  Trash2,
  CloudCheck,
  Flame,
  BookOpen,
  PenTool,
  Share2,
  Sparkles,
  Link2,
  Edit3,
  Search,
  X,
} from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { syncEngine } from '../../services/syncEngine';
import { ActiveTab, BookmarkItem, DevotionItem, HighlightItem, ConnectedVerse } from '../../types';
import { Header } from '../common/Header';
import { DevotionModal } from '../reader/DevotionModal';

interface Props {
  onNavigateTab: (tab: ActiveTab) => void;
}

type LibrarySubTab = 'devotions' | 'bookmarks' | 'highlights' | 'streaks';

export const LibraryScreen: React.FC<Props> = ({ onNavigateTab }) => {
  const { palette } = useThemeStore();
  const { books, setBookAndChapter } = useReaderStore();
  const {
    devotions,
    bookmarks,
    highlights,
    readingStreak,
    deleteDevotion,
    removeBookmark,
    removeHighlight,
    syncPending,
  } = useUserDataStore();

  const [activeSubTab, setActiveSubTab] = useState<LibrarySubTab>('devotions');
  const [syncing, setSyncing] = useState(false);
  const [selectedColorFilter, setSelectedColorFilter] = useState<string | null>(null);
  const [editingDevotion, setEditingDevotion] = useState<DevotionItem | null>(null);
  const [devotionModalVisible, setDevotionModalVisible] = useState(false);
  const [devotionSearchQuery, setDevotionSearchQuery] = useState('');
  const [selectedDevotionTag, setSelectedDevotionTag] = useState<string | null>(null);

  const highlightsList: HighlightItem[] = Object.values(highlights);
  const filteredHighlights = selectedColorFilter
    ? highlightsList.filter((h) => h.color === selectedColorFilter)
    : highlightsList;

  const allUniqueDevotionTags = useMemo(() => {
    const set = new Set<string>();
    devotions.forEach((d) => d.tags?.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [devotions]);

  const filteredDevotions = useMemo(() => {
    return devotions.filter((d) => {
      const matchesTag = !selectedDevotionTag || (d.tags && d.tags.includes(selectedDevotionTag));
      if (!matchesTag) return false;
      if (!devotionSearchQuery.trim()) return true;
      const q = devotionSearchQuery.toLowerCase();
      return (
        `${d.bookName} ${d.chapter}:${d.verse}`.toLowerCase().includes(q) ||
        (d.title && d.title.toLowerCase().includes(q)) ||
        d.reflection.toLowerCase().includes(q) ||
        d.verseText.toLowerCase().includes(q)
      );
    });
  }, [devotions, devotionSearchQuery, selectedDevotionTag]);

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

  const handleShareDevotion = (item: DevotionItem) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}

    const titleLine = item.title ? `✨ ${item.title}\n\n` : '';
    
    let connectedSection = '';
    if (item.connectedVerses && item.connectedVerses.length > 0) {
      connectedSection =
        '\n\n🔗 Connected Scriptures:\n' +
        item.connectedVerses
          .map((cv) => `• ${cv.bookName} ${cv.chapter}:${cv.verse}${cv.text ? ` - "${cv.text}"` : ''}`)
          .join('\n');
    }

    const tagsSection = item.tags && item.tags.length > 0 ? `\n\n🏷️ ${item.tags.map((t) => `#${t}`).join(' ')}` : '';

    const formattedMessage =
      `📖 ${item.bookName} ${item.chapter}:${item.verse} (KJV)\n` +
      `"${item.verseText}"\n\n` +
      titleLine +
      `✍️ Reflection:\n${item.reflection}` +
      connectedSection +
      tagsSection +
      `\n\n— My King James Devotion`;

    Share.share({
      message: formattedMessage,
      title: item.title || `${item.bookName} ${item.chapter}:${item.verse} Devotion`,
    });
  };

  const handleDeleteDevotion = (item: DevotionItem) => {
    Alert.alert(
      'Delete Devotion',
      `Are you sure you want to delete your devotion on ${item.bookName} ${item.chapter}:${item.verse}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            try {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            } catch {}
            deleteDevotion(item.id);
          },
        },
      ]
    );
  };

  const formatDate = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Header title="Your Library" subtitle="Devotions, Bookmarks & Streaks" />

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
          onPress={() => setActiveSubTab('devotions')}
          style={[
            styles.subTabBtn,
            activeSubTab === 'devotions' ? { backgroundColor: palette.accent } : null,
          ]}
        >
          <PenTool
            size={14}
            color={activeSubTab === 'devotions' ? palette.accentForeground : palette.textSecondary}
          />
          <Text
            style={[
              styles.subTabText,
              { color: activeSubTab === 'devotions' ? palette.accentForeground : palette.textSecondary },
            ]}
          >
            Devotions ({devotions.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveSubTab('bookmarks')}
          style={[
            styles.subTabBtn,
            activeSubTab === 'bookmarks' ? { backgroundColor: palette.accent } : null,
          ]}
        >
          <Bookmark
            size={14}
            color={activeSubTab === 'bookmarks' ? palette.accentForeground : palette.textSecondary}
          />
          <Text
            style={[
              styles.subTabText,
              { color: activeSubTab === 'bookmarks' ? palette.accentForeground : palette.textSecondary },
            ]}
          >
            Saved ({bookmarks.length})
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
            size={14}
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
            size={14}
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

      {/* Devotions Tab Content */}
      {activeSubTab === 'devotions' ? (
        <View style={{ flex: 1 }}>
          {/* Devotions Search & Tag Filter Bar */}
          {devotions.length > 0 && (
            <View style={styles.devotionsSearchSection}>
              <View style={[styles.devotionSearchBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                <Search size={15} color={palette.textSecondary} style={{ marginRight: 8 }} />
                <TextInput
                  placeholder="Search devotions by keyword, topic, or scripture..."
                  placeholderTextColor={palette.textMuted}
                  value={devotionSearchQuery}
                  onChangeText={setDevotionSearchQuery}
                  style={[styles.devotionSearchInput, { color: palette.textPrimary }]}
                />
                {devotionSearchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setDevotionSearchQuery('')} style={{ padding: 4 }}>
                    <X size={14} color={palette.textMuted} />
                  </TouchableOpacity>
                )}
              </View>

              {allUniqueDevotionTags.length > 0 && (
                <View style={styles.devotionTagFilterRow}>
                  <TouchableOpacity
                    onPress={() => setSelectedDevotionTag(null)}
                    style={[
                      styles.devotionFilterChip,
                      !selectedDevotionTag ? { backgroundColor: palette.accent } : { backgroundColor: palette.surface, borderColor: palette.border, borderWidth: 1 },
                    ]}
                  >
                    <Text
                      style={[
                        styles.devotionFilterChipText,
                        { color: !selectedDevotionTag ? palette.accentForeground : palette.textSecondary },
                      ]}
                    >
                      All Tags
                    </Text>
                  </TouchableOpacity>

                  {allUniqueDevotionTags.map((tag: string) => {
                    const isSelected = selectedDevotionTag === tag;
                    return (
                      <TouchableOpacity
                        key={tag}
                        onPress={() => setSelectedDevotionTag(isSelected ? null : tag)}
                        style={[
                          styles.devotionFilterChip,
                          isSelected ? { backgroundColor: palette.accent } : { backgroundColor: palette.surface, borderColor: palette.border, borderWidth: 1 },
                        ]}
                      >
                        <Text
                          style={[
                            styles.devotionFilterChipText,
                            { color: isSelected ? palette.accentForeground : palette.textSecondary },
                          ]}
                        >
                          #{tag}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
            </View>
          )}

          <FlatList
            data={filteredDevotions}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <PenTool size={40} color={palette.textMuted} style={{ marginBottom: 12 }} />
                <Text style={[styles.emptyTitle, { color: palette.textPrimary }]}>
                  {devotionSearchQuery || selectedDevotionTag ? 'No Matching Devotions' : 'No Devotions Yet'}
                </Text>
                <Text style={[styles.emptySubtitle, { color: palette.textSecondary }]}>
                  {devotionSearchQuery || selectedDevotionTag
                    ? 'Try adjusting your search terms or clearing the selected tag filter.'
                    : 'Select any verse in the reader and tap "Devotion" to write personal reflections, prayers, and insights.'}
                </Text>
              </View>
            }
            renderItem={({ item }) => (
            <View
              style={[
                styles.devotionCard,
                {
                  backgroundColor: palette.card,
                  borderColor: palette.border,
                },
              ]}
            >
              {/* Card Header: Ref Badge + Date */}
              <View style={styles.devotionCardHeader}>
                <TouchableOpacity
                  onPress={() => handleJumpToVerse(item.bookId, item.bookName, item.chapter, item.verse)}
                  style={[styles.devotionRefBadge, { backgroundColor: palette.accentSubtle }]}
                >
                  <BookOpen size={13} color={palette.accent} style={{ marginRight: 4 }} />
                  <Text style={[styles.devotionRefText, { color: palette.accent }]}>
                    {item.bookName} {item.chapter}:{item.verse}
                  </Text>
                </TouchableOpacity>
                <Text style={[styles.devotionDate, { color: palette.textMuted }]}>
                  {formatDate(item.createdAt)}
                </Text>
              </View>

              {/* Title if set */}
              {item.title ? (
                <Text style={[styles.devotionTitle, { color: palette.textPrimary }]}>
                  {item.title}
                </Text>
              ) : null}

              {/* Scripture quote */}
              <Text style={[styles.devotionVerseText, { color: palette.textSecondary }]}>
                "{item.verseText}"
              </Text>

              {/* Reflection Body */}
              <View style={[styles.devotionReflectionBox, { backgroundColor: palette.surface, borderColor: palette.borderSubtle }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Sparkles size={12} color={palette.accent} style={{ marginRight: 4 }} />
                  <Text style={[styles.devotionSectionLabel, { color: palette.accent }]}>REFLECTION</Text>
                </View>
                <Text style={[styles.devotionReflectionText, { color: palette.textPrimary }]}>
                  {item.reflection}
                </Text>
              </View>

              {/* Connected Verses if present */}
              {item.connectedVerses && item.connectedVerses.length > 0 ? (
                <View style={styles.devotionConnectedBox}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                    <Link2 size={12} color={palette.accent} style={{ marginRight: 4 }} />
                    <Text style={[styles.devotionSectionLabel, { color: palette.accent }]}>CONNECTED VERSES</Text>
                  </View>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                    {item.connectedVerses.map((cv: ConnectedVerse, idx: number) => (
                      <TouchableOpacity
                        key={`${cv.bookId}_${cv.chapter}_${cv.verse}_${idx}`}
                        onPress={() => handleJumpToVerse(cv.bookId, cv.bookName, cv.chapter, cv.verse)}
                        style={[styles.connectedVersePill, { backgroundColor: palette.surface, borderColor: palette.border }]}
                      >
                        <BookOpen size={11} color={palette.accent} style={{ marginRight: 4 }} />
                        <Text style={[styles.connectedVersePillText, { color: palette.textPrimary }]}>
                          {cv.bookName} {cv.chapter}:{cv.verse}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ) : null}

              {/* Tags if set */}
              {item.tags && item.tags.length > 0 ? (
                <View style={styles.devotionTagsRow}>
                  {item.tags.map((t: string) => (
                    <View key={t} style={[styles.devotionTagPill, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                      <Text style={[styles.devotionTagText, { color: palette.textSecondary }]}>#{t}</Text>
                    </View>
                  ))}
                </View>
              ) : null}

              {/* Card Footer Action Bar */}
              <View style={[styles.devotionCardActions, { borderTopColor: palette.borderSubtle }]}>
                <TouchableOpacity
                  onPress={() => handleJumpToVerse(item.bookId, item.bookName, item.chapter, item.verse)}
                  style={[styles.devotionActionBtn, { backgroundColor: palette.accentSubtle }]}
                >
                  <BookOpen size={13} color={palette.accent} style={{ marginRight: 4 }} />
                  <Text style={[styles.devotionActionBtnText, { color: palette.accent }]}>Read Main Verse</Text>
                </TouchableOpacity>

                <View style={{ flexDirection: 'row', gap: 6 }}>
                  <TouchableOpacity
                    onPress={() => {
                      setEditingDevotion(item);
                      setDevotionModalVisible(true);
                    }}
                    style={[styles.devotionIconBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
                    accessibilityLabel="Edit devotion"
                  >
                    <Edit3 size={15} color={palette.textPrimary} />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleShareDevotion(item)}
                    style={[styles.devotionIconBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
                    accessibilityLabel="Share devotion"
                  >
                    <Share2 size={15} color={palette.textPrimary} />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleDeleteDevotion(item)}
                    style={[styles.devotionIconBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
                    accessibilityLabel="Delete devotion"
                  >
                    <Trash2 size={15} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
        </View>
      ) : null}

      {/* Editing Devotion Modal */}
      {editingDevotion && (
        <DevotionModal
          visible={devotionModalVisible}
          verse={{
            id: editingDevotion.verseId,
            bookId: editingDevotion.bookId,
            bookName: editingDevotion.bookName,
            chapter: editingDevotion.chapter,
            verse: editingDevotion.verse,
            text: editingDevotion.verseText,
          }}
          bookName={editingDevotion.bookName}
          books={books}
          existingDevotion={editingDevotion}
          onClose={() => {
            setDevotionModalVisible(false);
            setEditingDevotion(null);
          }}
          onSaved={() => {
            setDevotionModalVisible(false);
            setEditingDevotion(null);
          }}
          onDeleted={() => {
            setDevotionModalVisible(false);
            setEditingDevotion(null);
          }}
        />
      )}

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
  devotionCard: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
  },
  devotionCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  devotionRefBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  devotionRefText: {
    fontSize: 12,
    fontWeight: '800',
  },
  devotionDate: {
    fontSize: 11,
    fontWeight: '500',
  },
  devotionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  devotionVerseText: {
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 18,
    marginBottom: 10,
  },
  devotionReflectionBox: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  devotionSectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  devotionReflectionText: {
    fontSize: 13,
    lineHeight: 19,
  },
  devotionConnectedBox: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  connectedVersePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  connectedVersePillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  devotionTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  devotionTagPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
  },
  devotionTagText: {
    fontSize: 11,
  },
  devotionCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
  },
  devotionActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  devotionActionBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  devotionIconBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  devotionsSearchSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  devotionSearchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
  },
  devotionSearchInput: {
    flex: 1,
    fontSize: 13,
  },
  devotionTagFilterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  devotionFilterChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  devotionFilterChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
