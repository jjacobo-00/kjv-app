import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  X,
  Search,
  BookOpen,
  Sparkles,
  PenTool,
  Share2,
  Tag,
  Link2,
} from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { DevotionItem } from '../../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSelectDevotionPassage: (bookId: number, bookName: string, chapter: number, verse: number) => void;
}

export const DevotionsListModal: React.FC<Props> = ({
  visible,
  onClose,
  onSelectDevotionPassage,
}) => {
  const { palette } = useThemeStore();
  const { devotions } = useUserDataStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTagFilter, setSelectedTagFilter] = useState<string | null>(null);

  // Extract all unique tags used across devotions
  const allUniqueTags = useMemo(() => {
    const set = new Set<string>();
    devotions.forEach((d) => {
      if (d.tags) {
        d.tags.forEach((t) => set.add(t));
      }
    });
    return Array.from(set);
  }, [devotions]);

  // Filter devotions by search query and selected tag
  const filteredDevotions = useMemo(() => {
    return devotions.filter((d) => {
      const matchesTag = !selectedTagFilter || (d.tags && d.tags.includes(selectedTagFilter));
      if (!matchesTag) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const matchesRef = `${d.bookName} ${d.chapter}:${d.verse}`.toLowerCase().includes(q);
      const matchesTitle = d.title ? d.title.toLowerCase().includes(q) : false;
      const matchesReflection = d.reflection.toLowerCase().includes(q);
      const matchesVerse = d.verseText.toLowerCase().includes(q);
      const matchesConnected = d.connectedVerses?.some(
        (cv) => `${cv.bookName} ${cv.chapter}:${cv.verse}`.toLowerCase().includes(q) || (cv.text && cv.text.toLowerCase().includes(q))
      );

      return matchesRef || matchesTitle || matchesReflection || matchesVerse || matchesConnected;
    });
  }, [devotions, searchQuery, selectedTagFilter]);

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

  const formatDate = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]} edges={['top', 'bottom']}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: palette.border }]}>
          <View style={styles.headerTitleRow}>
            <PenTool size={18} color={palette.accent} style={{ marginRight: 8 }} />
            <Text style={[styles.headerTitle, { color: palette.textPrimary }]}>
              My Devotional Journal
            </Text>
            <View style={[styles.countBadge, { backgroundColor: palette.accentSubtle }]}>
              <Text style={[styles.countBadgeText, { color: palette.accent }]}>
                {devotions.length}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={onClose}
            style={[styles.closeBtn, { backgroundColor: palette.surface }]}
            accessibilityLabel="Close devotions list"
          >
            <X size={18} color={palette.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={[styles.searchBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Search size={16} color={palette.textSecondary} style={{ marginRight: 8 }} />
            <TextInput
              placeholder="Search by topic, keyword, or scripture reference..."
              placeholderTextColor={palette.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: palette.textPrimary }]}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} style={{ padding: 4 }}>
                <X size={14} color={palette.textMuted} />
              </TouchableOpacity>
            )}
          </View>

          {/* Tag Filter Chips */}
          {allUniqueTags.length > 0 && (
            <View style={styles.tagFilterRow}>
              <TouchableOpacity
                onPress={() => setSelectedTagFilter(null)}
                style={[
                  styles.filterChip,
                  !selectedTagFilter ? { backgroundColor: palette.accent } : { backgroundColor: palette.surface, borderColor: palette.border, borderWidth: 1 },
                ]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    { color: !selectedTagFilter ? palette.accentForeground : palette.textSecondary },
                  ]}
                >
                  All Tags
                </Text>
              </TouchableOpacity>

              {allUniqueTags.map((tag) => {
                const isSelected = selectedTagFilter === tag;
                return (
                  <TouchableOpacity
                    key={tag}
                    onPress={() => setSelectedTagFilter(isSelected ? null : tag)}
                    style={[
                      styles.filterChip,
                      isSelected ? { backgroundColor: palette.accent } : { backgroundColor: palette.surface, borderColor: palette.border, borderWidth: 1 },
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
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

        {/* Devotions List */}
        <FlatList
          data={filteredDevotions}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <PenTool size={48} color={palette.textMuted} style={{ marginBottom: 12 }} />
              <Text style={[styles.emptyTitle, { color: palette.textPrimary }]}>
                {searchQuery || selectedTagFilter ? 'No Matching Devotions' : 'No Devotions Yet'}
              </Text>
              <Text style={[styles.emptySubtitle, { color: palette.textSecondary }]}>
                {searchQuery || selectedTagFilter
                  ? 'Try searching with different keywords or clearing filters.'
                  : 'Tap any verse in the reader and select "Devotion" to record personal reflections and study notes.'}
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View
              style={[
                styles.card,
                {
                  backgroundColor: palette.card,
                  borderColor: palette.border,
                },
              ]}
            >
              {/* Card Header: Reference + Date */}
              <View style={styles.cardHeader}>
                <TouchableOpacity
                  onPress={() => {
                    try { Haptics.selectionAsync(); } catch {}
                    onSelectDevotionPassage(item.bookId, item.bookName, item.chapter, item.verse);
                    onClose();
                  }}
                  style={[styles.refBadge, { backgroundColor: palette.accentSubtle }]}
                >
                  <BookOpen size={13} color={palette.accent} style={{ marginRight: 4 }} />
                  <Text style={[styles.refText, { color: palette.accent }]}>
                    {item.bookName} {item.chapter}:{item.verse}
                  </Text>
                </TouchableOpacity>

                <Text style={[styles.dateText, { color: palette.textMuted }]}>
                  {formatDate(item.createdAt)}
                </Text>
              </View>

              {/* Title if set */}
              {item.title ? (
                <Text style={[styles.cardTitle, { color: palette.textPrimary }]}>
                  {item.title}
                </Text>
              ) : null}

              {/* Verse Scripture Excerpt */}
              <Text style={[styles.verseExcerpt, { color: palette.textSecondary }]}>
                "{item.verseText}"
              </Text>

              {/* Reflection Body */}
              <View style={[styles.reflectionBox, { backgroundColor: palette.surface, borderColor: palette.borderSubtle }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Sparkles size={12} color={palette.accent} style={{ marginRight: 4 }} />
                  <Text style={[styles.sectionLabel, { color: palette.accent }]}>REFLECTION</Text>
                </View>
                <Text style={[styles.reflectionText, { color: palette.textPrimary }]}>
                  {item.reflection}
                </Text>
              </View>

              {/* Connected Verses if present */}
              {item.connectedVerses && item.connectedVerses.length > 0 ? (
                <View style={styles.connectedBox}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                    <Link2 size={12} color={palette.accent} style={{ marginRight: 4 }} />
                    <Text style={[styles.sectionLabel, { color: palette.accent }]}>CONNECTED VERSES</Text>
                  </View>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                    {item.connectedVerses.map((cv, idx) => (
                      <TouchableOpacity
                        key={`${cv.bookId}_${cv.chapter}_${cv.verse}_${idx}`}
                        onPress={() => {
                          try { Haptics.selectionAsync(); } catch {}
                          onSelectDevotionPassage(cv.bookId, cv.bookName, cv.chapter, cv.verse);
                          onClose();
                        }}
                        style={[styles.connectedPill, { backgroundColor: palette.surface, borderColor: palette.border }]}
                      >
                        <BookOpen size={11} color={palette.accent} style={{ marginRight: 4 }} />
                        <Text style={[styles.connectedPillText, { color: palette.textPrimary }]}>
                          {cv.bookName} {cv.chapter}:{cv.verse}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ) : null}

              {/* Tags if set */}
              {item.tags && item.tags.length > 0 ? (
                <View style={styles.tagsRow}>
                  {item.tags.map((t) => (
                    <View key={t} style={[styles.tagPill, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                      <Text style={[styles.tagText, { color: palette.textSecondary }]}>#{t}</Text>
                    </View>
                  ))}
                </View>
              ) : null}

              {/* Card Footer Actions */}
              <View style={[styles.cardFooter, { borderTopColor: palette.borderSubtle }]}>
                <TouchableOpacity
                  onPress={() => {
                    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
                    onSelectDevotionPassage(item.bookId, item.bookName, item.chapter, item.verse);
                    onClose();
                  }}
                  style={[styles.readBtn, { backgroundColor: palette.accentSubtle }]}
                >
                  <BookOpen size={13} color={palette.accent} style={{ marginRight: 4 }} />
                  <Text style={[styles.readBtnText, { color: palette.accent }]}>Read in Bible</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleShareDevotion(item)}
                  style={[styles.shareBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
                  accessibilityLabel="Share devotion"
                >
                  <Share2 size={15} color={palette.textPrimary} style={{ marginRight: 4 }} />
                  <Text style={[styles.shareBtnText, { color: palette.textPrimary }]}>Share</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  countBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  countBadgeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
  },
  tagFilterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  filterChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingBottom: 36,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  refBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  refText: {
    fontSize: 12,
    fontWeight: '800',
  },
  dateText: {
    fontSize: 11,
    fontWeight: '500',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  verseExcerpt: {
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 18,
    marginBottom: 10,
  },
  reflectionBox: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  reflectionText: {
    fontSize: 13,
    lineHeight: 19,
  },
  connectedBox: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  connectedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  connectedPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  tagPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 11,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
  },
  readBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  readBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  shareBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
