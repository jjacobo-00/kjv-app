import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BookmarkItem, DevotionItem, HighlightItem, ReadingStreak } from '../types';

interface UserDataState {
  highlights: Record<number, HighlightItem>; // keyed by verseId
  bookmarks: BookmarkItem[];
  devotions: DevotionItem[];
  readingStreak: ReadingStreak;
  syncPending: boolean;

  // Actions
  toggleHighlight: (
    verseId: number,
    bookId: number,
    bookName: string,
    chapter: number,
    verse: number,
    text: string,
    color: 'yellow' | 'green' | 'blue' | 'pink' | 'purple'
  ) => void;
  removeHighlight: (verseId: number) => void;
  
  addBookmark: (
    verseId: number,
    bookId: number,
    bookName: string,
    chapter: number,
    verse: number,
    text: string,
    note?: string,
    folderName?: string
  ) => void;
  removeBookmark: (id: string) => void;

  saveDevotion: (data: {
    id?: string;
    verseId: number;
    bookId: number;
    bookName: string;
    chapter: number;
    verse: number;
    verseText: string;
    title?: string;
    reflection: string;
    connectedVerses?: import('../types').ConnectedVerse[];
    tags?: string[];
  }) => DevotionItem;
  deleteDevotion: (id: string) => void;
  
  recordChapterRead: (bookId: number, chapter: number) => void;
  clearSyncPending: () => void;
}

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const useUserDataStore = create<UserDataState>()(
  persist(
    (set, get) => ({
      highlights: {},
      bookmarks: [],
      devotions: [],
      readingStreak: {
        currentStreak: 1,
        bestStreak: 1,
        lastReadDate: getTodayDateString(),
        totalChaptersRead: 0,
      },
      syncPending: false,

      toggleHighlight: (verseId, bookId, bookName, chapter, verse, text, color) => {
        const existing = get().highlights[verseId];
        const now = Date.now();

        if (existing && existing.color === color) {
          // Remove highlight if same color tapped
          const updated = { ...get().highlights };
          delete updated[verseId];
          set({ highlights: updated, syncPending: true });
        } else {
          // Add or replace color
          const newItem: HighlightItem = {
            id: existing ? existing.id : generateUUID(),
            verseId,
            bookId,
            bookName,
            chapter,
            verse,
            text,
            color,
            createdAt: existing ? existing.createdAt : now,
            updatedAt: now,
          };
          set({
            highlights: { ...get().highlights, [verseId]: newItem },
            syncPending: true,
          });
        }
      },

      removeHighlight: (verseId: number) => {
        // TODO: For sync implementation, add a `isDeleted`/`deletedAt` tombstone instead of hard-deleting
        const updated = { ...get().highlights };
        delete updated[verseId];
        set({ highlights: updated, syncPending: true });
      },

      addBookmark: (verseId, bookId, bookName, chapter, verse, text, note, folderName = 'General') => {
        const now = Date.now();
        const newBookmark: BookmarkItem = {
          id: generateUUID(),
          verseId,
          bookId,
          bookName,
          chapter,
          verse,
          text,
          note,
          folderName,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          bookmarks: [newBookmark, ...state.bookmarks.filter((b) => b.verseId !== verseId)],
          syncPending: true,
        }));
      },

      removeBookmark: (id: string) => {
        // TODO: For sync implementation, add a `isDeleted`/`deletedAt` tombstone instead of hard-deleting
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => b.id !== id),
          syncPending: true,
        }));
      },

      saveDevotion: (data) => {
        const now = Date.now();
        const state = get();
        const existingIndex = data.id
          ? state.devotions.findIndex((d) => d.id === data.id)
          : state.devotions.findIndex((d) => d.verseId === data.verseId);

        let savedItem: DevotionItem;

        if (existingIndex >= 0) {
          const existing = state.devotions[existingIndex];
          savedItem = {
            ...existing,
            ...data,
            id: existing.id,
            updatedAt: now,
          };
          const updatedList = [...state.devotions];
          updatedList[existingIndex] = savedItem;
          set({ devotions: updatedList, syncPending: true });
        } else {
          savedItem = {
            id: data.id || generateUUID(),
            verseId: data.verseId,
            bookId: data.bookId,
            bookName: data.bookName,
            chapter: data.chapter,
            verse: data.verse,
            verseText: data.verseText,
            title: data.title,
            reflection: data.reflection,
            connectedVerses: data.connectedVerses || [],
            tags: data.tags || [],
            createdAt: now,
            updatedAt: now,
          };
          set({
            devotions: [savedItem, ...state.devotions],
            syncPending: true,
          });
        }
        return savedItem;
      },

      deleteDevotion: (id: string) => {
        set((state) => ({
          devotions: state.devotions.filter((d) => d.id !== id),
          syncPending: true,
        }));
      },

      recordChapterRead: (bookId: number, chapter: number) => {
        const today = getTodayDateString();
        const { readingStreak } = get();

        if (readingStreak.lastReadDate === today) {
          // Already read today, increment chapter count
          set({
            readingStreak: {
              ...readingStreak,
              totalChaptersRead: readingStreak.totalChaptersRead + 1,
            },
          });
          return;
        }

        const d = new Date();
        d.setDate(d.getDate() - 1);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const yesterday = `${year}-${month}-${day}`;
        const isConsecutive = readingStreak.lastReadDate === yesterday;

        const newCurrent = isConsecutive ? readingStreak.currentStreak + 1 : 1;
        const newBest = Math.max(newCurrent, readingStreak.bestStreak);

        set({
          readingStreak: {
            currentStreak: newCurrent,
            bestStreak: newBest,
            lastReadDate: today,
            totalChaptersRead: readingStreak.totalChaptersRead + 1,
          },
          syncPending: true,
        });
      },

      clearSyncPending: () => {
        set({ syncPending: false });
      },
    }),
    {
      name: 'kjv-userdata-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
