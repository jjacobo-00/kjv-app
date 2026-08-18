import { Book } from '../types';

export interface ParsedReference {
  book: Book;
  chapter: number;
  verse?: number;
  isBookOnly?: boolean;
}

const BOOK_ALIASES: Record<string, string> = {
  gen: 'Genesis', ge: 'Genesis', gn: 'Genesis', genesis: 'Genesis',
  exo: 'Exodus', ex: 'Exodus', exodus: 'Exodus',
  lev: 'Leviticus', le: 'Leviticus', lv: 'Leviticus', leviticus: 'Leviticus',
  num: 'Numbers', nu: 'Numbers', nm: 'Numbers', numbers: 'Numbers',
  deu: 'Deuteronomy', dt: 'Deuteronomy', deuteronomy: 'Deuteronomy',
  jos: 'Joshua', joshua: 'Joshua',
  jdg: 'Judges', judges: 'Judges',
  rut: 'Ruth', ru: 'Ruth', ruth: 'Ruth',
  sam: '1 Samuel', samuel: '1 Samuel',
  '1sa': '1 Samuel', '1s': '1 Samuel', '1 sam': '1 Samuel', '1 samuel': '1 Samuel',
  '2sa': '2 Samuel', '2s': '2 Samuel', '2 sam': '2 Samuel', '2 samuel': '2 Samuel',
  'i sam': '1 Samuel', 'ii sam': '2 Samuel', 'i samuel': '1 Samuel', 'ii samuel': '2 Samuel',
  king: '1 Kings', kings: '1 Kings',
  '1ki': '1 Kings', '1k': '1 Kings', '1 king': '1 Kings', '1 kings': '1 Kings',
  '2ki': '2 Kings', '2k': '2 Kings', '2 king': '2 Kings', '2 kings': '2 Kings',
  'i kings': '1 Kings', 'ii kings': '2 Kings', 'i king': '1 Kings', 'ii king': '2 Kings',
  chron: '1 Chronicles', chronicles: '1 Chronicles',
  '1ch': '1 Chronicles', '1 chron': '1 Chronicles', '1 chronicles': '1 Chronicles',
  '2ch': '2 Chronicles', '2 chron': '2 Chronicles', '2 chronicles': '2 Chronicles',
  'i chron': '1 Chronicles', 'ii chron': '2 Chronicles', 'i chronicles': '1 Chronicles', 'ii chronicles': '2 Chronicles',
  ezr: 'Ezra', ezra: 'Ezra',
  neh: 'Nehemiah', ne: 'Nehemiah', nehemiah: 'Nehemiah',
  est: 'Esther', es: 'Esther', esther: 'Esther',
  job: 'Job',
  psa: 'Psalms', ps: 'Psalms', psalm: 'Psalms', psalms: 'Psalms',
  pro: 'Proverbs', pr: 'Proverbs', prov: 'Proverbs', proverbs: 'Proverbs',
  ecc: 'Ecclesiastes', ec: 'Ecclesiastes', ecclesiastes: 'Ecclesiastes',
  sng: 'Song of Solomon', song: 'Song of Solomon', 'song of solomon': 'Song of Solomon', 'song of songs': 'Song of Solomon',
  canticles: 'Song of Solomon', canticle: 'Song of Solomon',
  isa: 'Isaiah', is: 'Isaiah', isaiah: 'Isaiah',
  jer: 'Jeremiah', jeremiah: 'Jeremiah',
  lam: 'Lamentations', lamentations: 'Lamentations',
  ezk: 'Ezekiel', eze: 'Ezekiel', ezekiel: 'Ezekiel',
  dan: 'Daniel', da: 'Daniel', daniel: 'Daniel',
  hos: 'Hosea', hosea: 'Hosea',
  jol: 'Joel', joel: 'Joel',
  amo: 'Amos', amos: 'Amos',
  oba: 'Obadiah', obadiah: 'Obadiah',
  jon: 'Jonah', jonah: 'Jonah',
  mic: 'Micah', micah: 'Micah',
  nam: 'Nahum', nahum: 'Nahum',
  hab: 'Habakkuk', habakkuk: 'Habakkuk',
  zep: 'Zephaniah', zephaniah: 'Zephaniah',
  hag: 'Haggai', haggai: 'Haggai',
  zec: 'Zechariah', zechariah: 'Zechariah',
  mal: 'Malachi', malachi: 'Malachi',
  mat: 'Matthew', mt: 'Matthew', matt: 'Matthew', matthew: 'Matthew',
  mrk: 'Mark', mk: 'Mark', mark: 'Mark',
  luk: 'Luke', lk: 'Luke', luke: 'Luke',
  jhn: 'John', jn: 'John', john: 'John',
  act: 'Acts', ac: 'Acts', acts: 'Acts',
  rom: 'Romans', ro: 'Romans', rm: 'Romans', romans: 'Romans',
  cor: '1 Corinthians', corinthians: '1 Corinthians',
  '1co': '1 Corinthians', '1cor': '1 Corinthians', '1 cor': '1 Corinthians', '1 corinthians': '1 Corinthians',
  '2co': '2 Corinthians', '2cor': '2 Corinthians', '2 cor': '2 Corinthians', '2 corinthians': '2 Corinthians',
  'i cor': '1 Corinthians', 'ii cor': '2 Corinthians', 'i corinthians': '1 Corinthians', 'ii corinthians': '2 Corinthians',
  gal: 'Galatians', ga: 'Galatians', galatians: 'Galatians',
  eph: 'Ephesians', ephesians: 'Ephesians',
  php: 'Philippians', phil: 'Philippians', philippians: 'Philippians',
  col: 'Colossians', colossians: 'Colossians',
  thess: '1 Thessalonians', thessalonians: '1 Thessalonians',
  '1th': '1 Thessalonians', '1thess': '1 Thessalonians', '1 thess': '1 Thessalonians', '1 thessalonians': '1 Thessalonians',
  '2th': '2 Thessalonians', '2thess': '2 Thessalonians', '2 thess': '2 Thessalonians', '2 thessalonians': '2 Thessalonians',
  'i thess': '1 Thessalonians', 'ii thess': '2 Thessalonians', 'i thessalonians': '1 Thessalonians', 'ii thessalonians': '2 Thessalonians',
  tim: '1 Timothy', timothy: '1 Timothy',
  '1ti': '1 Timothy', '1tim': '1 Timothy', '1 tim': '1 Timothy', '1 timothy': '1 Timothy',
  '2ti': '2 Timothy', '2tim': '2 Timothy', '2 tim': '2 Timothy', '2 timothy': '2 Timothy',
  'i tim': '1 Timothy', 'ii tim': '2 Timothy', 'i timothy': '1 Timothy', 'ii timothy': '2 Timothy',
  tit: 'Titus', titus: 'Titus',
  phm: 'Philemon', philemon: 'Philemon',
  heb: 'Hebrews', hebr: 'Hebrews', hebrew: 'Hebrews', hebrews: 'Hebrews',
  jas: 'James', jm: 'James', james: 'James',
  pet: '1 Peter', peter: '1 Peter',
  '1pe': '1 Peter', '1pet': '1 Peter', '1 pet': '1 Peter', '1 peter': '1 Peter',
  '2pe': '2 Peter', '2pet': '2 Peter', '2 pet': '2 Peter', '2 peter': '2 Peter',
  'i pet': '1 Peter', 'ii pet': '2 Peter', 'i peter': '1 Peter', 'ii peter': '2 Peter',
  '1jn': '1 John', '1 jn': '1 John', '1 john': '1 John',
  '2jn': '2 John', '2 jn': '2 John', '2 john': '2 John',
  '3jn': '3 John', '3 jn': '3 John', '3 john': '3 John',
  'i jn': '1 John', 'ii jn': '2 John', 'iii jn': '3 John',
  'i john': '1 John', 'ii john': '2 John', 'iii john': '3 John',
  jud: 'Jude', jude: 'Jude',
  rev: 'Revelation', revelation: 'Revelation',
};

/**
 * Finds all candidate books matching single-character or multi-character query (e.g. "R", "H", "cor", "john")
 */
export function findRecommendedBooks(input: string, books: Book[]): Book[] {
  if (!input || input.trim().length === 0) return [];
  const normalized = input.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (normalized.length === 0) return [];

  const exactStarts: Book[] = [];
  const noNumStarts: Book[] = [];
  const otherMatches: Book[] = [];

  for (const book of books) {
    const nameLower = book.name.toLowerCase();
    const abbrLower = book.abbreviation.toLowerCase();
    const nameNoNum = nameLower.replace(/^[1-3]\s*/, '');
    const abbrNoNum = abbrLower.replace(/^[1-3]\s*/, '');

    if (nameLower.startsWith(normalized) || abbrLower.startsWith(normalized)) {
      exactStarts.push(book);
    } else if (nameNoNum.startsWith(normalized) || abbrNoNum.startsWith(normalized)) {
      noNumStarts.push(book);
    } else if (nameLower.includes(normalized)) {
      otherMatches.push(book);
    }
  }

  return [...exactStarts, ...noNumStarts, ...otherMatches];
}

/**
 * Parses user input like "Hebrew 3:", "cor 13", "Rom 8:28", "Jn 3:16", "1 Cor 13", "Gen"
 */
export function parseScriptureReference(input: string, books: Book[]): ParsedReference | null {
  if (!input || input.trim().length === 0) return null;

  const normalized = input.trim().toLowerCase();

  let bestMatch = null as { book: Book; matchLen: number } | null;

  const checkMatch = (str: string, book: Book) => {
    const strLower = str.toLowerCase();
    if (normalized.startsWith(strLower)) {
      const nextChar = normalized.charAt(strLower.length);
      if (nextChar === '' || /[\s\d:.]/.test(nextChar)) {
        if (!bestMatch || strLower.length > bestMatch.matchLen) {
          bestMatch = { book, matchLen: strLower.length };
        }
      }
    }

    // Also test unspaced match e.g. "1cor" against "1 cor 13"
    const strNoSpace = strLower.replace(/\s+/g, '');
    const normNoSpace = normalized.replace(/\s+/g, '');
    if (normNoSpace.startsWith(strNoSpace)) {
      const match = normalized.match(new RegExp('^' + strLower.replace(/([1-3])\s*/, '$1\\s*'), 'i'));
      if (match) {
        const len = match[0].length;
        if (!bestMatch || len > bestMatch.matchLen) {
          bestMatch = { book, matchLen: len };
        }
      }
    }
  };

  for (const book of books) {
    checkMatch(book.name, book);
    checkMatch(book.abbreviation, book);
    // Also check without numbered prefix e.g. "corinthians" matching "1 Corinthians"
    const nameNoNum = book.name.replace(/^[1-3]\s*/, '');
    checkMatch(nameNoNum, book);
  }

  for (const [alias, targetBookName] of Object.entries(BOOK_ALIASES)) {
    const book = books.find((b) => b.name === targetBookName);
    if (book) {
      checkMatch(alias, book);
    }
  }

  if (!bestMatch) {
    if (normalized.length >= 1) {
      const candidates = findRecommendedBooks(normalized, books);
      if (candidates.length > 0) {
        return {
          book: candidates[0],
          chapter: 1,
          isBookOnly: true,
        };
      }
    }
    return null;
  }

  const remaining = normalized.substring(bestMatch.matchLen).trim();

  // If no chapter number was typed, suggest the book starting at Chapter 1
  if (remaining.length === 0) {
    return {
      book: bestMatch.book,
      chapter: 1,
      isBookOnly: true,
    };
  }

  // Matches "3", "3:", "3:16", "3:16-18", "3 16", "3.16"
  const chapterVerseMatch = remaining.match(/^(\d+)(?:[:.\s](\d+)(?:-\d+)?)?$/);
  if (!chapterVerseMatch) {
    return {
      book: bestMatch.book,
      chapter: 1,
      isBookOnly: true,
    };
  }

  let chapterNum = parseInt(chapterVerseMatch[1], 10);
  let verseNum =
    chapterVerseMatch[2] && chapterVerseMatch[2].length > 0
      ? parseInt(chapterVerseMatch[2], 10)
      : undefined;

  // Single-chapter books handling: e.g. Jude 24 or Philemon 5
  if (bestMatch.book.totalChapters === 1) {
    if (verseNum === undefined && chapterNum > 1) {
      verseNum = chapterNum;
      chapterNum = 1;
    }
  }

  if (chapterNum > bestMatch.book.totalChapters || chapterNum < 1) {
    return {
      book: bestMatch.book,
      chapter: 1,
      isBookOnly: true,
    };
  }

  return {
    book: bestMatch.book,
    chapter: chapterNum,
    verse: verseNum,
    isBookOnly: false,
  };
}
