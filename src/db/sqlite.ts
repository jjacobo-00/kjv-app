import * as SQLite from 'expo-sqlite';
import { ArchaicWord, Book, SearchResult, Topic, TopicVerseReference, Verse } from '../types';

/**
 * The canonical way to open a pre-bundled asset database in Expo SDK 57:
 * Use SQLiteProvider with assetSource in the component tree.
 * This module provides database query functions that use useSQLiteContext() hook.
 *
 * IMPORTANT: All functions here MUST be called inside a component that is
 * a descendant of <SQLiteProvider>.
 */

/**
 * Fetch all 66 canonical Bible books
 */
export async function getBooks(db: SQLite.SQLiteDatabase): Promise<Book[]> {
  try {
    const rows = await db.getAllAsync<{
      id: number;
      name: string;
      testament: 'OT' | 'NT';
      genre: string;
      total_chapters: number;
      abbreviation: string;
    }>('SELECT id, name, testament, genre, total_chapters, abbreviation FROM books ORDER BY id ASC');

    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      testament: r.testament,
      genre: r.genre,
      totalChapters: r.total_chapters,
      abbreviation: r.abbreviation,
    }));
  } catch (error) {
    console.warn('getBooks warning:', error);
    return [];
  }
}

/**
 * Fetch verses for a specific book and chapter
 */
export async function getChapterVerses(
  db: SQLite.SQLiteDatabase,
  bookId: number,
  chapter: number
): Promise<Verse[]> {
  try {
    const rows = await db.getAllAsync<{
      id: number;
      book_id: number;
      chapter: number;
      verse: number;
      text: string;
      is_red_letter: number;
    }>(
      'SELECT id, book_id, chapter, verse, text, is_red_letter FROM verses WHERE book_id = ? AND chapter = ? ORDER BY verse ASC',
      [bookId, chapter]
    );

    return rows.map((r) => ({
      id: r.id,
      bookId: r.book_id,
      chapter: r.chapter,
      verse: r.verse,
      text: r.text,
      isRedLetter: r.is_red_letter === 1,
    }));
  } catch (error) {
    console.warn('getChapterVerses warning:', error);
    return [];
  }
}

/**
 * Fetch total number of verses in a specific chapter
 */
export async function getChapterVerseCount(
  db: SQLite.SQLiteDatabase,
  bookId: number,
  chapter: number
): Promise<number> {
  try {
    const row = await db.getFirstAsync<{ total_verses: number }>(
      'SELECT MAX(verse) as total_verses FROM verses WHERE book_id = ? AND chapter = ?',
      [bookId, chapter]
    );
    return row?.total_verses || 0;
  } catch (error) {
    console.warn('getChapterVerseCount warning:', error);
    return 0;
  }
}

/**
 * Fetch a single verse by bookId, chapter, and verse
 */
export async function getSingleVerse(
  db: SQLite.SQLiteDatabase,
  bookId: number,
  chapter: number,
  verse: number
): Promise<Verse | null> {
  try {
    const row = await db.getFirstAsync<{
      id: number;
      book_id: number;
      chapter: number;
      verse: number;
      text: string;
      is_red_letter: number;
    }>(
      'SELECT id, book_id, chapter, verse, text, is_red_letter FROM verses WHERE book_id = ? AND chapter = ? AND verse = ?',
      [bookId, chapter, verse]
    );
    if (!row) return null;
    return {
      id: row.id,
      bookId: row.book_id,
      chapter: row.chapter,
      verse: row.verse,
      text: row.text,
      isRedLetter: row.is_red_letter === 1,
    };
  } catch (error) {
    console.warn('getSingleVerse warning:', error);
    return null;
  }
}

/**
 * Fetch all dictionary words for fast token matching in the reader
 */
export async function getAllDictionaryWords(
  db: SQLite.SQLiteDatabase
): Promise<Record<string, ArchaicWord>> {
  try {
    const rows = await db.getAllAsync<{
      id: number;
      word: string;
      modern_meaning: string;
      kjv_context: string | null;
      strongs_id: string | null;
    }>('SELECT id, word, modern_meaning, kjv_context, strongs_id FROM dictionary');

    const dictMap: Record<string, ArchaicWord> = {};
    for (const r of rows) {
      dictMap[r.word.toLowerCase()] = {
        id: r.id,
        word: r.word,
        modernMeaning: r.modern_meaning,
        kjvContext: r.kjv_context || undefined,
        strongsId: r.strongs_id || undefined,
      };
    }
    return dictMap;
  } catch (error) {
    console.warn('getAllDictionaryWords warning:', error);
    return {};
  }
}

/**
 * Fetch all curated Biblical topics
 */
export async function getTopics(db: SQLite.SQLiteDatabase): Promise<Topic[]> {
  try {
    const rows = await db.getAllAsync<{
      id: number;
      title: string;
      category: string;
    }>('SELECT id, title, category FROM topics ORDER BY id ASC');

    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      category: r.category,
    }));
  } catch (error) {
    console.warn('getTopics warning:', error);
    return [];
  }
}

/**
 * Fetch all verses tagged under a specific topic ID
 */
export async function getTopicVerses(
  db: SQLite.SQLiteDatabase,
  topicId: number
): Promise<TopicVerseReference[]> {
  try {
    const rows = await db.getAllAsync<{
      topic_id: number;
      verse_id: number;
      book_id: number;
      book_name: string;
      chapter: number;
      verse: number;
      text: string;
    }>(
      `SELECT tv.topic_id, tv.verse_id, v.book_id, b.name as book_name, v.chapter, v.verse, v.text 
       FROM topic_verses tv
       JOIN verses v ON tv.verse_id = v.id
       JOIN books b ON v.book_id = b.id
       WHERE tv.topic_id = ?
       ORDER BY v.id ASC`,
      [topicId]
    );

    return rows.map((r) => ({
      topicId: r.topic_id,
      verseId: r.verse_id,
      bookId: r.book_id,
      bookName: r.book_name,
      chapter: r.chapter,
      verse: r.verse,
      text: r.text,
    }));
  } catch (error) {
    console.warn('getTopicVerses warning:', error);
    return [];
  }
}

/**
 * Search the Bible using SQLite FTS5 Full-Text Search
 * Returns verses with highlighted matched terms
 */
export async function searchFTS(
  db: SQLite.SQLiteDatabase,
  query: string,
  testament?: 'OT' | 'NT',
  limit: number = 40,
  offset: number = 0
): Promise<SearchResult[]> {
  const rawTokens = query.trim().split(/\s+/).filter(Boolean);
  if (rawTokens.length === 0) return [];

  // Wrap tokens in quotes to prevent FTS5 syntax crashes on boolean operators (AND, OR, NOT) or punctuation
  const sanitizedTokens = rawTokens
    .map((t) => t.replace(/["*]/g, '').trim())
    .filter((t) => t.length > 0)
    .map((t) => `"${t}"*`);

  if (sanitizedTokens.length === 0) return [];
  const ftsQuery = sanitizedTokens.join(' ');

  try {
    let sql = `
      SELECT 
        v.id,
        v.book_id,
        b.name as book_name,
        v.chapter,
        v.verse,
        v.text,
        snippet(fts_verses, 0, '<mark>', '</mark>', '...', 15) as snippet
      FROM fts_verses
      JOIN verses v ON fts_verses.rowid = v.id
      JOIN books b ON v.book_id = b.id
      WHERE fts_verses MATCH ?
    `;

    const params: (string | number)[] = [ftsQuery];

    if (testament) {
      sql += ' AND b.testament = ?';
      params.push(testament);
    }

    sql += ' ORDER BY v.id ASC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const rows = await db.getAllAsync<{
      id: number;
      book_id: number;
      book_name: string;
      chapter: number;
      verse: number;
      text: string;
      snippet: string;
    }>(sql, params);

    return rows.map((r) => ({
      verseId: r.id,
      bookId: r.book_id,
      bookName: r.book_name,
      chapter: r.chapter,
      verse: r.verse,
      text: r.text,
      snippet: r.snippet,
      matchType: 'fts' as const,
    }));
  } catch (error) {
    console.warn('searchFTS warning:', error);
    return [];
  }
}

/**
 * Look up an archaic word definition from the dictionary table
 */
export async function lookupArchaicWord(
  db: SQLite.SQLiteDatabase,
  word: string
): Promise<ArchaicWord | null> {
  try {
    const row = await db.getFirstAsync<{
      id: number;
      word: string;
      modern_meaning: string;
      kjv_context: string | null;
      strongs_id: string | null;
    }>('SELECT id, word, modern_meaning, kjv_context, strongs_id FROM dictionary WHERE word = ? COLLATE NOCASE', [
      word.trim(),
    ]);

    if (!row) return null;

    return {
      id: row.id,
      word: row.word,
      modernMeaning: row.modern_meaning,
      kjvContext: row.kjv_context || undefined,
      strongsId: row.strongs_id || undefined,
    };
  } catch (error) {
    console.warn('lookupArchaicWord warning:', error);
    return null;
  }
}
