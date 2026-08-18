const ALL_BOOKS = [
  { id: 1, name: 'Genesis', abbreviation: 'Gen', totalChapters: 50 },
  { id: 9, name: '1 Samuel', abbreviation: '1Sam', totalChapters: 31 },
  { id: 10, name: '2 Samuel', abbreviation: '2Sam', totalChapters: 24 },
  { id: 11, name: '1 Kings', abbreviation: '1Kgs', totalChapters: 22 },
  { id: 12, name: '2 Kings', abbreviation: '2Kgs', totalChapters: 25 },
  { id: 19, name: 'Psalms', abbreviation: 'Ps', totalChapters: 150 },
  { id: 43, name: 'John', abbreviation: 'John', totalChapters: 21 },
  { id: 46, name: '1 Corinthians', abbreviation: '1Cor', totalChapters: 16 },
  { id: 47, name: '2 Corinthians', abbreviation: '2Cor', totalChapters: 13 },
  { id: 58, name: 'Hebrews', abbreviation: 'Heb', totalChapters: 13 },
  { id: 62, name: '1 John', abbreviation: '1John', totalChapters: 5 },
];

const BOOK_ALIASES = {
  gen: 'Genesis',
  exo: 'Exodus',
  sam: '1 Samuel',
  '1sam': '1 Samuel',
  '2sam': '2 Samuel',
  '1 sam': '1 Samuel',
  '2 sam': '2 Samuel',
  king: '1 Kings',
  kings: '1 Kings',
  '1ki': '1 Kings',
  '2ki': '2 Kings',
  '1 kings': '1 Kings',
  '2 kings': '2 Kings',
  ps: 'Psalms',
  psa: 'Psalms',
  psalm: 'Psalms',
  psalms: 'Psalms',
  cor: '1 Corinthians',
  corinthians: '1 Corinthians',
  '1cor': '1 Corinthians',
  '2cor': '2 Corinthians',
  '1 cor': '1 Corinthians',
  '2 cor': '2 Corinthians',
  '1 corinthians': '1 Corinthians',
  '2 corinthians': '2 Corinthians',
  heb: 'Hebrews',
  hebr: 'Hebrews',
  hebrew: 'Hebrews',
  hebrews: 'Hebrews',
  jn: 'John',
  jhn: 'John',
  john: 'John',
  '1jn': '1 John',
  '1 jn': '1 John',
  '1 john': '1 John',
};

function parseSmartReference(input, books) {
  if (!input || input.trim().length < 2) return null;
  const raw = input.trim();
  const normalized = raw.toLowerCase().replace(/[^a-z0-9\s:.]/g, '');

  // 1. Try matching against aliases (which includes unnumbered prefixes like "cor" -> "1 Corinthians")
  for (const [alias, bookName] of Object.entries(BOOK_ALIASES)) {
    if (normalized.startsWith(alias)) {
      const remaining = normalized.substring(alias.length).trim();
      const book = books.find((b) => b.name === bookName);
      if (book) {
        if (remaining.length === 0) {
          return { book, chapter: 1, isBookOnly: true };
        }
        const cvMatch = remaining.match(/^(\d+)(?:[:.\s](\d*))?$/);
        if (cvMatch) {
          const ch = parseInt(cvMatch[1], 10);
          const v = cvMatch[2] ? parseInt(cvMatch[2], 10) : undefined;
          if (ch >= 1 && ch <= book.totalChapters) {
            return { book, chapter: ch, verse: v, isBookOnly: false };
          }
        }
      }
    }
  }

  // 2. Try direct matching against books
  for (const book of books) {
    const bookNameLower = book.name.toLowerCase();
    const bookNameNoNum = bookNameLower.replace(/^[1-3]\s*/, '');
    
    if (normalized.startsWith(bookNameLower) || normalized.startsWith(bookNameNoNum)) {
      const matchLen = normalized.startsWith(bookNameLower) ? bookNameLower.length : bookNameNoNum.length;
      const remaining = normalized.substring(matchLen).trim();
      if (remaining.length === 0) {
        return { book, chapter: 1, isBookOnly: true };
      }
      const cvMatch = remaining.match(/^(\d+)(?:[:.\s](\d*))?$/);
      if (cvMatch) {
        const ch = parseInt(cvMatch[1], 10);
        const v = cvMatch[2] ? parseInt(cvMatch[2], 10) : undefined;
        if (ch >= 1 && ch <= book.totalChapters) {
          return { book, chapter: ch, verse: v, isBookOnly: false };
        }
      }
    }
  }

  return null;
}

console.log('Testing "cor":', parseSmartReference('cor', ALL_BOOKS));
console.log('Testing "cor 13":', parseSmartReference('cor 13', ALL_BOOKS));
console.log('Testing "cor 13:4":', parseSmartReference('cor 13:4', ALL_BOOKS));
console.log('Testing "2 cor 5":', parseSmartReference('2 cor 5', ALL_BOOKS));
console.log('Testing "heb 3:":', parseSmartReference('heb 3:', ALL_BOOKS));
console.log('Testing "psalms 23:1":', parseSmartReference('psalms 23:1', ALL_BOOKS));
console.log('Testing "sam 16":', parseSmartReference('sam 16', ALL_BOOKS));
