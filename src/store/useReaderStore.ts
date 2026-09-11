import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Book, FontFamily, LastReadLocation } from '../types';
import { DEFAULT_TYPOGRAPHY, MIN_FONT_SIZE, MAX_FONT_SIZE } from '../theme/typography';

interface ReaderState {
  // Navigation & Location
  books: Book[];
  currentBookId: number;
  currentBookName: string;
  currentChapter: number;
  totalChapters: number;
  selectedVerse: number | null;
  
  // Last read position for "Continue Reading"
  lastRead: LastReadLocation;

  // Typography & Reading preferences
  fontSize: number;
  lineHeightMultiplier: number;
  fontFamily: FontFamily;
  showRedLetters: boolean;
  showArchaicUnderlines: boolean;
  hapticsEnabled: boolean;
  isAudioPlaying: boolean;
  speakingVerseIndex: number | null;
  audioPitch: number;
  audioRate: number;
  selectedVoiceId: string | null;

  // Actions
  setBooks: (books: Book[]) => void;
  setBookAndChapter: (bookId: number, bookName: string, chapter: number, verse?: number, totalChapters?: number) => void;
  nextChapter: () => void;
  prevChapter: () => void;
  setSelectedVerse: (verse: number | null) => void;
  updateScrollOffset: (offset: number) => void;
  
  // Font & Audio controls
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  setFontSize: (size: number) => void;
  setLineHeightMultiplier: (multiplier: number) => void;
  setFontFamily: (family: FontFamily) => void;
  setShowRedLetters: (show: boolean) => void;
  setShowArchaicUnderlines: (show: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setAudioState: (isPlaying: boolean, verseIndex?: number | null) => void;
  setAudioPitch: (pitch: number) => void;
  setAudioRate: (rate: number) => void;
  setSelectedVoiceId: (voiceId: string | null) => void;
}

export const useReaderStore = create<ReaderState>()(
  persist(
    (set, get) => ({
      books: [],
      currentBookId: 1, // Genesis
      currentBookName: 'Genesis',
      currentChapter: 1,
      totalChapters: 50,
      selectedVerse: null,

      lastRead: {
        bookId: 1,
        bookName: 'Genesis',
        chapter: 1,
        verse: 1,
        scrollOffset: 0,
        timestamp: Date.now(),
      },

      fontSize: DEFAULT_TYPOGRAPHY.fontSize,
      lineHeightMultiplier: DEFAULT_TYPOGRAPHY.lineHeightMultiplier,
      fontFamily: DEFAULT_TYPOGRAPHY.fontFamily,
      showRedLetters: DEFAULT_TYPOGRAPHY.showRedLetters,
      showArchaicUnderlines: true,
      hapticsEnabled: false,
      isAudioPlaying: false,
      speakingVerseIndex: null,
      audioPitch: 0.86,
      audioRate: 0.88,
      selectedVoiceId: null,

      setBooks: (books: Book[]) => {
        set({ books });
      },

      setBookAndChapter: (bookId: number, bookName: string, chapter: number, verse: number = 1, totalChapters?: number) => {
        const state = get();
        const timestamp = Date.now();
        let finalTotalChapters = totalChapters ?? state.totalChapters;
        
        // If not provided, try to look it up
        if (!totalChapters && state.books && state.books.length > 0) {
          const book = state.books.find(b => b.id === bookId);
          if (book) {
            finalTotalChapters = book.totalChapters;
          }
        }

        set({
          currentBookId: bookId,
          currentBookName: bookName,
          currentChapter: chapter,
          totalChapters: finalTotalChapters,
          selectedVerse: verse && verse > 1 ? verse : null,
          lastRead: {
            bookId,
            bookName,
            chapter,
            verse: verse || 1,
            scrollOffset: 0,
            timestamp,
          },
        });
      },

      nextChapter: () => {
        const state = get();
        if (state.currentChapter < state.totalChapters) {
          get().setBookAndChapter(state.currentBookId, state.currentBookName, state.currentChapter + 1, 1, state.totalChapters);
        } else if (state.currentBookId < 66) { // Revelation is 66
          const nextBookId = state.currentBookId + 1;
          const nextBook = state.books.find(b => b.id === nextBookId);
          if (nextBook) {
            get().setBookAndChapter(nextBook.id, nextBook.name, 1, 1, nextBook.totalChapters);
          }
        }
      },

      prevChapter: () => {
        const state = get();
        if (state.currentChapter > 1) {
          get().setBookAndChapter(state.currentBookId, state.currentBookName, state.currentChapter - 1, 1, state.totalChapters);
        } else if (state.currentBookId > 1) {
          // Jump to prev book
          const prevBookId = state.currentBookId - 1;
          const prevBook = state.books.find(b => b.id === prevBookId);
          if (prevBook) {
            get().setBookAndChapter(prevBook.id, prevBook.name, prevBook.totalChapters, 1, prevBook.totalChapters);
          }
        }
      },

      setSelectedVerse: (verse: number | null) => {
        set({ selectedVerse: verse });
      },

      updateScrollOffset: (offset: number) => {
        set((prev) => ({
          lastRead: {
            ...prev.lastRead,
            scrollOffset: offset,
            timestamp: Date.now(),
          },
        }));
      },

      increaseFontSize: () => {
        const current = get().fontSize;
        if (current < MAX_FONT_SIZE) {
          set({ fontSize: Math.min(MAX_FONT_SIZE, current + 2) });
        }
      },

      decreaseFontSize: () => {
        const current = get().fontSize;
        if (current > MIN_FONT_SIZE) {
          set({ fontSize: Math.max(MIN_FONT_SIZE, current - 2) });
        }
      },

      setFontSize: (size: number) => {
        set({ fontSize: Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, size)) });
      },

      setLineHeightMultiplier: (lineHeightMultiplier: number) => {
        set({ lineHeightMultiplier: Math.max(1.0, Math.min(2.5, lineHeightMultiplier)) });
      },

      setFontFamily: (fontFamily: FontFamily) => {
        set({ fontFamily });
      },

      setShowRedLetters: (showRedLetters: boolean) => {
        set({ showRedLetters });
      },

      setShowArchaicUnderlines: (showArchaicUnderlines: boolean) => {
        set({ showArchaicUnderlines });
      },

      setHapticsEnabled: (hapticsEnabled: boolean) => {
        set({ hapticsEnabled });
      },

      setAudioState: (isAudioPlaying: boolean, speakingVerseIndex: number | null = null) => {
        set({ isAudioPlaying, speakingVerseIndex });
      },

      setAudioPitch: (audioPitch: number) => {
        set({ audioPitch });
      },

      setAudioRate: (audioRate: number) => {
        set({ audioRate });
      },

      setSelectedVoiceId: (selectedVoiceId: string | null) => {
        set({ selectedVoiceId });
      },
    }),
    {
      name: 'kjv-reader-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        currentBookId: state.currentBookId,
        currentBookName: state.currentBookName,
        currentChapter: state.currentChapter,
        totalChapters: state.totalChapters,
        lastRead: state.lastRead,
        fontSize: state.fontSize,
        lineHeightMultiplier: state.lineHeightMultiplier,
        fontFamily: state.fontFamily,
        showRedLetters: state.showRedLetters,
        showArchaicUnderlines: state.showArchaicUnderlines,
        hapticsEnabled: state.hapticsEnabled,
        audioPitch: state.audioPitch,
        audioRate: state.audioRate,
        selectedVoiceId: state.selectedVoiceId,
      }),
    }
  )
);
