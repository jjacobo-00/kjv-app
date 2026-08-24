import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ActivityIndicator, Keyboard, ScrollView } from 'react-native';
import { Search, X, Compass, ExternalLink, ArrowRight, BookOpen, Sparkles, Filter, BookText, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';
import { getBooks, getChapterVerses, getTopics, getTopicVerses, searchFTS } from '../../db/sqlite';
import { findRecommendedBooks, parseScriptureReference } from '../../utils/referenceParser';
import { ActiveTab, Book, SearchResult, Topic, TopicVerseReference, Verse } from '../../types';
import { Header } from '../common/Header';

interface Props {
  onNavigateTab: (tab: ActiveTab) => void;
  initialTopic?: Topic | null;
  initialQuery?: string | null;
  onClearInitialTopic?: () => void;
  onClearInitialQuery?: () => void;
}

export const SearchScreen: React.FC<Props> = ({
  onNavigateTab,
  initialTopic,
  initialQuery,
  onClearInitialTopic,
  onClearInitialQuery,
}) => {
  const db = useSQLiteContext();
  const { palette } = useThemeStore();
  const { setBookAndChapter } = useReaderStore();

  const [query, setQuery] = useState(initialQuery || '');
  const [books, setBooks] = useState<Book[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTopic, setActiveTopic] = useState<Topic | null>(initialTopic || null);
  const [topicVerses, setTopicVerses] = useState<TopicVerseReference[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [bookVerses, setBookVerses] = useState<Verse[]>([]);
  const [selectedBookChapter, setSelectedBookChapter] = useState(1);
  const [selectedBookOverride, setSelectedBookOverride] = useState<Book | null>(null);
  const [showKeywordFallback, setShowKeywordFallback] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchOffset, setSearchOffset] = useState(0);

  const bookVersesFlatListRef = useRef<FlatList>(null);

  useEffect(() => {
    getBooks(db).then(setBooks).catch(console.error);
    getTopics(db).then(setTopics).catch(console.error);
  }, []);

  // Handle incoming initial search query (e.g. from "Find in Bible" word study action)
  useEffect(() => {
    if (initialQuery && initialQuery.trim().length > 0) {
      setQuery(initialQuery);
      setActiveTopic(null);
      setSelectedBookOverride(null);
    }
  }, [initialQuery]);

  // Handle incoming initial topic from HomeScreen or navigation
  useEffect(() => {
    if (initialTopic) {
      setActiveTopic(initialTopic);
      setQuery('');
      setSelectedBookOverride(null);
      setLoading(true);
      getTopicVerses(db, initialTopic.id)
        .then((verses) => {
          setTopicVerses(verses);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Error fetching initial topic verses:', err);
          setLoading(false);
        });
    }
  }, [initialTopic]);

  // Recommended books matching query (works even for single letters like "R", "H", "J", "cor")
  const matchingBooks = useMemo(() => {
    if (query.trim().length === 0) return [];
    return findRecommendedBooks(query, books).slice(0, 8);
  }, [query, books]);

  // Check if query is a scripture reference like "Hebrew 3:", "cor 13", "Rom 8:28"
  const parsedRef = useMemo(() => {
    if (query.trim().length === 0) return null;
    return parseScriptureReference(query, books);
  }, [query, books]);

  // Effective book to display in smart preview
  const activeBook = selectedBookOverride || parsedRef?.book || (matchingBooks.length > 0 ? matchingBooks[0] : null);

  // Whenever activeBook or chapter changes, load verses
  useEffect(() => {
    if (activeBook && query.trim().length > 0) {
      const targetChapter = parsedRef && !selectedBookOverride ? (!parsedRef.isBookOnly ? parsedRef.chapter : 1) : selectedBookChapter;
      setSelectedBookChapter(targetChapter);
      setLoading(true);
      getChapterVerses(db, activeBook.id, targetChapter)
        .then((vList) => {
          setBookVerses(vList);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Error loading book verses in search:', err);
          setLoading(false);
        });
    } else {
      setBookVerses([]);
    }
  }, [activeBook?.id, parsedRef?.chapter, parsedRef?.isBookOnly, selectedBookOverride]);

  // Auto-scroll chapter preview to targeted verse when reference with verse is searched (e.g. "cor 2:8")
  useEffect(() => {
    if (parsedRef?.verse && bookVerses.length > 0) {
      const vIdx = bookVerses.findIndex((v) => v.verse === parsedRef.verse);
      if (vIdx !== -1) {
        const timer = setTimeout(() => {
          try {
            bookVersesFlatListRef.current?.scrollToIndex({
              index: vIdx,
              animated: true,
              viewPosition: 0.25,
            });
          } catch {
            // Layout measurement fallback
          }
        }, 120);
        return () => clearTimeout(timer);
      }
    }
  }, [parsedRef?.verse, bookVerses]);

  const searchRequestIdRef = useRef(0);
  const [searchTestament, setSearchTestament] = useState<'ALL' | 'OT' | 'NT'>('ALL');

  const performSearch = useCallback(
    async (text: string, offset: number = 0, isAppend: boolean = false, testamentScope: 'ALL' | 'OT' | 'NT' = searchTestament) => {
      if (!text || text.trim().length < 2) {
        setSearchResults([]);
        return;
      }
      const requestId = ++searchRequestIdRef.current;
      setLoading(true);
      try {
        const results = await searchFTS(
          db,
          text,
          testamentScope === 'ALL' ? undefined : testamentScope,
          40,
          offset
        );
        if (searchRequestIdRef.current === requestId) {
          if (isAppend) {
            setSearchResults((prev) => [...prev, ...results]);
          } else {
            setSearchResults(results);
          }
        }
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        if (searchRequestIdRef.current === requestId) {
          setLoading(false);
        }
      }
    },
    [db, searchTestament]
  );

  // Debounced search for keyword queries
  useEffect(() => {
    const handler = setTimeout(() => {
      if (query.trim().length >= 2) {
        if (!activeBook || showKeywordFallback) {
          setSearchOffset(0);
          performSearch(query, 0, false, searchTestament);
        }
      } else {
        setSearchResults([]);
      }
    }, 200);

    return () => clearTimeout(handler);
  }, [query, activeBook, showKeywordFallback, searchTestament, performSearch]);

  const handleSelectTopic = async (topic: Topic) => {
    setActiveTopic(topic);
    if (onClearInitialTopic) onClearInitialTopic();
    setLoading(true);
    try {
      const verses = await getTopicVerses(db, topic.id);
      setTopicVerses(verses);
    } catch (err) {
      console.error('Error fetching topic verses:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleJumpToScripture = (bookId: number, bookName: string, chapter: number, verse: number = 1) => {
    Keyboard.dismiss();
    setBookAndChapter(bookId, bookName, chapter, verse);
    onNavigateTab('read');
  };

  const handleChangeBookChapter = async (bookId: number, chapterNum: number) => {
    setSelectedBookChapter(chapterNum);
    setLoading(true);
    try {
      const vList = await getChapterVerses(db, bookId, chapterNum);
      setBookVerses(vList);
    } catch (err) {
      console.error('Error switching search chapter:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Header title="Search Scripture" subtitle="FTS5, References & Topics" />

      {/* Search Input Bar */}
      <View style={[styles.searchBarContainer, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <Search size={20} color={palette.textSecondary} style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Search books (e.g. 'R', 'cor'), reference or words..."
          placeholderTextColor={palette.textMuted}
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setSelectedBookOverride(null);
            setShowKeywordFallback(false);
            if (activeTopic && text.length > 0) {
              setActiveTopic(null);
              if (onClearInitialTopic) onClearInitialTopic();
            }
          }}
          style={[styles.searchInput, { color: palette.textPrimary }]}
          autoCorrect={false}
        />
        {query.length > 0 ? (
          <TouchableOpacity
            onPress={() => {
              setQuery('');
              setSearchResults([]);
              setBookVerses([]);
              setSelectedBookOverride(null);
              setShowKeywordFallback(false);
            }}
            style={styles.clearBtn}
            accessibilityRole="button"
            accessibilityLabel="Clear search text"
          >
            <X size={18} color={palette.textSecondary} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Multiple Matching Books Carousel (e.g. typing "R" -> Romans, Revelation, Ruth) */}
      {matchingBooks.length > 1 ? (
        <View style={styles.matchingBooksSection}>
          <Text style={[styles.matchingBooksLabel, { color: palette.textSecondary }]}>
            Matching Books ({matchingBooks.length}):
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.matchingBooksScroll}
          >
            {matchingBooks.map((b) => {
              const isSelected = activeBook?.id === b.id;
              return (
                <TouchableOpacity
                  key={b.id}
                  onPress={() => {
                    setSelectedBookOverride(b);
                    setSelectedBookChapter(1);
                    setShowKeywordFallback(false);
                  }}
                  style={[
                    styles.matchingBookChip,
                    {
                      backgroundColor: isSelected ? palette.accent : palette.surface,
                      borderColor: isSelected ? palette.accent : palette.border,
                    },
                  ]}
                >
                  <BookText size={14} color={isSelected ? palette.accentForeground : palette.textPrimary} style={{ marginRight: 4 }} />
                  <Text
                    style={[
                      styles.matchingBookChipText,
                      { color: isSelected ? palette.accentForeground : palette.textPrimary },
                    ]}
                  >
                    {b.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      {/* Smart Reference & Book Jumper Header Card */}
      {activeBook && query.trim().length > 0 ? (
        <View style={styles.bookMatchContainer}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              handleJumpToScripture(
                activeBook.id,
                activeBook.name,
                selectedBookChapter,
                parsedRef?.verse || 1
              )
            }
            style={[
              styles.referenceJumpCard,
              {
                backgroundColor: palette.accentSubtle,
                borderColor: palette.accent,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Jump to ${activeBook.name} chapter ${selectedBookChapter}`}
          >
            <View style={styles.refJumpLeft}>
              <View style={[styles.refIconBadge, { backgroundColor: palette.accent }]}>
                {parsedRef?.verse ? (
                  <ExternalLink size={16} color={palette.accentForeground} />
                ) : (
                  <BookOpen size={16} color={palette.accentForeground} />
                )}
              </View>
              <View>
                <Text style={[styles.refJumpText, { color: palette.accent }]}>
                  {parsedRef?.verse
                    ? `Jump to ${activeBook.name} ${selectedBookChapter}:${parsedRef.verse}`
                    : `Open ${activeBook.name} (Chapter ${selectedBookChapter})`}
                </Text>
                <Text style={[styles.refJumpSub, { color: palette.textSecondary }]}>
                  {parsedRef?.verse
                    ? `Tap to read verse in context`
                    : `Chapter ${selectedBookChapter} of ${activeBook.totalChapters} in King James Version`}
                </Text>
              </View>
            </View>
            <ArrowRight size={18} color={palette.accent} />
          </TouchableOpacity>

          {/* Quick Chapter Chips for the matched book */}
          {activeBook.totalChapters > 1 ? (
            <View style={styles.chapterChipsWrapper}>
              <Text style={[styles.chapterChipsLabel, { color: palette.textSecondary }]}>
                Select Chapter in {activeBook.name}:
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chapterChipsScroll}
              >
                {Array.from({ length: activeBook.totalChapters }, (_, i) => i + 1).map((chNum) => {
                  const isCurrent = selectedBookChapter === chNum;
                  return (
                    <TouchableOpacity
                      key={chNum}
                      onPress={() => handleChangeBookChapter(activeBook.id, chNum)}
                      style={[
                        styles.chChip,
                        {
                          backgroundColor: isCurrent ? palette.accent : palette.surface,
                          borderColor: isCurrent ? palette.accent : palette.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.chChipText,
                          { color: isCurrent ? palette.accentForeground : palette.textPrimary },
                        ]}
                      >
                        Ch {chNum}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          ) : null}

          {/* Toggle between Book verses and keyword results */}
          {query.trim().length >= 2 ? (
            <TouchableOpacity
              style={[styles.toggleModeBtn, { borderTopColor: palette.border, borderBottomColor: palette.border }]}
              onPress={() => setShowKeywordFallback(!showKeywordFallback)}
            >
              <Filter size={14} color={palette.accent} style={{ marginRight: 6 }} />
              <Text style={[styles.toggleModeText, { color: palette.accent }]}>
                {showKeywordFallback
                  ? `Showing keyword matches. Tap to view ${activeBook.name} verses.`
                  : `Showing ${activeBook.name} Chapter ${selectedBookChapter}. Tap to search word '${query.trim()}' in other books.`}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      ) : null}

      {/* Topics Browser (shown when no search query) */}
      {query.trim().length === 0 ? (
        activeTopic ? (
          /* Active Topic Detail View */
          <View style={styles.activeTopicDetailContainer}>
            {/* Top Back & Header Bar */}
            <View style={[styles.activeTopicHeaderCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
              <TouchableOpacity
                onPress={() => {
                  setActiveTopic(null);
                  if (onClearInitialTopic) onClearInitialTopic();
                }}
                style={[styles.backToThemesBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}
                accessibilityRole="button"
                accessibilityLabel="Back to All Biblical Themes"
              >
                <ChevronLeft size={16} color={palette.textPrimary} style={{ marginRight: 4 }} />
                <Text style={[styles.backToThemesBtnText, { color: palette.textPrimary }]}>All Themes</Text>
              </TouchableOpacity>

              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                  <Text style={[styles.topicCategoryTag, { color: palette.accent }]}>
                    {activeTopic.category.toUpperCase()}
                  </Text>
                  <Text style={[styles.topicPassageCountTag, { color: palette.textMuted }]}>
                    • {topicVerses.length} passages
                  </Text>
                </View>
                <Text style={[styles.activeTopicMainTitle, { color: palette.textPrimary }]} numberOfLines={1}>
                  {activeTopic.title}
                </Text>
              </View>
            </View>

            {/* Scripture Passages List */}
            <FlatList
              data={topicVerses}
              keyboardShouldPersistTaps="handled"
              keyExtractor={(item) => `${item.topicId}_${item.verseId}`}
              contentContainerStyle={styles.topicVersesList}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => {
                    const bookId = item.bookId || books.find((b) => b.name === item.bookName)?.id;
                    if (bookId) {
                      handleJumpToScripture(bookId, item.bookName, item.chapter, item.verse);
                    }
                  }}
                  style={[
                    styles.themeVerseCard,
                    {
                      backgroundColor: palette.card,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <View style={styles.themeVerseCardHeader}>
                    <View style={[styles.themeVerseBadge, { backgroundColor: palette.accentSubtle }]}>
                      <BookOpen size={13} color={palette.accent} style={{ marginRight: 5 }} />
                      <Text style={[styles.themeVerseRefText, { color: palette.accent }]}>
                        {item.bookName} {item.chapter}:{item.verse}
                      </Text>
                    </View>
                    <ArrowRight size={15} color={palette.accent} />
                  </View>

                  <Text style={[styles.themeVerseBodyText, { color: palette.textPrimary }]}>
                    “{item.text}”
                  </Text>

                  <View style={[styles.readContextFooter, { borderTopColor: palette.borderSubtle }]}>
                    <Text style={[styles.readContextFooterText, { color: palette.textSecondary }]}>
                      Tap to read in {item.bookName} {item.chapter} context
                    </Text>
                    <ExternalLink size={12} color={palette.textSecondary} style={{ marginLeft: 4 }} />
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        ) : (
          /* Themes Catalog List */
          <View style={styles.topicsSection}>
            <View style={styles.topicsHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Compass size={18} color={palette.accent} style={{ marginRight: 6 }} />
                <Text style={[styles.topicsHeaderTitle, { color: palette.textPrimary }]}>
                  Browse Biblical Themes
                </Text>
              </View>
              <Text style={{ fontSize: 12, color: palette.textMuted }}>
                {topics.length} curated themes
              </Text>
            </View>

            {/* Category Filter Pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryFilterScroll}
            >
              {['All', 'Comfort & Peace', 'Spiritual Foundations', 'Christian Doctrines', 'Virtues & Character', 'Life & Relationships', 'Prophecy & Promises'].map((cat) => {
                const isActive = selectedCategory === cat;
                const catEmojis: Record<string, string> = {
                  'All': '✨ All',
                  'Comfort & Peace': '🕊️ Comfort',
                  'Spiritual Foundations': '⚓ Foundations',
                  'Christian Doctrines': '✝️ Doctrines',
                  'Virtues & Character': '💎 Virtues',
                  'Life & Relationships': '🏡 Life & Family',
                  'Prophecy & Promises': '📜 Promises',
                };
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setSelectedCategory(cat)}
                    style={[
                      styles.categoryFilterChip,
                      {
                        backgroundColor: isActive ? palette.accent : palette.surface,
                        borderColor: isActive ? palette.accent : palette.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryFilterText,
                        { color: isActive ? palette.accentForeground : palette.textSecondary },
                      ]}
                    >
                      {catEmojis[cat] || cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Themes Cards Vertical List */}
            <FlatList
              data={topics.filter((t) => selectedCategory === 'All' || t.category === selectedCategory)}
              keyboardShouldPersistTaps="handled"
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.themeCatalogList}
              renderItem={({ item }) => {
                const catIcons: Record<string, string> = {
                  'Comfort & Peace': '🕊️',
                  'Spiritual Foundations': '⚓',
                  'Christian Doctrines': '✝️',
                  'Virtues & Character': '💎',
                  'Life & Relationships': '🏡',
                  'Prophecy & Promises': '📜',
                };
                const icon = catIcons[item.category] || '✨';
                return (
                  <TouchableOpacity
                    onPress={() => handleSelectTopic(item)}
                    accessibilityRole="button"
                    accessibilityLabel={`Explore ${item.title}`}
                    style={[
                      styles.themeCatalogCard,
                      {
                        backgroundColor: palette.card,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <View style={styles.themeCatalogCardLeft}>
                      <View style={[styles.themeCatalogIconCircle, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                        <Text style={{ fontSize: 18 }}>{icon}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.themeCatalogCardCategory, { color: palette.accent }]}>
                          {item.category.toUpperCase()}
                        </Text>
                        <Text style={[styles.themeCatalogCardTitle, { color: palette.textPrimary }]}>
                          {item.title}
                        </Text>
                      </View>
                    </View>
                    <ChevronRight size={18} color={palette.textMuted} />
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        )
      ) : null}

      {/* Loading Indicator */}
      {loading ? (
        <View style={styles.centerLoading}>
          <ActivityIndicator size="small" color={palette.accent} />
          <Text style={[styles.loadingText, { color: palette.textSecondary }]}>Loading Scripture...</Text>
        </View>
      ) : null}

      {/* Mode A: Direct Book / Reference Verses List */}
      {activeBook && !showKeywordFallback && !loading ? (
        <FlatList
          ref={bookVersesFlatListRef}
          data={bookVerses}
          keyboardShouldPersistTaps="handled"
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.resultsList}
          onScrollToIndexFailed={(info) => {
            setTimeout(() => {
              bookVersesFlatListRef.current?.scrollToIndex({
                index: info.index,
                animated: true,
                viewPosition: 0.25,
              });
            }, 100);
          }}
          renderItem={({ item }) => {
            const isTargetVerse = parsedRef?.verse === item.verse;
            return (
              <TouchableOpacity
                onPress={() =>
                  handleJumpToScripture(
                    activeBook.id,
                    activeBook.name,
                    selectedBookChapter,
                    item.verse
                  )
                }
                style={[
                  styles.resultCard,
                  {
                    backgroundColor: isTargetVerse ? palette.accentSubtle : palette.card,
                    borderColor: isTargetVerse ? palette.accent : palette.border,
                    borderWidth: isTargetVerse ? 2 : 1,
                  },
                ]}
              >
                <Text style={[styles.resultReference, { color: palette.accent }]}>
                  {activeBook.name} {selectedBookChapter}:{item.verse}
                </Text>
                <Text style={[styles.resultText, { color: palette.textPrimary }]}>{item.text}</Text>
              </TouchableOpacity>
            );
          }}
        />
      ) : null}

      {/* 1-character helper empty state when typing */}
      {query.trim().length === 1 && !activeBook && !loading ? (
        <View style={styles.emptyState}>
          <Search size={36} color={palette.textMuted} style={{ marginBottom: 12 }} />
          <Text style={[styles.emptyTitle, { color: palette.textPrimary }]}>Keep typing...</Text>
          <Text style={[styles.emptySubtitle, { color: palette.textSecondary, textAlign: 'center', paddingHorizontal: 32 }]}>
            Type at least 2 characters to search scripture text, or type a book name (e.g. "Genesis", "Rom")
          </Text>
        </View>
      ) : null}

      {/* Scope Filter Pills for FTS Keyword Search */}
      {((!activeBook && query.trim().length >= 2) || (activeBook && showKeywordFallback)) ? (
        <View style={styles.scopeFilterRow}>
          {(['ALL', 'OT', 'NT'] as const).map((scope) => {
            const isSelected = searchTestament === scope;
            const scopeLabel = scope === 'ALL' ? 'Entire Bible' : scope === 'OT' ? 'Old Testament' : 'New Testament';
            return (
              <TouchableOpacity
                key={scope}
                onPress={() => {
                  setSearchTestament(scope);
                  setSearchOffset(0);
                  performSearch(query, 0, false, scope);
                }}
                style={[
                  styles.scopePill,
                  {
                    backgroundColor: isSelected ? palette.accent : palette.surface,
                    borderColor: isSelected ? palette.accent : palette.border,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Search scope: ${scopeLabel}`}
              >
                <Text
                  style={[
                    styles.scopePillText,
                    {
                      color: isSelected ? palette.accentForeground : palette.textPrimary,
                      fontWeight: isSelected ? '700' : '500',
                    },
                  ]}
                >
                  {scopeLabel}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}

      {/* Mode B: FTS Keyword Search Results List */}
      {((!activeBook && query.trim().length >= 2) || (activeBook && showKeywordFallback)) && !loading ? (
        <FlatList
          data={searchResults}
          keyboardShouldPersistTaps="handled"
          keyExtractor={(item) => item.verseId.toString()}
          contentContainerStyle={styles.resultsList}
          ListFooterComponent={
            searchResults.length > 0 && searchResults.length % 40 === 0 ? (
              <TouchableOpacity
                style={[styles.loadMoreBtn, { borderColor: palette.accent }]}
                onPress={() => {
                  const newOffset = searchOffset + 40;
                  setSearchOffset(newOffset);
                  performSearch(query, newOffset, true, searchTestament);
                }}
              >
                <Text style={{ color: palette.accent, fontWeight: '600' }}>Load More</Text>
              </TouchableOpacity>
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={[styles.emptyTitle, { color: palette.textPrimary }]}>No matches found</Text>
              <Text style={[styles.emptySubtitle, { color: palette.textSecondary }]}>
                Try searching a different word or book name
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                const book = books.find((b) => b.name === item.bookName);
                handleJumpToScripture(book ? book.id : item.bookId, item.bookName, item.chapter, item.verse);
              }}
              style={[
                styles.resultCard,
                {
                  backgroundColor: palette.card,
                  borderColor: palette.border,
                },
              ]}
            >
              <Text style={[styles.resultReference, { color: palette.accent }]}>
                {item.bookName} {item.chapter}:{item.verse}
              </Text>
              <Text style={[styles.resultText, { color: palette.textPrimary }]}>{item.text}</Text>
            </TouchableOpacity>
          )}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 14,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
  },
  clearBtn: {
    padding: 4,
  },
  matchingBooksSection: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  matchingBooksLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  matchingBooksScroll: {
    gap: 8,
  },
  matchingBookChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  matchingBookChipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  bookMatchContainer: {
    marginBottom: 8,
  },
  referenceJumpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  refJumpLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  refIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  refJumpText: {
    fontSize: 15,
    fontWeight: '800',
  },
  refJumpSub: {
    fontSize: 12,
    marginTop: 2,
  },
  chapterChipsWrapper: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  chapterChipsLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  chapterChipsScroll: {
    gap: 8,
  },
  chChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
  },
  chChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  toggleModeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    marginHorizontal: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginBottom: 6,
  },
  toggleModeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  topicsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  topicsHeaderTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  categoryFilterScroll: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 10,
    height: 38,
  },
  categoryFilterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryFilterText: {
    fontSize: 12,
    fontWeight: '600',
  },
  topicsSection: {
    flex: 1,
    paddingTop: 8,
  },
  themeCatalogList: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 8,
  },
  themeCatalogCard: {
    width: '100%',
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  themeCatalogCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  themeCatalogIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  themeCatalogCardCategory: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  themeCatalogCardTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  activeTopicDetailContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  activeTopicHeaderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  backToThemesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  backToThemesBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  topicCategoryTag: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  topicPassageCountTag: {
    fontSize: 11,
    marginLeft: 4,
  },
  activeTopicMainTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  themeVerseCard: {
    width: '100%',
    alignSelf: 'stretch',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  themeVerseCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  themeVerseBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  themeVerseRefText: {
    fontSize: 13,
    fontWeight: '700',
  },
  themeVerseBodyText: {
    fontSize: 15,
    lineHeight: 23,
    fontFamily: 'serif',
    marginBottom: 10,
  },
  readContextFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    paddingTop: 8,
  },
  readContextFooterText: {
    fontSize: 12,
    fontWeight: '600',
  },
  topicVersesList: {
    paddingBottom: 40,
  },
  centerLoading: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 8,
    fontSize: 13,
  },
  resultsList: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  resultCard: {
    width: '100%',
    alignSelf: 'stretch',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  resultReference: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  resultText: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: 'serif',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 40,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  emptySubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  scopeFilterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 10,
    gap: 8,
  },
  scopePill: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scopePillText: {
    fontSize: 12,
  },
  loadMoreBtn: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    marginVertical: 10,
  },
});
