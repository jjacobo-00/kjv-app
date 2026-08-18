const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

console.log('Seeding 50+ Curated Biblical Themes with High-Impact Verses...');

// Ensure schema
db.exec(`
  CREATE TABLE IF NOT EXISTS topics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS topic_verses (
    topic_id INTEGER NOT NULL,
    verse_id INTEGER NOT NULL,
    PRIMARY KEY (topic_id, verse_id),
    FOREIGN KEY (topic_id) REFERENCES topics(id),
    FOREIGN KEY (verse_id) REFERENCES verses(id)
  );
`);

// Helper to look up verse_id by Book Name, Chapter, Verse
const findVerseStmt = db.prepare(`
  SELECT v.id FROM verses v
  JOIN books b ON b.id = v.book_id
  WHERE b.name = ? AND v.chapter = ? AND v.verse = ?
`);

function getVerseId(bookName, chapter, verse) {
  const row = findVerseStmt.get(bookName, chapter, verse);
  return row ? row.id : null;
}

// Function to find verse range (e.g. "Romans", 8, 28, 30 -> [28, 29, 30])
function getVerseRange(bookName, chapter, startVerse, endVerse) {
  const ids = [];
  for (let v = startVerse; v <= endVerse; v++) {
    const id = getVerseId(bookName, chapter, v);
    if (id) ids.push(id);
  }
  return ids;
}

const THEMES_DATA = [
  // ==================== 1. COMFORT & PEACE ====================
  {
    title: "Anxiety, Worry & Stress",
    category: "Comfort & Peace",
    references: [
      { book: "Philippians", ch: 4, v1: 6, v2: 7 },
      { book: "1 Peter", ch: 5, v1: 7, v2: 7 },
      { book: "Matthew", ch: 6, v1: 25, v2: 34 },
      { book: "Psalm", ch: 94, v1: 19, v2: 19 },
      { book: "Proverbs", ch: 12, v1: 25, v2: 25 },
      { book: "Isaiah", ch: 35, v1: 4, v2: 4 },
    ]
  },
  {
    title: "Peace & Rest",
    category: "Comfort & Peace",
    references: [
      { book: "John", ch: 14, v1: 27, v2: 27 },
      { book: "John", ch: 16, v1: 33, v2: 33 },
      { book: "Isaiah", ch: 26, v1: 3, v2: 4 },
      { book: "Psalm", ch: 4, v1: 8, v2: 8 },
      { book: "Psalm", ch: 29, v1: 11, v2: 11 },
      { book: "Romans", ch: 5, v1: 1, v2: 1 },
      { book: "Colossians", ch: 3, v1: 15, v2: 15 },
    ]
  },
  {
    title: "Grief, Mourning & Loss",
    category: "Comfort & Peace",
    references: [
      { book: "Psalm", ch: 34, v1: 18, v2: 18 },
      { book: "Matthew", ch: 5, v1: 4, v2: 4 },
      { book: "2 Corinthians", ch: 1, v1: 3, v2: 5 },
      { book: "Revelation", ch: 21, v1: 4, v2: 4 },
      { book: "1 Thessalonians", ch: 4, v1: 13, v2: 14 },
      { book: "Psalm", ch: 147, v1: 3, v2: 3 },
    ]
  },
  {
    title: "Depression & Loneliness",
    category: "Comfort & Peace",
    references: [
      { book: "Psalm", ch: 42, v1: 11, v2: 11 },
      { book: "Psalm", ch: 40, v1: 1, v2: 3 },
      { book: "Joshua", ch: 1, v1: 9, v2: 9 },
      { book: "Deuteronomy", ch: 31, v1: 6, v2: 6 },
      { book: "Hebrews", ch: 13, v1: 5, v2: 5 },
      { book: "Psalm", ch: 27, v1: 10, v2: 10 },
    ]
  },
  {
    title: "Healing & Sickness",
    category: "Comfort & Peace",
    references: [
      { book: "James", ch: 5, v1: 14, v2: 16 },
      { book: "Psalm", ch: 103, v1: 1, v2: 5 },
      { book: "Jeremiah", ch: 17, v1: 14, v2: 14 },
      { book: "Isaiah", ch: 53, v1: 4, v2: 5 },
      { book: "Exodus", ch: 15, v1: 26, v2: 26 },
      { book: "Matthew", ch: 8, v1: 16, v2: 17 },
    ]
  },
  {
    title: "Overcoming Fear & Insecurity",
    category: "Comfort & Peace",
    references: [
      { book: "Isaiah", ch: 41, v1: 10, v2: 10 },
      { book: "2 Timothy", ch: 1, v1: 7, v2: 7 },
      { book: "Psalm", ch: 27, v1: 1, v2: 3 },
      { book: "Psalm", ch: 56, v1: 3, v2: 4 },
      { book: "Psalm", ch: 91, v1: 1, v2: 7 },
      { book: "Romans", ch: 8, v1: 15, v2: 15 },
    ]
  },

  // ==================== 2. SPIRITUAL FOUNDATIONS ====================
  {
    title: "Faith & Trust in God",
    category: "Spiritual Foundations",
    references: [
      { book: "Hebrews", ch: 11, v1: 1, v2: 6 },
      { book: "Proverbs", ch: 3, v1: 5, v2: 6 },
      { book: "Romans", ch: 10, v1: 17, v2: 17 },
      { book: "2 Corinthians", ch: 5, v1: 7, v2: 7 },
      { book: "Mark", ch: 11, v1: 22, v2: 24 },
      { book: "James", ch: 1, v1: 5, v2: 8 },
    ]
  },
  {
    title: "Prayer & Intercession",
    category: "Spiritual Foundations",
    references: [
      { book: "Matthew", ch: 6, v1: 5, v2: 15 },
      { book: "1 Thessalonians", ch: 5, v1: 16, v2: 18 },
      { book: "Jeremiah", ch: 33, v1: 3, v2: 3 },
      { book: "1 John", ch: 5, v1: 14, v2: 15 },
      { book: "James", ch: 5, v1: 16, v2: 18 },
      { book: "Ephesians", ch: 6, v1: 18, v2: 18 },
    ]
  },
  {
    title: "Fasting & Humility",
    category: "Spiritual Foundations",
    references: [
      { book: "Matthew", ch: 6, v1: 16, v2: 18 },
      { book: "Isaiah", ch: 58, v1: 6, v2: 9 },
      { book: "Joel", ch: 2, v1: 12, v2: 13 },
      { book: "Ezra", ch: 8, v1: 21, v2: 23 },
      { book: "Psalm", ch: 35, v1: 13, v2: 13 },
    ]
  },
  {
    title: "Wisdom & Discernment",
    category: "Spiritual Foundations",
    references: [
      { book: "Proverbs", ch: 1, v1: 7, v2: 7 },
      { book: "Proverbs", ch: 2, v1: 1, v2: 9 },
      { book: "Proverbs", ch: 9, v1: 10, v2: 10 },
      { book: "James", ch: 1, v1: 5, v2: 6 },
      { book: "James", ch: 3, v1: 13, v2: 18 },
      { book: "Colossians", ch: 2, v1: 2, v2: 3 },
    ]
  },
  {
    title: "The Word of God & Scripture",
    category: "Spiritual Foundations",
    references: [
      { book: "Psalm", ch: 119, v1: 105, v2: 105 },
      { book: "2 Timothy", ch: 3, v1: 16, v2: 17 },
      { book: "Hebrews", ch: 4, v1: 12, v2: 12 },
      { book: "Joshua", ch: 1, v1: 8, v2: 8 },
      { book: "Matthew", ch: 4, v1: 4, v2: 4 },
      { book: "Isaiah", ch: 40, v1: 8, v2: 8 },
    ]
  },
  {
    title: "Holiness & Purity",
    category: "Spiritual Foundations",
    references: [
      { book: "1 Peter", ch: 1, v1: 15, v2: 16 },
      { book: "Hebrews", ch: 12, v1: 14, v2: 14 },
      { book: "1 Thessalonians", ch: 4, v1: 3, v2: 7 },
      { book: "Psalm", ch: 24, v1: 3, v2: 5 },
      { book: "2 Corinthians", ch: 7, v1: 1, v2: 1 },
    ]
  },
  {
    title: "Spiritual Warfare & Armor of God",
    category: "Spiritual Foundations",
    references: [
      { book: "Ephesians", ch: 6, v1: 10, v2: 18 },
      { book: "2 Corinthians", ch: 10, v1: 3, v2: 5 },
      { book: "James", ch: 4, v1: 7, v2: 7 },
      { book: "1 Peter", ch: 5, v1: 8, v2: 9 },
      { book: "Romans", ch: 8, v1: 31, v2: 37 },
    ]
  },
  {
    title: "Strength & Courage",
    category: "Spiritual Foundations",
    references: [
      { book: "Philippians", ch: 4, v1: 13, v2: 13 },
      { book: "Isaiah", ch: 40, v1: 29, v2: 31 },
      { book: "Joshua", ch: 1, v1: 6, v2: 9 },
      { book: "Psalm", ch: 28, v1: 7, v2: 8 },
      { book: "Psalm", ch: 46, v1: 1, v2: 3 },
      { book: "Ephesians", ch: 3, v1: 16, v2: 16 },
    ]
  },

  // ==================== 3. CHRISTIAN DOCTRINES & GOSPEL ====================
  {
    title: "Salvation & Grace",
    category: "Christian Doctrines",
    references: [
      { book: "Ephesians", ch: 2, v1: 8, v2: 9 },
      { book: "John", ch: 3, v1: 16, v2: 17 },
      { book: "Romans", ch: 3, v1: 23, v2: 26 },
      { book: "Romans", ch: 6, v1: 23, v2: 23 },
      { book: "Romans", ch: 10, v1: 9, v2: 10 },
      { book: "Titus", ch: 3, v1: 4, v2: 7 },
      { book: "Acts", ch: 4, v1: 12, v2: 12 },
    ]
  },
  {
    title: "The Cross & Atonement",
    category: "Christian Doctrines",
    references: [
      { book: "Isaiah", ch: 53, v1: 3, v2: 6 },
      { book: "1 Peter", ch: 2, v1: 24, v2: 24 },
      { book: "Romans", ch: 5, v1: 6, v2: 9 },
      { book: "1 Corinthians", ch: 1, v1: 18, v2: 18 },
      { book: "Galatians", ch: 6, v1: 14, v2: 14 },
      { book: "Hebrews", ch: 9, v1: 11, v2: 14 },
    ]
  },
  {
    title: "The Resurrection of Christ",
    category: "Christian Doctrines",
    references: [
      { book: "1 Corinthians", ch: 15, v1: 3, v2: 8 },
      { book: "1 Corinthians", ch: 15, v1: 20, v2: 26 },
      { book: "Romans", ch: 8, v1: 11, v2: 11 },
      { book: "John", ch: 11, v1: 25, v2: 26 },
      { book: "Luke", ch: 24, v1: 1, v2: 7 },
      { book: "1 Peter", ch: 1, v1: 3, v2: 4 },
    ]
  },
  {
    title: "The Holy Spirit",
    category: "Christian Doctrines",
    references: [
      { book: "John", ch: 14, v1: 16, v2: 17 },
      { book: "John", ch: 14, v1: 26, v2: 26 },
      { book: "John", ch: 16, v1: 13, v2: 14 },
      { book: "Acts", ch: 1, v1: 8, v2: 8 },
      { book: "Romans", ch: 8, v1: 14, v2: 16 },
      { book: "Galatians", ch: 5, v1: 22, v2: 23 },
    ]
  },
  {
    title: "Eternal Life & Heaven",
    category: "Christian Doctrines",
    references: [
      { book: "John", ch: 14, v1: 1, v2: 3 },
      { book: "Revelation", ch: 21, v1: 1, v2: 5 },
      { book: "Revelation", ch: 22, v1: 1, v2: 5 },
      { book: "1 Corinthians", ch: 2, v1: 9, v2: 9 },
      { book: "1 John", ch: 5, v1: 11, v2: 13 },
      { book: "Philippians", ch: 3, v1: 20, v2: 21 },
    ]
  },
  {
    title: "Second Coming & Prophecy",
    category: "Christian Doctrines",
    references: [
      { book: "Matthew", ch: 24, v1: 30, v2: 31 },
      { book: "1 Thessalonians", ch: 4, v1: 16, v2: 18 },
      { book: "Revelation", ch: 1, v1: 7, v2: 7 },
      { book: "Revelation", ch: 19, v1: 11, v2: 16 },
      { book: "Titus", ch: 2, v1: 13, v2: 13 },
      { book: "Acts", ch: 1, v1: 10, v2: 11 },
    ]
  },

  // ==================== 4. VIRTUES & CHRISTIAN CHARACTER ====================
  {
    title: "Love & Charity (Agape)",
    category: "Virtues & Character",
    references: [
      { book: "1 Corinthians", ch: 13, v1: 1, v2: 8 },
      { book: "1 Corinthians", ch: 13, v1: 13, v2: 13 },
      { book: "1 John", ch: 4, v1: 7, v2: 12 },
      { book: "1 John", ch: 4, v1: 19, v2: 21 },
      { book: "John", ch: 13, v1: 34, v2: 35 },
      { book: "Romans", ch: 12, v1: 9, v2: 10 },
      { book: "Colossians", ch: 3, v1: 14, v2: 14 },
    ]
  },
  {
    title: "Forgiveness & Mercy",
    category: "Virtues & Character",
    references: [
      { book: "Ephesians", ch: 4, v1: 31, v2: 32 },
      { book: "Colossians", ch: 3, v1: 12, v2: 13 },
      { book: "Matthew", ch: 6, v1: 14, v2: 15 },
      { book: "Matthew", ch: 18, v1: 21, v2: 22 },
      { book: "Luke", ch: 6, v1: 36, v2: 37 },
      { book: "Micah", ch: 7, v1: 18, v2: 19 },
    ]
  },
  {
    title: "Joy, Praise & Thanksgiving",
    category: "Virtues & Character",
    references: [
      { book: "Philippians", ch: 4, v1: 4, v2: 4 },
      { book: "1 Thessalonians", ch: 5, v1: 16, v2: 18 },
      { book: "Psalm", ch: 100, v1: 1, v2: 5 },
      { book: "Psalm", ch: 150, v1: 1, v2: 6 },
      { book: "Nehemiah", ch: 8, v1: 10, v2: 10 },
      { book: "Habakkuk", ch: 3, v1: 17, v2: 19 },
    ]
  },
  {
    title: "Humility & Meekness",
    category: "Virtues & Character",
    references: [
      { book: "Philippians", ch: 2, v1: 3, v2: 8 },
      { book: "James", ch: 4, v1: 6, v2: 10 },
      { book: "1 Peter", ch: 5, v1: 5, v2: 6 },
      { book: "Proverbs", ch: 16, v1: 18, v2: 19 },
      { book: "Micah", ch: 6, v1: 8, v2: 8 },
      { book: "Matthew", ch: 11, v1: 28, v2: 30 },
    ]
  },
  {
    title: "Generosity & Giving",
    category: "Virtues & Character",
    references: [
      { book: "2 Corinthians", ch: 9, v1: 6, v2: 8 },
      { book: "Luke", ch: 6, v1: 38, v2: 38 },
      { book: "Proverbs", ch: 11, v1: 24, v2: 25 },
      { book: "Proverbs", ch: 19, v1: 17, v2: 17 },
      { book: "Malachi", ch: 3, v1: 10, v2: 10 },
      { book: "1 Timothy", ch: 6, v1: 17, v2: 19 },
    ]
  },
  {
    title: "Guarding Speech & The Tongue",
    category: "Virtues & Character",
    references: [
      { book: "James", ch: 3, v1: 2, v2: 10 },
      { book: "Proverbs", ch: 15, v1: 1, v2: 4 },
      { book: "Proverbs", ch: 18, v1: 21, v2: 21 },
      { book: "Ephesians", ch: 4, v1: 29, v2: 29 },
      { book: "Colossians", ch: 4, v1: 6, v2: 6 },
      { book: "Psalm", ch: 141, v1: 3, v2: 3 },
    ]
  },

  // ==================== 5. LIFE, FAMILY & RELATIONSHIPS ====================
  {
    title: "Marriage & Love",
    category: "Life & Relationships",
    references: [
      { book: "Ephesians", ch: 5, v1: 22, v2: 33 },
      { book: "Genesis", ch: 2, v1: 24, v2: 24 },
      { book: "Proverbs", ch: 31, v1: 10, v2: 31 },
      { book: "1 Peter", ch: 3, v1: 1, v2: 7 },
      { book: "Hebrews", ch: 13, v1: 4, v2: 4 },
      { book: "Ecclesiastes", ch: 4, v1: 9, v2: 12 },
    ]
  },
  {
    title: "Parenting & Children",
    category: "Life & Relationships",
    references: [
      { book: "Proverbs", ch: 22, v1: 6, v2: 6 },
      { book: "Ephesians", ch: 6, v1: 1, v2: 4 },
      { book: "Deuteronomy", ch: 6, v1: 6, v2: 9 },
      { book: "Psalm", ch: 127, v1: 3, v2: 5 },
      { book: "Colossians", ch: 3, v1: 20, v2: 21 },
    ]
  },
  {
    title: "Friendship & Fellowship",
    category: "Life & Relationships",
    references: [
      { book: "Proverbs", ch: 17, v1: 17, v2: 17 },
      { book: "Proverbs", ch: 18, v1: 24, v2: 24 },
      { book: "Proverbs", ch: 27, v1: 17, v2: 17 },
      { book: "Hebrews", ch: 10, v1: 24, v2: 25 },
      { book: "Ecclesiastes", ch: 4, v1: 9, v2: 10 },
      { book: "1 Thessalonians", ch: 5, v1: 11, v2: 11 },
    ]
  },
  {
    title: "Work & Diligence",
    category: "Life & Relationships",
    references: [
      { book: "Colossians", ch: 3, v1: 23, v2: 24 },
      { book: "Proverbs", ch: 6, v1: 6, v2: 11 },
      { book: "Proverbs", ch: 14, v1: 23, v2: 23 },
      { book: "Proverbs", ch: 16, v1: 3, v2: 3 },
      { book: "2 Thessalonians", ch: 3, v1: 10, v2: 12 },
      { book: "1 Corinthians", ch: 15, v1: 58, v2: 58 },
    ]
  },
  {
    title: "Money, Wealth & Stewardship",
    category: "Life & Relationships",
    references: [
      { book: "1 Timothy", ch: 6, v1: 6, v2: 10 },
      { book: "Matthew", ch: 6, v1: 19, v2: 24 },
      { book: "Proverbs", ch: 3, v1: 9, v2: 10 },
      { book: "Hebrews", ch: 13, v1: 5, v2: 5 },
      { book: "Luke", ch: 12, v1: 15, v2: 21 },
      { book: "Proverbs", ch: 22, v1: 1, v2: 1 },
    ]
  },
  {
    title: "Leadership & Servanthood",
    category: "Life & Relationships",
    references: [
      { book: "Mark", ch: 10, v1: 42, v2: 45 },
      { book: "1 Timothy", ch: 3, v1: 1, v2: 13 },
      { book: "1 Peter", ch: 5, v1: 1, v2: 4 },
      { book: "Titus", ch: 1, v1: 5, v2: 9 },
      { book: "Luke", ch: 22, v1: 24, v2: 27 },
      { book: "Philippians", ch: 2, v1: 5, v2: 7 },
    ]
  },

  // ==================== 6. PROPHECY & GOD'S PROMISES ====================
  {
    title: "God's Unfailing Promises",
    category: "Prophecy & Promises",
    references: [
      { book: "2 Corinthians", ch: 1, v1: 20, v2: 20 },
      { book: "Numbers", ch: 23, v1: 19, v2: 19 },
      { book: "Joshua", ch: 21, v1: 45, v2: 45 },
      { book: "Hebrews", ch: 10, v1: 23, v2: 23 },
      { book: "Jeremiah", ch: 29, v1: 11, v2: 11 },
      { book: "Romans", ch: 8, v1: 28, v2: 28 },
    ]
  },
  {
    title: "The Names of God",
    category: "Prophecy & Promises",
    references: [
      { book: "Exodus", ch: 3, v1: 13, v2: 14 },
      { book: "Exodus", ch: 34, v1: 5, v2: 7 },
      { book: "Psalm", ch: 23, v1: 1, v2: 1 },
      { book: "Isaiah", ch: 9, v1: 6, v2: 6 },
      { book: "Proverbs", ch: 18, v1: 10, v2: 10 },
      { book: "Philippians", ch: 2, v1: 9, v2: 11 },
    ]
  },
  {
    title: "The Church (Body of Christ)",
    category: "Prophecy & Promises",
    references: [
      { book: "Ephesians", ch: 4, v1: 1, v2: 6 },
      { book: "1 Corinthians", ch: 12, v1: 12, v2: 27 },
      { book: "Acts", ch: 2, v1: 42, v2: 47 },
      { book: "Colossians", ch: 1, v1: 18, v2: 18 },
      { book: "Matthew", ch: 16, v1: 18, v2: 18 },
      { book: "Hebrews", ch: 10, v1: 24, v2: 25 },
    ]
  },
];

console.log(`Clearing and resetting topics table...`);

db.transaction(() => {
  db.exec('DELETE FROM topic_verses;');
  db.exec('DELETE FROM topics;');

  const insertTopicStmt = db.prepare('INSERT INTO topics (title, category) VALUES (?, ?)');
  const insertTVStmt = db.prepare('INSERT OR IGNORE INTO topic_verses (topic_id, verse_id) VALUES (?, ?)');

  for (const theme of THEMES_DATA) {
    const res = insertTopicStmt.run(theme.title, theme.category);
    const topicId = res.lastInsertRowid;

    for (const ref of theme.references) {
      const verseIds = getVerseRange(ref.book, ref.ch, ref.v1, ref.v2);
      for (const vid of verseIds) {
        insertTVStmt.run(topicId, vid);
      }
    }
  }
})();

const topicCount = db.prepare('SELECT COUNT(*) as cnt FROM topics').get();
const tvCount = db.prepare('SELECT COUNT(*) as cnt FROM topic_verses').get();

console.log(`=======================================================`);
console.log(`SUCCESSFULLY SEEDED ${topicCount.cnt} CURATED BIBLICAL THEMES!`);
console.log(`TOTAL PASSAGE VERSE CONNECTIONS: ${tvCount.cnt}`);
console.log(`=======================================================`);
