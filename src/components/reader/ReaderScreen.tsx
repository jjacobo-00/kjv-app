import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import * as Speech from 'expo-speech';
import { speakMaleVoice } from '../../utils/audioVoice';
import { useSQLiteContext } from 'expo-sqlite';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { ActiveTab, ArchaicWord, Book, Verse } from '../../types';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { getAllDictionaryWords, getBooks, getChapterVerses } from '../../db/sqlite';
import { Header } from '../common/Header';
import { VerseRow } from './VerseRow';
import { VerseActionBar } from './VerseActionBar';
import { TypographyModal } from './TypographyModal';
import { BookPickerModal } from './BookPickerModal';
import { InlineWordTooltip } from './InlineWordTooltip';
import { WordStudyModal } from './WordStudyModal';
import { DevotionModal } from './DevotionModal';
import { DevotionsListModal } from './DevotionsListModal';

interface Props {
  onNavigateTab?: (tab: ActiveTab, payload?: string) => void;
}

export const ReaderScreen: React.FC<Props> = ({ onNavigateTab }) => {
  const db = useSQLiteContext();
  const { palette } = useThemeStore();
  const {
    currentBookId,
    currentBookName,
    currentChapter,
    selectedVerse,
    setSelectedVerse,
    nextChapter,
    prevChapter,
    setBookAndChapter,
    isAudioPlaying,
    setAudioState,
    speakingVerseIndex,
  } = useReaderStore();

  const { highlights, devotions, recordChapterRead } = useUserDataStore();

  const [books, setBooks] = useState<Book[]>([]);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [dictionary, setDictionary] = useState<Record<string, ArchaicWord>>({});
  const [loading, setLoading] = useState(true);

  // Modals & Floating Tooltip State
  const [bookPickerVisible, setBookPickerVisible] = useState(false);
  const [typographyVisible, setTypographyVisible] = useState(false);
  const [devotionsListVisible, setDevotionsListVisible] = useState(false);
  const [activeTooltipWord, setActiveTooltipWord] = useState<ArchaicWord | null>(null);
  const [wordStudyVisible, setWordStudyVisible] = useState(false);
  const [devotionModalVisible, setDevotionModalVisible] = useState(false);

  const flashListRef = useRef<any>(null);
  const audioResumeIndex = useRef<number>(0);
  const isAudioPlayingRef = useRef<boolean>(false);
  const playbackSessionIdRef = useRef<number>(0);

  // Load Initial Books & Dictionary
  useEffect(() => {
    let isMounted = true;
    async function initializeReaderData() {
      try {
        const [booksList, dictMap] = await Promise.all([
          getBooks(db),
          getAllDictionaryWords(db),
        ]);
        if (isMounted) {
          setBooks(booksList);
          useReaderStore.getState().setBooks(booksList);
          setDictionary(dictMap);
        }
      } catch (err) {
        console.error('Error initializing reader data:', err);
      }
    }
    initializeReaderData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Load Chapter Verses whenever Book or Chapter changes
  useEffect(() => {
    let isMounted = true;
    async function loadVerses() {
      Speech.stop();
      isAudioPlayingRef.current = false;
      playbackSessionIdRef.current++;
      audioResumeIndex.current = 0;
      setAudioState(false, null);
      setLoading(true);
      setActiveTooltipWord(null);

      const targetVerse = useReaderStore.getState().selectedVerse;
      try {
        const chapterData = await getChapterVerses(db, currentBookId, currentChapter);
        if (isMounted) {
          setVerses(chapterData);
          setLoading(false);
          recordChapterRead(currentBookId, currentChapter);

          if (targetVerse && targetVerse > 1) {
            const vIdx = chapterData.findIndex((v) => v.verse === targetVerse);
            if (vIdx !== -1) {
              setTimeout(() => {
                if (flashListRef.current) {
                  try {
                    flashListRef.current.scrollToIndex({
                      index: vIdx,
                      animated: true,
                      viewPosition: 0.25,
                    });
                  } catch {
                    // Ignore layout measurement race condition
                  }
                }
              }, 120);
            }
          }
        }
      } catch (err) {
        console.error('Error loading chapter verses:', err);
        if (isMounted) setLoading(false);
      }
    }
    loadVerses();
    return () => {
      isMounted = false;
      isAudioPlayingRef.current = false;
      playbackSessionIdRef.current++;
      Speech.stop();
    };
  }, [currentBookId, currentChapter]);

  // Continuous speech playback starting from a specific index
  const startSpeakingFromIndex = useCallback(
    (startIndex: number) => {
      if (verses.length === 0) return;
      Speech.stop();
      isAudioPlayingRef.current = true;
      const currentSessionId = ++playbackSessionIdRef.current;

      const speakNext = (idx: number) => {
        if (!isAudioPlayingRef.current || playbackSessionIdRef.current !== currentSessionId || idx >= verses.length) {
          if (playbackSessionIdRef.current === currentSessionId) {
            isAudioPlayingRef.current = false;
            setAudioState(false, null);
            if (idx >= verses.length) audioResumeIndex.current = 0;
          }
          return;
        }

        audioResumeIndex.current = idx;
        setAudioState(true, idx);

        // Auto-scroll to follow along with the reading
        if (flashListRef.current) {
          try {
            flashListRef.current.scrollToIndex({
              index: idx,
              animated: true,
              viewPosition: 0.3,
            });
          } catch {
            // Ignore layout measurement race conditions
          }
        }

        const v = verses[idx];
        const { audioRate, audioPitch } = useReaderStore.getState();
        speakMaleVoice(`Verse ${v.verse}. ${v.text}`, {
          rate: audioRate,
          pitch: audioPitch,
          onDone: () => {
            if (isAudioPlayingRef.current && playbackSessionIdRef.current === currentSessionId) {
              speakNext(idx + 1);
            }
          },
          onStopped: () => {
            if (playbackSessionIdRef.current === currentSessionId) {
              isAudioPlayingRef.current = false;
              setAudioState(false, null);
            }
          },
          onError: () => {
            if (playbackSessionIdRef.current === currentSessionId) {
              isAudioPlayingRef.current = false;
              setAudioState(false, null);
            }
          },
        });
      };

      speakNext(startIndex);
    },
    [verses, setAudioState]
  );

  // Handle Speech / Audio TTS with resume support
  const handleToggleAudio = useCallback(() => {
    if (isAudioPlaying) {
      isAudioPlayingRef.current = false;
      Speech.stop();
      setAudioState(false, null);
    } else {
      if (verses.length === 0) return;
      // If a verse is currently selected, start from that verse; otherwise resume where paused
      let startIdx = audioResumeIndex.current;
      if (selectedVerse !== null) {
        const selIdx = verses.findIndex((v) => v.verse === selectedVerse);
        if (selIdx !== -1) {
          startIdx = selIdx;
        }
      }
      if (startIdx >= verses.length || startIdx < 0) {
        startIdx = 0;
      }
      startSpeakingFromIndex(startIdx);
    }
  }, [isAudioPlaying, verses, selectedVerse, setAudioState, startSpeakingFromIndex]);

  // Handle play from a specific verse selected in VerseActionBar
  const handlePlayFromVerse = useCallback(
    (verseNum: number) => {
      setSelectedVerse(null);
      const vIdx = verses.findIndex((v) => v.verse === verseNum);
      if (vIdx !== -1) {
        startSpeakingFromIndex(vIdx);
      }
    },
    [verses, setSelectedVerse, startSpeakingFromIndex]
  );

  // Auto-scroll when verse is selected or navigated to
  useEffect(() => {
    if (selectedVerse && verses.length > 0 && flashListRef.current) {
      const index = verses.findIndex((v) => v.verse === selectedVerse);
      if (index !== -1) {
        const timer = setTimeout(() => {
          try {
            flashListRef.current?.scrollToIndex({
              index,
              animated: true,
              viewPosition: 0.25,
            });
          } catch {
            // Layout measurement retry
          }
        }, 120);
        return () => clearTimeout(timer);
      }
    }
  }, [selectedVerse, verses]);

  const currentBook = books.find((b) => b.id === currentBookId);
  const totalChapters = currentBook?.totalChapters || 1;
  const activeSelectedVerseObject = verses.find((v) => v.verse === selectedVerse);

  const devotionMap = useMemo(() => new Set(devotions.map((d) => d.verseId)), [devotions]);

  const renderVerseItem = useCallback(
    ({ item, index }: { item: Verse; index: number }) => {
      const highlight = highlights[item.id];
      const hasDevotion = devotionMap.has(item.id);
      const isSelected = selectedVerse === item.verse;
      const isSpeaking = isAudioPlaying && speakingVerseIndex === index;

      return (
        <VerseRow
          verse={item}
          dictionary={dictionary}
          highlightColor={highlight ? palette.highlightColors[highlight.color] : undefined}
          hasDevotion={hasDevotion}
          isSelected={isSelected}
          isSpeaking={isSpeaking}
          onSelect={(vNum) => {
            // Dismiss tooltip when selecting verse to prevent UI overlap
            setActiveTooltipWord(null);
            setSelectedVerse(selectedVerse === vNum ? null : vNum);
          }}
          onPressArchaicWord={(wordDef) => {
            // Dismiss verse action bar when opening word tooltip to prevent UI collision
            setSelectedVerse(null);
            setActiveTooltipWord(wordDef);
          }}
        />
      );
    },
    [highlights, devotionMap, selectedVerse, isAudioPlaying, speakingVerseIndex, dictionary, palette, setSelectedVerse]
  );

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Header
        showReaderControls
        onOpenBookPicker={() => setBookPickerVisible(true)}
        onOpenTypography={() => setTypographyVisible(true)}
        onOpenDevotionsList={() => setDevotionsListVisible(true)}
        onToggleAudio={handleToggleAudio}
      />

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={palette.accent} />
          <Text style={[styles.loadingText, { color: palette.textSecondary }]}>
            Loading Scripture...
          </Text>
        </View>
      ) : (
        <View style={styles.listWrapper}>
          <FlashList
            ref={flashListRef}
            data={verses}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderVerseItem}
            contentContainerStyle={styles.listContent}
            onScrollBeginDrag={() => {
              // Auto-dismiss floating tooltip when scrolling so scripture is always unobstructed
              if (activeTooltipWord) setActiveTooltipWord(null);
            }}
            ListHeaderComponent={
              <View style={styles.chapterHeaderBox}>
                <Text style={[styles.chapterHeaderTitle, { color: palette.textPrimary }]}>
                  {currentBookName}
                </Text>
                <Text style={[styles.chapterHeaderSub, { color: palette.accent }]}>
                  CHAPTER {currentChapter}
                </Text>
              </View>
            }
            ListFooterComponent={
              <View style={[styles.navigationFooter, { borderTopColor: palette.border }]}>
                <TouchableOpacity
                  disabled={currentChapter <= 1 && currentBookId === 1}
                  onPress={() => {
                    setActiveTooltipWord(null);
                    setSelectedVerse(null);
                    prevChapter();
                  }}
                  style={[
                    styles.navChapterBtn,
                    {
                      backgroundColor: palette.surface,
                      opacity: currentChapter <= 1 && currentBookId === 1 ? 0.4 : 1,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Previous Chapter"
                >
                  <ChevronLeft size={20} color={palette.textPrimary} />
                  <Text style={[styles.navChapterText, { color: palette.textPrimary }]}>
                    Previous
                  </Text>
                </TouchableOpacity>

                <Text style={[styles.chapterCounter, { color: palette.textSecondary }]}>
                  {currentChapter} of {totalChapters}
                </Text>

                <TouchableOpacity
                  disabled={currentChapter >= totalChapters && currentBookId === 66}
                  onPress={() => {
                    setActiveTooltipWord(null);
                    setSelectedVerse(null);
                    nextChapter();
                  }}
                  style={[
                    styles.navChapterBtn,
                    {
                      backgroundColor: palette.surface,
                      opacity: currentChapter >= totalChapters && currentBookId === 66 ? 0.4 : 1,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Next Chapter"
                >
                  <Text style={[styles.navChapterText, { color: palette.textPrimary }]}>
                    Next
                  </Text>
                  <ChevronRight size={20} color={palette.textPrimary} />
                </TouchableOpacity>
              </View>
            }
          />
        </View>
      )}

      {/* Floating Verse Action Menu (Mutually Exclusive with Tooltip) */}
      {activeSelectedVerseObject && !activeTooltipWord ? (
        <VerseActionBar
          selectedVerse={activeSelectedVerseObject}
          bookName={currentBookName}
          onOpenWordStudy={() => setWordStudyVisible(true)}
          onOpenDevotion={() => setDevotionModalVisible(true)}
          onPlayFromVerse={handlePlayFromVerse}
          onClose={() => setSelectedVerse(null)}
        />
      ) : null}

      {/* Instant Floating Word Tooltip (Zero UI Overlap with Audio & Find in Bible) */}
      <InlineWordTooltip
        word={activeTooltipWord}
        onClose={() => setActiveTooltipWord(null)}
        onSearchWord={(word) => (onNavigateTab ? onNavigateTab('search', word) : null)}
      />

      {/* Whole-Verse Word Study Modal */}
      <WordStudyModal
        visible={wordStudyVisible}
        verse={activeSelectedVerseObject || null}
        bookName={currentBookName}
        dictionary={dictionary}
        onClose={() => setWordStudyVisible(false)}
        onSearchWord={(word) => (onNavigateTab ? onNavigateTab('search', word) : null)}
      />

      {/* Verse Devotion & Journal Modal */}
      <DevotionModal
        visible={devotionModalVisible}
        verse={activeSelectedVerseObject || null}
        bookName={currentBookName}
        books={books}
        existingDevotion={
          activeSelectedVerseObject
            ? devotions.find((d) => d.verseId === activeSelectedVerseObject.id)
            : null
        }
        onClose={() => setDevotionModalVisible(false)}
      />

      {/* Book, Devotions & Typography Modals */}
      <DevotionsListModal
        visible={devotionsListVisible}
        onClose={() => setDevotionsListVisible(false)}
        onSelectDevotionPassage={(bId, bName, ch, v) => {
          setActiveTooltipWord(null);
          setSelectedVerse(v);
          setBookAndChapter(bId, bName, ch, v);
        }}
      />

      <BookPickerModal
        visible={bookPickerVisible}
        books={books}
        currentBookId={currentBookId}
        currentChapter={currentChapter}
        onSelectPassage={(bId, bName, ch, v = 1) => {
          setActiveTooltipWord(null);
          setBookAndChapter(bId, bName, ch, v);
        }}
        onClose={() => setBookPickerVisible(false)}
      />

      <TypographyModal
        visible={typographyVisible}
        onClose={() => setTypographyVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
  },
  listWrapper: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 110,
  },
  chapterHeaderBox: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  chapterHeaderTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  chapterHeaderSub: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
    letterSpacing: 2,
  },
  navigationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 32,
    marginHorizontal: 16,
    paddingTop: 20,
    borderTopWidth: 1,
  },
  navChapterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 4,
  },
  navChapterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  chapterCounter: {
    fontSize: 13,
    fontWeight: '600',
  },
});
