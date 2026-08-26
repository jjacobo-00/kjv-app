import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, FlatList, TextInput, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSQLiteContext } from 'expo-sqlite';
import { X, Search, ChevronLeft, BookOpen, ExternalLink, PenTool } from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { Book, Testament } from '../../types';
import { getChapterVerseCount } from '../../db/sqlite';
import { parseScriptureReference } from '../../utils/referenceParser';

interface Props {
  visible: boolean;
  books: Book[];
  currentBookId: number;
  currentChapter: number;
  onSelectPassage: (bookId: number, bookName: string, chapter: number, verse?: number) => void;
  onClose: () => void;
}

type PickerFilter = Testament | 'DEVOTIONS';

export const BookPickerModal: React.FC<Props> = ({
  visible,
  books,
  currentBookId,
  currentChapter,
  onSelectPassage,
  onClose,
}) => {
  const db = useSQLiteContext();
  const { palette } = useThemeStore();
  const { devotions } = useUserDataStore();

  const [activeTestament, setActiveTestament] = useState<PickerFilter>('OT');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [verseCount, setVerseCount] = useState<number>(0);
  const [loadingVerses, setLoadingVerses] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Map devotions count per book
  const devotionsCountByBook = useMemo(() => {
    const map: Record<number, number> = {};
    devotions.forEach((d) => {
      map[d.bookId] = (map[d.bookId] || 0) + 1;
    });
    return map;
  }, [devotions]);

  // Map devotions count per chapter for current selected book
  const devotionsCountByChapter = useMemo(() => {
    if (!selectedBook) return {};
    const map: Record<number, number> = {};
    devotions
      .filter((d) => d.bookId === selectedBook.id)
      .forEach((d) => {
        map[d.chapter] = (map[d.chapter] || 0) + 1;
      });
    return map;
  }, [devotions, selectedBook]);

  // Sync initial book and testament with current book when opened
  useEffect(() => {
    if (visible) {
      const active = books.find((b) => b.id === currentBookId) || books[0];
      if (active) {
        setSelectedBook(active);
        setActiveTestament(active.testament);
      }
      setSelectedChapter(null);
      setVerseCount(0);
      setSearchQuery('');
    }
  }, [visible, currentBookId, books]);

  const currentSelected = selectedBook || books.find((b) => b.id === currentBookId) || books[0];

  // Fetch verse count when a chapter is clicked
  const handleSelectChapter = async (chapter: number) => {
    if (!currentSelected) return;
    setSelectedChapter(chapter);
    setLoadingVerses(true);
    try {
      const count = await getChapterVerseCount(db, currentSelected.id, chapter);
      setVerseCount(count || 1);
    } catch (err) {
      console.warn('Failed to load verse count:', err);
      setVerseCount(50); // fallback
    } finally {
      setLoadingVerses(false);
    }
  };

  const handleBookChange = (book: Book) => {
    setSelectedBook(book);
    setSelectedChapter(null);
    setVerseCount(0);
  };

  const filteredBooks = books.filter((b) => {
    const matchesFilter =
      activeTestament === 'DEVOTIONS'
        ? (devotionsCountByBook[b.id] || 0) > 0
        : b.testament === activeTestament;

    const matchesSearch =
      searchQuery.trim().length === 0 ||
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.abbreviation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const chaptersArray = Array.from({ length: currentSelected?.totalChapters || 1 }, (_, i) => i + 1);
  const versesArray = Array.from({ length: verseCount }, (_, i) => i + 1);

  // Check if search query matches a full scripture reference (e.g. "Ps 119:105", "John 3:16")
  const parsedRef = searchQuery.trim().length >= 2 ? parseScriptureReference(searchQuery, books) : null;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]} edges={['top', 'bottom']}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: palette.border }]}>
          <Text style={[styles.title, { color: palette.textPrimary }]}>Choose Passage</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close book picker">
            <X size={22} color={palette.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Testament Switcher */}
        <View style={[styles.segmentContainer, { backgroundColor: palette.surface }]}>
          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeTestament === 'OT' ? { backgroundColor: palette.accent } : null,
            ]}
            onPress={() => {
              setActiveTestament('OT');
              const firstOt = books.find((b) => b.testament === 'OT');
              if (firstOt) handleBookChange(firstOt);
            }}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeTestament === 'OT' ? palette.accentForeground : palette.textSecondary },
              ]}
            >
              OT (39)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeTestament === 'NT' ? { backgroundColor: palette.accent } : null,
            ]}
            onPress={() => {
              setActiveTestament('NT');
              const firstNt = books.find((b) => b.testament === 'NT');
              if (firstNt) handleBookChange(firstNt);
            }}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeTestament === 'NT' ? palette.accentForeground : palette.textSecondary },
              ]}
            >
              NT (27)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeTestament === 'DEVOTIONS' ? { backgroundColor: palette.accent } : null,
            ]}
            onPress={() => {
              setActiveTestament('DEVOTIONS');
              const firstDevotionBook = books.find((b) => (devotionsCountByBook[b.id] || 0) > 0);
              if (firstDevotionBook) handleBookChange(firstDevotionBook);
            }}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeTestament === 'DEVOTIONS' ? palette.accentForeground : palette.textSecondary },
              ]}
            >
              Devotions ({devotions.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search Input */}
        <View style={[styles.searchBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Search size={18} color={palette.textSecondary} style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Search book or reference (e.g. 'Ps 119:105')..."
            placeholderTextColor={palette.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[styles.searchInput, { color: palette.textPrimary }]}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={{ padding: 4 }}>
              <X size={16} color={palette.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Smart Reference Shortcut Banner if typed */}
        {parsedRef && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              onSelectPassage(
                parsedRef.book.id,
                parsedRef.book.name,
                parsedRef.chapter,
                parsedRef.verse || 1
              );
              onClose();
            }}
            style={[
              styles.quickJumpBanner,
              { backgroundColor: palette.accentSubtle, borderColor: palette.accent },
            ]}
          >
            <View style={[styles.quickJumpIcon, { backgroundColor: palette.accent }]}>
              {parsedRef.verse ? (
                <ExternalLink size={16} color={palette.accentForeground} />
              ) : (
                <BookOpen size={16} color={palette.accentForeground} />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.quickJumpTitle, { color: palette.accent }]}>
                Jump directly to {parsedRef.book.name} {parsedRef.chapter}
                {parsedRef.verse ? `:${parsedRef.verse}` : ''}
              </Text>
              <Text style={[styles.quickJumpSubtitle, { color: palette.textSecondary }]}>
                Tap to open scripture passage
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Two-Column Selector: Books List & (Chapter / Verse Grid) */}
        <View style={styles.contentRow}>
          {/* Books List */}
          <View style={[styles.booksColumn, { borderRightColor: palette.border }]}>
            <FlatList
              keyboardShouldPersistTaps="handled"
              data={filteredBooks}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                const isItemActive = currentSelected?.id === item.id;
                const bookDevotionsCount = devotionsCountByBook[item.id] || 0;
                return (
                  <TouchableOpacity
                    onPress={() => handleBookChange(item)}
                    style={[
                      styles.bookItem,
                      isItemActive
                        ? { backgroundColor: palette.accentSubtle, borderLeftColor: palette.accent, borderLeftWidth: 3 }
                        : null,
                    ]}
                  >
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          styles.bookName,
                          {
                            color: isItemActive ? palette.accent : palette.textPrimary,
                            fontWeight: isItemActive ? '700' : '500',
                          },
                        ]}
                        numberOfLines={1}
                      >
                        {item.name}
                      </Text>
                      <Text style={[styles.genreText, { color: palette.textMuted }]}>{item.genre}</Text>
                    </View>

                    {bookDevotionsCount > 0 && (
                      <View style={[styles.devotionBadge, { backgroundColor: palette.accentSubtle }]}>
                        <PenTool size={10} color={palette.accent} style={{ marginRight: 3 }} />
                        <Text style={[styles.devotionBadgeText, { color: palette.accent }]}>
                          {bookDevotionsCount}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          {/* Right Column: Chapters or Verses Drill-Down */}
          <View style={styles.rightColumn}>
            {selectedChapter !== null ? (
              // STEP 3: Verse Selection Grid
              <View style={{ flex: 1 }}>
                {/* Verse View Header with Back button */}
                <View style={styles.verseHeaderRow}>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedChapter(null);
                      setVerseCount(0);
                    }}
                    style={[styles.backToChaptersBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
                    accessibilityRole="button"
                    accessibilityLabel="Back to Chapters"
                  >
                    <ChevronLeft size={16} color={palette.textPrimary} />
                    <Text style={[styles.backToChaptersText, { color: palette.textPrimary }]}>
                      Chapters
                    </Text>
                  </TouchableOpacity>
                  <Text style={[styles.activeSectionTitle, { color: palette.textPrimary }]} numberOfLines={1}>
                    {currentSelected?.name} {selectedChapter}
                  </Text>
                </View>

                {loadingVerses ? (
                  <View style={styles.subLoadingContainer}>
                    <ActivityIndicator size="small" color={palette.accent} />
                    <Text style={[styles.subLoadingText, { color: palette.textSecondary }]}>Loading verses...</Text>
                  </View>
                ) : (
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.gridContainer}
                    keyboardShouldPersistTaps="handled"
                  >
                    {/* Read Entire Chapter Shortcut Button */}
                    <TouchableOpacity
                      onPress={() => {
                        if (currentSelected && selectedChapter) {
                          onSelectPassage(currentSelected.id, currentSelected.name, selectedChapter, 1);
                          onClose();
                        }
                      }}
                      style={[styles.allChapterBtn, { backgroundColor: palette.accentSubtle, borderColor: palette.accent }]}
                      accessibilityRole="button"
                      accessibilityLabel={`Read entire chapter ${selectedChapter}`}
                    >
                      <BookOpen size={14} color={palette.accent} style={{ marginRight: 6 }} />
                      <Text style={[styles.allChapterText, { color: palette.accent }]}>
                        Read Entire Chapter {selectedChapter}
                      </Text>
                    </TouchableOpacity>

                    {/* Verses Grid */}
                    <Text style={[styles.verseSubHeader, { color: palette.textSecondary }]}>
                      Or select specific verse:
                    </Text>
                    <View style={styles.squaresGrid}>
                      {versesArray.map((v) => {
                        return (
                          <TouchableOpacity
                            key={v}
                            onPress={() => {
                              if (currentSelected && selectedChapter) {
                                onSelectPassage(currentSelected.id, currentSelected.name, selectedChapter, v);
                                onClose();
                              }
                            }}
                            style={[
                              styles.squareItem,
                              {
                                backgroundColor: palette.surface,
                                borderColor: palette.border,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.squareNumber,
                                {
                                  color: palette.textPrimary,
                                  fontWeight: '600',
                                },
                              ]}
                            >
                              {v}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </ScrollView>
                )}
              </View>
            ) : (
              // STEP 2: Chapters Grid
              <View style={{ flex: 1 }}>
                <Text style={[styles.chapterHeader, { color: palette.textSecondary }]}>
                  {currentSelected?.name} Chapters
                </Text>

                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.gridContainer}
                  keyboardShouldPersistTaps="handled"
                >
                  <View style={styles.squaresGrid}>
                    {chaptersArray.map((ch) => {
                      const isCurrent =
                        currentSelected?.id === currentBookId && ch === currentChapter;
                      const chapterDevotionsCount = devotionsCountByChapter[ch] || 0;
                      return (
                        <TouchableOpacity
                          key={ch}
                          onPress={() => handleSelectChapter(ch)}
                          style={[
                            styles.squareItem,
                            {
                              backgroundColor: isCurrent ? palette.accent : palette.surface,
                              borderColor: isCurrent ? palette.accent : palette.border,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.squareNumber,
                              {
                                color: isCurrent ? palette.accentForeground : palette.textPrimary,
                                fontWeight: '700',
                              },
                            ]}
                          >
                            {ch}
                          </Text>
                          {chapterDevotionsCount > 0 && (
                            <View
                              style={[
                                styles.chapterDevotionIndicator,
                                { backgroundColor: isCurrent ? palette.accentForeground : palette.accent },
                              ]}
                            />
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </ScrollView>
              </View>
            )}
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 6,
  },
  segmentContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 10,
    padding: 3,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 10,
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  quickJumpBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    gap: 10,
  },
  quickJumpIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickJumpTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  quickJumpSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  contentRow: {
    flex: 1,
    flexDirection: 'row',
  },
  booksColumn: {
    width: '42%',
    borderRightWidth: 1,
  },
  bookItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  bookName: {
    fontSize: 14,
  },
  genreText: {
    fontSize: 11,
    marginTop: 2,
  },
  devotionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 4,
  },
  devotionBadgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  rightColumn: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  chapterHeader: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  verseHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  backToChaptersBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    gap: 2,
  },
  backToChaptersText: {
    fontSize: 12,
    fontWeight: '600',
  },
  activeSectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  allChapterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
  },
  allChapterText: {
    fontSize: 13,
    fontWeight: '700',
  },
  verseSubHeader: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  gridContainer: {
    paddingBottom: 32,
  },
  squaresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  squareItem: {
    position: 'relative',
    width: 42,
    height: 42,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  squareNumber: {
    fontSize: 14,
  },
  chapterDevotionIndicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  subLoadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    gap: 8,
  },
  subLoadingText: {
    fontSize: 13,
  },
});
