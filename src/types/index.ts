export type Testament = 'OT' | 'NT';

export type BookGenre =
  | 'Law'
  | 'History'
  | 'Poetry'
  | 'Major Prophets'
  | 'Minor Prophets'
  | 'Gospels'
  | 'History (NT)'
  | 'Pauline Epistles'
  | 'General Epistles'
  | 'Apocalyptic';

export interface Book {
  id: number;
  name: string;
  testament: Testament;
  genre: string;
  totalChapters: number;
  abbreviation: string;
}

export interface Verse {
  id: number;
  bookId: number;
  bookName?: string;
  chapter: number;
  verse: number;
  text: string;
  isRedLetter?: boolean;
}

export interface ArchaicWord {
  id: number;
  word: string;
  modernMeaning: string;
  kjvContext?: string;
  strongsId?: string;
}

export interface Topic {
  id: number;
  title: string;
  category: string;
  verseCount?: number;
}

export interface TopicVerseReference {
  topicId: number;
  verseId: number;
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface SearchResult {
  verseId: number;
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  snippet?: string;
  matchType: 'exact' | 'reference' | 'topic' | 'fts';
}

export type ThemeMode = 'light' | 'sepia' | 'dark' | 'oled' | 'parchment' | 'olive' | 'sinai';
export type FontFamily = 'serif' | 'sans';

export interface HighlightItem {
  id: string; // UUID
  verseId: number;
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  color: 'yellow' | 'green' | 'blue' | 'pink' | 'purple';
  createdAt: number;
  updatedAt: number;
  isDeleted?: boolean;
}

export interface BookmarkItem {
  id: string; // UUID
  verseId: number;
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  note?: string;
  folderName: string;
  createdAt: number;
  updatedAt: number;
  isDeleted?: boolean;
}

export interface ConnectedVerse {
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  text?: string;
}

export interface DevotionItem {
  id: string; // UUID
  verseId: number;
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  verseText: string;
  title?: string;
  reflection: string;
  connectedVerses?: ConnectedVerse[];
  tags?: string[];
  createdAt: number;
  updatedAt: number;
  isDeleted?: boolean;
}

export interface ReadingStreak {
  currentStreak: number;
  bestStreak: number;
  lastReadDate: string; // YYYY-MM-DD
  totalChaptersRead: number;
}

export interface LastReadLocation {
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  scrollOffset: number;
  timestamp: number;
}

export type ActiveTab = 'home' | 'read' | 'search' | 'library';
