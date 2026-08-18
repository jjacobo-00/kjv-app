const BOOK_ALIASES = {
  gen: 'Genesis', ge: 'Genesis', gn: 'Genesis', genesis: 'Genesis',
  exo: 'Exodus', ex: 'Exodus', exodus: 'Exodus',
  lev: 'Leviticus', le: 'Leviticus', lv: 'Leviticus', leviticus: 'Leviticus',
  num: 'Numbers', nu: 'Numbers', nm: 'Numbers', numbers: 'Numbers',
  deu: 'Deuteronomy', dt: 'Deuteronomy', deuteronomy: 'Deuteronomy',
  jos: 'Joshua', joshua: 'Joshua',
  jdg: 'Judges', judges: 'Judges',
  rut: 'Ruth', ru: 'Ruth', ruth: 'Ruth',
  '1sa': '1 Samuel', '1s': '1 Samuel', '1 sam': '1 Samuel', '1 samuel': '1 Samuel',
  '2sa': '2 Samuel', '2s': '2 Samuel', '2 sam': '2 Samuel', '2 samuel': '2 Samuel',
  '1ki': '1 Kings', '1k': '1 Kings', '1 king': '1 Kings', '1 kings': '1 Kings',
  '2ki': '2 Kings', '2k': '2 Kings', '2 king': '2 Kings', '2 kings': '2 Kings',
  '1ch': '1 Chronicles', '1 chron': '1 Chronicles', '1 chronicles': '1 Chronicles',
  '2ch': '2 Chronicles', '2 chron': '2 Chronicles', '2 chronicles': '2 Chronicles',
  ezr: 'Ezra', ezra: 'Ezra',
  neh: 'Nehemiah', ne: 'Nehemiah', nehemiah: 'Nehemiah',
  est: 'Esther', es: 'Esther', esther: 'Esther',
  job: 'Job',
  psa: 'Psalms', ps: 'Psalms', psalm: 'Psalms', psalms: 'Psalms',
  pro: 'Proverbs', pr: 'Proverbs', prov: 'Proverbs', proverbs: 'Proverbs',
  ecc: 'Ecclesiastes', ec: 'Ecclesiastes', ecclesiastes: 'Ecclesiastes',
  sng: 'Song of Solomon', song: 'Song of Solomon', 'song of solomon': 'Song of Solomon',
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
  '1co': '1 Corinthians', '1cor': '1 Corinthians', '1 cor': '1 Corinthians', '1 corinthians': '1 Corinthians',
  '2co': '2 Corinthians', '2cor': '2 Corinthians', '2 cor': '2 Corinthians', '2 corinthians': '2 Corinthians',
  gal: 'Galatians', ga: 'Galatians', galatians: 'Galatians',
  eph: 'Ephesians', ephesians: 'Ephesians',
  php: 'Philippians', phil: 'Philippians', philippians: 'Philippians',
  col: 'Colossians', colossians: 'Colossians',
  '1th': '1 Thessalonians', '1thess': '1 Thessalonians', '1 thess': '1 Thessalonians', '1 thessalonians': '1 Thessalonians',
  '2th': '2 Thessalonians', '2thess': '2 Thessalonians', '2 thess': '2 Thessalonians', '2 thessalonians': '2 Thessalonians',
  '1ti': '1 Timothy', '1tim': '1 Timothy', '1 tim': '1 Timothy', '1 timothy': '1 Timothy',
  '2ti': '2 Timothy', '2tim': '2 Timothy', '2 tim': '2 Timothy', '2 timothy': '2 Timothy',
  tit: 'Titus', titus: 'Titus',
  phm: 'Philemon', philemon: 'Philemon',
  heb: 'Hebrews', hebr: 'Hebrews', hebrew: 'Hebrews', hebrews: 'Hebrews',
  jas: 'James', jm: 'James', james: 'James',
  '1pe': '1 Peter', '1pet': '1 Peter', '1 pet': '1 Peter', '1 peter': '1 Peter',
  '2pe': '2 Peter', '2pet': '2 Peter', '2 pet': '2 Peter', '2 peter': '2 Peter',
  '1jn': '1 John', '1 jn': '1 John', '1 john': '1 John',
  '2jn': '2 John', '2 jn': '2 John', '2 john': '2 John',
  '3jn': '3 John', '3 jn': '3 John', '3 john': '3 John',
  jud: 'Jude', jude: 'Jude',
  rev: 'Revelation', revelation: 'Revelation',
};

function parseScriptureReference(input, books) {
  if (!input || input.trim().length === 0) return null;

  const normalized = input.trim().toLowerCase();

  let bestMatch = null;

  const checkMatch = (str, book) => {
    const strLower = str.toLowerCase();
    if (normalized.startsWith(strLower)) {
      const nextChar = normalized.charAt(strLower.length);
      if (nextChar === '' || /[\s\d:.]/.test(nextChar)) {
        if (!bestMatch || strLower.length > bestMatch.matchLen) {
          bestMatch = { book, matchLen: strLower.length };
        }
      }
    }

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
  }

  for (const [alias, targetBookName] of Object.entries(BOOK_ALIASES)) {
    const book = books.find((b) => b.name === targetBookName);
    if (book) {
      checkMatch(alias, book);
    }
  }

  if (!bestMatch) {
    if (normalized.length >= 3) {
      for (const book of books) {
        if (book.name.toLowerCase().startsWith(normalized)) {
          return {
            book,
            chapter: 1,
            isBookOnly: true,
          };
        }
      }
    }
    return null;
  }

  const remaining = normalized.substring(bestMatch.matchLen).trim();

  if (remaining.length === 0) {
    return {
      book: bestMatch.book,
      chapter: 1,
      isBookOnly: true,
    };
  }

  // Matches "3", "3:", "3:16", "3 16", "3.16"
  const chapterVerseMatch = remaining.match(/^(\d+)(?:[:.\s](\d*))?$/);
  if (!chapterVerseMatch) {
    return {
      book: bestMatch.book,
      chapter: 1,
      isBookOnly: true,
    };
  }

  const chapterNum = parseInt(chapterVerseMatch[1], 10);
  const verseNum = (chapterVerseMatch[2] && chapterVerseMatch[2].length > 0) ? parseInt(chapterVerseMatch[2], 10) : undefined;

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

const mockBooks = [
  { id: 1, name: 'Genesis', abbreviation: 'Gen', totalChapters: 50 },
  { id: 58, name: 'Hebrews', abbreviation: 'Heb', totalChapters: 13 },
  { id: 43, name: 'John', abbreviation: 'John', totalChapters: 21 },
  { id: 46, name: '1 Corinthians', abbreviation: '1Cor', totalChapters: 16 },
];

console.log('Testing "Hebrew 3:":', parseScriptureReference('Hebrew 3:', mockBooks));
console.log('Testing "Hebrew 3:1":', parseScriptureReference('Hebrew 3:1', mockBooks));
console.log('Testing "Hebrew 3":', parseScriptureReference('Hebrew 3', mockBooks));
console.log('Testing "Hebrew":', parseScriptureReference('Hebrew', mockBooks));
