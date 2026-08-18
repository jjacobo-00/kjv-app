const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to database at:', dbPath);
const db = new Database(dbPath);

const NEW_TOPICS_DATA = [
  // -------------------------------------------------------------
  // 1. CHRISTIAN DOCTRINES
  // -------------------------------------------------------------
  {
    category: 'Christian Doctrines',
    title: 'The Covenants of God',
    passages: [
      { book: 'Genesis', ch: 9, v: 16 },
      { book: 'Genesis', ch: 17, v: 7 },
      { book: 'Exodus', ch: 24, v: 8 },
      { book: '2 Samuel', ch: 23, v: 5 },
      { book: 'Jeremiah', ch: 31, v: 31 },
      { book: 'Jeremiah', ch: 31, v: 33 },
      { book: 'Hebrews', ch: 8, v: 6 },
      { book: 'Hebrews', ch: 8, v: 10 },
      { book: 'Hebrews', ch: 13, v: 20 }
    ]
  },
  {
    category: 'Christian Doctrines',
    title: 'Justification by Faith',
    passages: [
      { book: 'Romans', ch: 3, v: 24 },
      { book: 'Romans', ch: 3, v: 28 },
      { book: 'Romans', ch: 5, v: 1 },
      { book: 'Galatians', ch: 2, v: 16 },
      { book: 'Galatians', ch: 3, v: 11 },
      { book: 'Ephesians', ch: 2, v: 8 },
      { book: 'Ephesians', ch: 2, v: 9 },
      { book: 'Titus', ch: 3, v: 5 }
    ]
  },
  {
    category: 'Christian Doctrines',
    title: 'The Blood of the Lamb',
    passages: [
      { book: 'Exodus', ch: 12, v: 13 },
      { book: 'Leviticus', ch: 17, v: 11 },
      { book: 'Matthew', ch: 26, v: 28 },
      { book: 'Ephesians', ch: 1, v: 7 },
      { book: 'Hebrews', ch: 9, v: 14 },
      { book: '1 Peter', ch: 1, v: 18 },
      { book: '1 Peter', ch: 1, v: 19 },
      { book: '1 John', ch: 1, v: 7 },
      { book: 'Revelation', ch: 1, v: 5 },
      { book: 'Revelation', ch: 12, v: 11 }
    ]
  },
  {
    category: 'Christian Doctrines',
    title: 'Adoption & Sonship',
    passages: [
      { book: 'Romans', ch: 8, v: 14 },
      { book: 'Romans', ch: 8, v: 15 },
      { book: 'Romans', ch: 8, v: 16 },
      { book: 'Romans', ch: 8, v: 17 },
      { book: 'Galatians', ch: 4, v: 4 },
      { book: 'Galatians', ch: 4, v: 5 },
      { book: 'Galatians', ch: 4, v: 6 },
      { book: 'Ephesians', ch: 1, v: 5 },
      { book: '1 John', ch: 3, v: 1 },
      { book: '1 John', ch: 3, v: 2 }
    ]
  },

  // -------------------------------------------------------------
  // 2. SPIRITUAL FOUNDATIONS
  // -------------------------------------------------------------
  {
    category: 'Spiritual Foundations',
    title: 'Temptation & Overcoming Sin',
    passages: [
      { book: '1 Corinthians', ch: 10, v: 13 },
      { book: 'Hebrews', ch: 2, v: 18 },
      { book: 'Hebrews', ch: 4, v: 15 },
      { book: 'Hebrews', ch: 4, v: 16 },
      { book: 'James', ch: 1, v: 12 },
      { book: 'James', ch: 1, v: 14 },
      { book: 'James', ch: 4, v: 7 },
      { book: '1 John', ch: 5, v: 4 }
    ]
  },
  {
    category: 'Spiritual Foundations',
    title: 'Repentance & Cleansing',
    passages: [
      { book: '2 Chronicles', ch: 7, v: 14 },
      { book: 'Psalms', ch: 32, v: 5 },
      { book: 'Psalms', ch: 51, v: 1 },
      { book: 'Psalms', ch: 51, v: 2 },
      { book: 'Psalms', ch: 51, v: 10 },
      { book: 'Proverbs', ch: 28, v: 13 },
      { book: 'Acts', ch: 3, v: 19 },
      { book: '1 John', ch: 1, v: 9 }
    ]
  },
  {
    category: 'Spiritual Foundations',
    title: 'Patience & Longsuffering',
    passages: [
      { book: 'Romans', ch: 5, v: 3 },
      { book: 'Romans', ch: 5, v: 4 },
      { book: 'Romans', ch: 8, v: 25 },
      { book: 'Galatians', ch: 6, v: 9 },
      { book: 'Colossians', ch: 1, v: 11 },
      { book: 'Hebrews', ch: 10, v: 36 },
      { book: 'James', ch: 1, v: 3 },
      { book: 'James', ch: 1, v: 4 },
      { book: 'James', ch: 5, v: 7 }
    ]
  },
  {
    category: 'Spiritual Foundations',
    title: 'Courage in Persecution',
    passages: [
      { book: 'Matthew', ch: 5, v: 10 },
      { book: 'Matthew', ch: 5, v: 11 },
      { book: 'John', ch: 15, v: 18 },
      { book: 'Romans', ch: 8, v: 35 },
      { book: 'Romans', ch: 8, v: 37 },
      { book: '2 Timothy', ch: 3, v: 12 },
      { book: '1 Peter', ch: 4, v: 12 },
      { book: '1 Peter', ch: 4, v: 14 }
    ]
  },
  {
    category: 'Spiritual Foundations',
    title: "God's Holiness & Majesty",
    passages: [
      { book: 'Exodus', ch: 15, v: 11 },
      { book: '1 Samuel', ch: 2, v: 2 },
      { book: 'Psalms', ch: 29, v: 2 },
      { book: 'Psalms', ch: 99, v: 5 },
      { book: 'Isaiah', ch: 6, v: 3 },
      { book: '1 Timothy', ch: 6, v: 15 },
      { book: '1 Timothy', ch: 6, v: 16 },
      { book: 'Revelation', ch: 4, v: 8 }
    ]
  },
  {
    category: 'Spiritual Foundations',
    title: "God's Sovereign Providence",
    passages: [
      { book: '1 Chronicles', ch: 29, v: 11 },
      { book: '1 Chronicles', ch: 29, v: 12 },
      { book: 'Psalms', ch: 103, v: 19 },
      { book: 'Proverbs', ch: 16, v: 9 },
      { book: 'Daniel', ch: 4, v: 35 },
      { book: 'Romans', ch: 11, v: 33 },
      { book: 'Romans', ch: 11, v: 36 },
      { book: 'Ephesians', ch: 1, v: 11 }
    ]
  },
  {
    category: 'Spiritual Foundations',
    title: 'The Holy Trinity',
    passages: [
      { book: 'Matthew', ch: 28, v: 19 },
      { book: '2 Corinthians', ch: 13, v: 14 },
      { book: 'Ephesians', ch: 4, v: 4 },
      { book: 'Ephesians', ch: 4, v: 5 },
      { book: 'Ephesians', ch: 4, v: 6 },
      { book: '1 Peter', ch: 1, v: 2 },
      { book: '1 John', ch: 5, v: 7 }
    ]
  },

  // -------------------------------------------------------------
  // 3. VIRTUES & CHARACTER
  // -------------------------------------------------------------
  {
    category: 'Virtues & Character',
    title: 'Worship, Praise & Glory',
    passages: [
      { book: 'Psalms', ch: 95, v: 1 },
      { book: 'Psalms', ch: 95, v: 6 },
      { book: 'Psalms', ch: 100, v: 1 },
      { book: 'Psalms', ch: 100, v: 4 },
      { book: 'John', ch: 4, v: 23 },
      { book: 'John', ch: 4, v: 24 },
      { book: 'Acts', ch: 16, v: 25 },
      { book: 'Hebrews', ch: 13, v: 15 }
    ]
  },
  {
    category: 'Virtues & Character',
    title: 'The Beatitudes',
    passages: [
      { book: 'Matthew', ch: 5, v: 3 },
      { book: 'Matthew', ch: 5, v: 4 },
      { book: 'Matthew', ch: 5, v: 5 },
      { book: 'Matthew', ch: 5, v: 6 },
      { book: 'Matthew', ch: 5, v: 7 },
      { book: 'Matthew', ch: 5, v: 8 },
      { book: 'Matthew', ch: 5, v: 9 },
      { book: 'Matthew', ch: 5, v: 10 },
      { book: 'Luke', ch: 6, v: 20 }
    ]
  },
  {
    category: 'Virtues & Character',
    title: 'Justice & Defending the Poor',
    passages: [
      { book: 'Deuteronomy', ch: 10, v: 18 },
      { book: 'Psalms', ch: 82, v: 3 },
      { book: 'Psalms', ch: 82, v: 4 },
      { book: 'Proverbs', ch: 19, v: 17 },
      { book: 'Proverbs', ch: 31, v: 8 },
      { book: 'Proverbs', ch: 31, v: 9 },
      { book: 'Isaiah', ch: 1, v: 17 },
      { book: 'Micah', ch: 6, v: 8 },
      { book: 'James', ch: 1, v: 27 }
    ]
  },
  {
    category: 'Virtues & Character',
    title: 'Unity & Brotherly Love',
    passages: [
      { book: 'Psalms', ch: 133, v: 1 },
      { book: 'John', ch: 13, v: 34 },
      { book: 'John', ch: 13, v: 35 },
      { book: 'Romans', ch: 12, v: 10 },
      { book: '1 Corinthians', ch: 12, v: 12 },
      { book: '1 Corinthians', ch: 12, v: 27 },
      { book: 'Ephesians', ch: 4, v: 2 },
      { book: 'Ephesians', ch: 4, v: 3 },
      { book: 'Colossians', ch: 3, v: 14 }
    ]
  },

  // -------------------------------------------------------------
  // 4. PROPHECY & PROMISES
  // -------------------------------------------------------------
  {
    category: 'Prophecy & Promises',
    title: 'Angels & Heavenly Messengers',
    passages: [
      { book: 'Psalms', ch: 34, v: 7 },
      { book: 'Psalms', ch: 91, v: 11 },
      { book: 'Psalms', ch: 91, v: 12 },
      { book: 'Psalms', ch: 103, v: 20 },
      { book: 'Matthew', ch: 18, v: 10 },
      { book: 'Luke', ch: 15, v: 10 },
      { book: 'Hebrews', ch: 1, v: 14 }
    ]
  },
  {
    category: 'Prophecy & Promises',
    title: 'Messianic Prophecies Fulfilled',
    passages: [
      { book: 'Genesis', ch: 3, v: 15 },
      { book: 'Psalms', ch: 22, v: 1 },
      { book: 'Psalms', ch: 22, v: 18 },
      { book: 'Isaiah', ch: 7, v: 14 },
      { book: 'Isaiah', ch: 9, v: 6 },
      { book: 'Isaiah', ch: 53, v: 3 },
      { book: 'Isaiah', ch: 53, v: 5 },
      { book: 'Micah', ch: 5, v: 2 },
      { book: 'Zechariah', ch: 9, v: 9 }
    ]
  },
  {
    category: 'Prophecy & Promises',
    title: 'The New Jerusalem & Eternity',
    passages: [
      { book: 'Isaiah', ch: 65, v: 17 },
      { book: '2 Peter', ch: 3, v: 13 },
      { book: 'Revelation', ch: 21, v: 1 },
      { book: 'Revelation', ch: 21, v: 2 },
      { book: 'Revelation', ch: 21, v: 3 },
      { book: 'Revelation', ch: 21, v: 4 },
      { book: 'Revelation', ch: 22, v: 1 },
      { book: 'Revelation', ch: 22, v: 2 },
      { book: 'Revelation', ch: 22, v: 3 }
    ]
  }
];

const findVerseId = (bookName, chapter, verse) => {
  const row = db.prepare(`
    SELECT v.id
    FROM verses v
    JOIN books b ON v.book_id = b.id
    WHERE LOWER(b.name) = LOWER(?) AND v.chapter = ? AND v.verse = ?
  `).get(bookName, chapter, verse);
  return row ? row.id : null;
};

const insertTopic = db.prepare(`
  INSERT INTO topics (category, title)
  VALUES (?, ?)
`);

const insertTopicVerse = db.prepare(`
  INSERT INTO topic_verses (topic_id, verse_id)
  VALUES (?, ?)
`);

const seedAll = db.transaction(() => {
  let topicCount = 0;
  let verseCount = 0;

  for (const t of NEW_TOPICS_DATA) {
    // Check if topic already exists
    let existingTopic = db.prepare('SELECT id FROM topics WHERE title = ?').get(t.title);
    let topicId;
    if (existingTopic) {
      topicId = existingTopic.id;
    } else {
      const res = insertTopic.run(t.category, t.title);
      topicId = res.lastInsertRowid;
      topicCount++;
    }

    for (const p of t.passages) {
      const vId = findVerseId(p.book, p.ch, p.v);
      if (vId) {
        // Check if link already exists
        const existsLink = db.prepare('SELECT 1 FROM topic_verses WHERE topic_id = ? AND verse_id = ?').get(topicId, vId);
        if (!existsLink) {
          insertTopicVerse.run(topicId, vId);
          verseCount++;
        }
      } else {
        console.warn(`Could not find verse: ${p.book} ${p.ch}:${p.v}`);
      }
    }
  }

  return { topicCount, verseCount };
});

const result = seedAll();
console.log(`Seeded ${result.topicCount} new topics and linked ${result.verseCount} verses.`);

const totalTopics = db.prepare('SELECT count(*) as count FROM topics').get().count;
const totalLinks = db.prepare('SELECT count(*) as count FROM topic_verses').get().count;
console.log(`=======================================================`);
console.log(`GRAND TOTAL TOPICS: ${totalTopics}`);
console.log(`GRAND TOTAL TOPIC VERSES: ${totalLinks}`);
console.log(`=======================================================`);
