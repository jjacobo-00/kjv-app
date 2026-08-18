const ALL_BOOKS = [
  { id: 1, name: 'Genesis', abbreviation: 'Gen', totalChapters: 50 },
  { id: 2, name: 'Exodus', abbreviation: 'Exo', totalChapters: 40 },
  { id: 3, name: 'Leviticus', abbreviation: 'Lev', totalChapters: 27 },
  { id: 4, name: 'Numbers', abbreviation: 'Num', totalChapters: 36 },
  { id: 5, name: 'Deuteronomy', abbreviation: 'Deu', totalChapters: 34 },
  { id: 6, name: 'Joshua', abbreviation: 'Josh', totalChapters: 24 },
  { id: 7, name: 'Judges', abbreviation: 'Judg', totalChapters: 21 },
  { id: 8, name: 'Ruth', abbreviation: 'Ruth', totalChapters: 4 },
  { id: 9, name: '1 Samuel', abbreviation: '1Sam', totalChapters: 31 },
  { id: 10, name: '2 Samuel', abbreviation: '2Sam', totalChapters: 24 },
  { id: 11, name: '1 Kings', abbreviation: '1Kgs', totalChapters: 22 },
  { id: 12, name: '2 Kings', abbreviation: '2Kgs', totalChapters: 25 },
  { id: 13, name: '1 Chronicles', abbreviation: '1Chr', totalChapters: 29 },
  { id: 14, name: '2 Chronicles', abbreviation: '2Chr', totalChapters: 36 },
  { id: 15, name: 'Ezra', abbreviation: 'Ezra', totalChapters: 10 },
  { id: 16, name: 'Nehemiah', abbreviation: 'Neh', totalChapters: 13 },
  { id: 17, name: 'Esther', abbreviation: 'Esth', totalChapters: 10 },
  { id: 18, name: 'Job', abbreviation: 'Job', totalChapters: 42 },
  { id: 19, name: 'Psalms', abbreviation: 'Ps', totalChapters: 150 },
  { id: 20, name: 'Proverbs', abbreviation: 'Prov', totalChapters: 31 },
  { id: 21, name: 'Ecclesiastes', abbreviation: 'Eccl', totalChapters: 12 },
  { id: 22, name: 'Song of Solomon', abbreviation: 'Song', totalChapters: 8 },
  { id: 23, name: 'Isaiah', abbreviation: 'Isa', totalChapters: 66 },
  { id: 24, name: 'Jeremiah', abbreviation: 'Jer', totalChapters: 52 },
  { id: 25, name: 'Lamentations', abbreviation: 'Lam', totalChapters: 5 },
  { id: 26, name: 'Ezekiel', abbreviation: 'Ezek', totalChapters: 48 },
  { id: 27, name: 'Daniel', abbreviation: 'Dan', totalChapters: 12 },
  { id: 28, name: 'Hosea', abbreviation: 'Hos', totalChapters: 14 },
  { id: 29, name: 'Joel', abbreviation: 'Joel', totalChapters: 3 },
  { id: 30, name: 'Amos', abbreviation: 'Amos', totalChapters: 9 },
  { id: 31, name: 'Obadiah', abbreviation: 'Obad', totalChapters: 1 },
  { id: 32, name: 'Jonah', abbreviation: 'Jonah', totalChapters: 4 },
  { id: 33, name: 'Micah', abbreviation: 'Mic', totalChapters: 7 },
  { id: 34, name: 'Nahum', abbreviation: 'Nah', totalChapters: 3 },
  { id: 35, name: 'Habakkuk', abbreviation: 'Hab', totalChapters: 3 },
  { id: 36, name: 'Zephaniah', abbreviation: 'Zeph', totalChapters: 3 },
  { id: 37, name: 'Haggai', abbreviation: 'Hag', totalChapters: 2 },
  { id: 38, name: 'Zechariah', abbreviation: 'Zech', totalChapters: 14 },
  { id: 39, name: 'Malachi', abbreviation: 'Mal', totalChapters: 4 },
  { id: 40, name: 'Matthew', abbreviation: 'Matt', totalChapters: 28 },
  { id: 41, name: 'Mark', abbreviation: 'Mark', totalChapters: 16 },
  { id: 42, name: 'Luke', abbreviation: 'Luke', totalChapters: 24 },
  { id: 43, name: 'John', abbreviation: 'John', totalChapters: 21 },
  { id: 44, name: 'Acts', abbreviation: 'Acts', totalChapters: 28 },
  { id: 45, name: 'Romans', abbreviation: 'Rom', totalChapters: 16 },
  { id: 46, name: '1 Corinthians', abbreviation: '1Cor', totalChapters: 16 },
  { id: 47, name: '2 Corinthians', abbreviation: '2Cor', totalChapters: 13 },
  { id: 48, name: 'Galatians', abbreviation: 'Gal', totalChapters: 6 },
  { id: 49, name: 'Ephesians', abbreviation: 'Eph', totalChapters: 6 },
  { id: 50, name: 'Philippians', abbreviation: 'Phil', totalChapters: 4 },
  { id: 51, name: 'Colossians', abbreviation: 'Col', totalChapters: 4 },
  { id: 52, name: '1 Thessalonians', abbreviation: '1Thess', totalChapters: 5 },
  { id: 53, name: '2 Thessalonians', abbreviation: '2Thess', totalChapters: 3 },
  { id: 54, name: '1 Timothy', abbreviation: '1Tim', totalChapters: 6 },
  { id: 55, name: '2 Timothy', abbreviation: '2Tim', totalChapters: 4 },
  { id: 56, name: 'Titus', abbreviation: 'Titus', totalChapters: 3 },
  { id: 57, name: 'Philemon', abbreviation: 'Phlm', totalChapters: 1 },
  { id: 58, name: 'Hebrews', abbreviation: 'Heb', totalChapters: 13 },
  { id: 59, name: 'James', abbreviation: 'Jas', totalChapters: 5 },
  { id: 60, name: '1 Peter', abbreviation: '1Pet', totalChapters: 5 },
  { id: 61, name: '2 Peter', abbreviation: '2Pet', totalChapters: 3 },
  { id: 62, name: '1 John', abbreviation: '1John', totalChapters: 5 },
  { id: 63, name: '2 John', abbreviation: '2John', totalChapters: 1 },
  { id: 64, name: '3 John', abbreviation: '3John', totalChapters: 1 },
  { id: 65, name: 'Jude', abbreviation: 'Jude', totalChapters: 1 },
  { id: 66, name: 'Revelation', abbreviation: 'Rev', totalChapters: 22 },
];

function findRecommendedBooks(input, books) {
  if (!input || input.trim().length === 0) return [];
  const normalized = input.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (normalized.length === 0) return [];

  const exactStarts = [];
  const noNumStarts = [];
  const otherMatches = [];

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

console.log('Typing "R":', findRecommendedBooks('R', ALL_BOOKS).map(b => b.name));
console.log('Typing "H":', findRecommendedBooks('H', ALL_BOOKS).map(b => b.name));
console.log('Typing "J":', findRecommendedBooks('J', ALL_BOOKS).map(b => b.name));
console.log('Typing "C":', findRecommendedBooks('C', ALL_BOOKS).map(b => b.name));
console.log('Typing "cor":', findRecommendedBooks('cor', ALL_BOOKS).map(b => b.name));
console.log('Typing "sam":', findRecommendedBooks('sam', ALL_BOOKS).map(b => b.name));
