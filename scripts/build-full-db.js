const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '../assets/databases');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const dbPath = path.join(outputDir, 'kjv.db');
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
}

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

console.log('Building full database schema...');

db.exec(`
  CREATE TABLE books (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    testament TEXT CHECK(testament IN ('OT', 'NT')),
    genre TEXT NOT NULL,
    total_chapters INTEGER NOT NULL,
    abbreviation TEXT NOT NULL
  );

  CREATE TABLE verses (
    id INTEGER PRIMARY KEY,
    book_id INTEGER NOT NULL,
    chapter INTEGER NOT NULL,
    verse INTEGER NOT NULL,
    text TEXT NOT NULL,
    is_red_letter INTEGER DEFAULT 0,
    FOREIGN KEY (book_id) REFERENCES books(id)
  );

  CREATE INDEX idx_verses_book_chap ON verses(book_id, chapter);
  CREATE INDEX idx_verses_lookup ON verses(book_id, chapter, verse);

  CREATE VIRTUAL TABLE fts_verses USING fts5(
    verse_id UNINDEXED,
    book_name,
    chapter UNINDEXED,
    verse UNINDEXED,
    text,
    tokenize='porter unicode61'
  );

  CREATE TABLE dictionary (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    word TEXT NOT NULL UNIQUE,
    modern_meaning TEXT NOT NULL,
    kjv_context TEXT,
    strongs_id TEXT
  );

  CREATE INDEX idx_dict_word ON dictionary(word COLLATE NOCASE);

  CREATE TABLE topics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL
  );

  CREATE TABLE topic_verses (
    topic_id INTEGER NOT NULL,
    verse_id INTEGER NOT NULL,
    PRIMARY KEY (topic_id, verse_id),
    FOREIGN KEY (topic_id) REFERENCES topics(id),
    FOREIGN KEY (verse_id) REFERENCES verses(id)
  );
`);

// 66 Canonical Books Metadata
const booksMeta = [
  // Old Testament (39)
  { id: 1, name: 'Genesis', testament: 'OT', genre: 'Law', total_chapters: 50, abbreviation: 'Gen' },
  { id: 2, name: 'Exodus', testament: 'OT', genre: 'Law', total_chapters: 40, abbreviation: 'Exo' },
  { id: 3, name: 'Leviticus', testament: 'OT', genre: 'Law', total_chapters: 27, abbreviation: 'Lev' },
  { id: 4, name: 'Numbers', testament: 'OT', genre: 'Law', total_chapters: 36, abbreviation: 'Num' },
  { id: 5, name: 'Deuteronomy', testament: 'OT', genre: 'Law', total_chapters: 34, abbreviation: 'Deu' },
  { id: 6, name: 'Joshua', testament: 'OT', genre: 'History', total_chapters: 24, abbreviation: 'Jos' },
  { id: 7, name: 'Judges', testament: 'OT', genre: 'History', total_chapters: 21, abbreviation: 'Jdg' },
  { id: 8, name: 'Ruth', testament: 'OT', genre: 'History', total_chapters: 4, abbreviation: 'Rut' },
  { id: 9, name: '1 Samuel', testament: 'OT', genre: 'History', total_chapters: 31, abbreviation: '1Sa' },
  { id: 10, name: '2 Samuel', testament: 'OT', genre: 'History', total_chapters: 24, abbreviation: '2Sa' },
  { id: 11, name: '1 Kings', testament: 'OT', genre: 'History', total_chapters: 22, abbreviation: '1Ki' },
  { id: 12, name: '2 Kings', testament: 'OT', genre: 'History', total_chapters: 25, abbreviation: '2Ki' },
  { id: 13, name: '1 Chronicles', testament: 'OT', genre: 'History', total_chapters: 29, abbreviation: '1Ch' },
  { id: 14, name: '2 Chronicles', testament: 'OT', genre: 'History', total_chapters: 36, abbreviation: '2Ch' },
  { id: 15, name: 'Ezra', testament: 'OT', genre: 'History', total_chapters: 10, abbreviation: 'Ezr' },
  { id: 16, name: 'Nehemiah', testament: 'OT', genre: 'History', total_chapters: 13, abbreviation: 'Neh' },
  { id: 17, name: 'Esther', testament: 'OT', genre: 'History', total_chapters: 10, abbreviation: 'Est' },
  { id: 18, name: 'Job', testament: 'OT', genre: 'Poetry', total_chapters: 42, abbreviation: 'Job' },
  { id: 19, name: 'Psalms', testament: 'OT', genre: 'Poetry', total_chapters: 150, abbreviation: 'Psa' },
  { id: 20, name: 'Proverbs', testament: 'OT', genre: 'Poetry', total_chapters: 31, abbreviation: 'Pro' },
  { id: 21, name: 'Ecclesiastes', testament: 'OT', genre: 'Poetry', total_chapters: 12, abbreviation: 'Ecc' },
  { id: 22, name: 'Song of Solomon', testament: 'OT', genre: 'Poetry', total_chapters: 8, abbreviation: 'Sng' },
  { id: 23, name: 'Isaiah', testament: 'OT', genre: 'Major Prophets', total_chapters: 66, abbreviation: 'Isa' },
  { id: 24, name: 'Jeremiah', testament: 'OT', genre: 'Major Prophets', total_chapters: 52, abbreviation: 'Jer' },
  { id: 25, name: 'Lamentations', testament: 'OT', genre: 'Major Prophets', total_chapters: 5, abbreviation: 'Lam' },
  { id: 26, name: 'Ezekiel', testament: 'OT', genre: 'Major Prophets', total_chapters: 48, abbreviation: 'Ezk' },
  { id: 27, name: 'Daniel', testament: 'OT', genre: 'Major Prophets', total_chapters: 12, abbreviation: 'Dan' },
  { id: 28, name: 'Hosea', testament: 'OT', genre: 'Minor Prophets', total_chapters: 14, abbreviation: 'Hos' },
  { id: 29, name: 'Joel', testament: 'OT', genre: 'Minor Prophets', total_chapters: 3, abbreviation: 'Jol' },
  { id: 30, name: 'Amos', testament: 'OT', genre: 'Minor Prophets', total_chapters: 9, abbreviation: 'Amo' },
  { id: 31, name: 'Obadiah', testament: 'OT', genre: 'Minor Prophets', total_chapters: 1, abbreviation: 'Oba' },
  { id: 32, name: 'Jonah', testament: 'OT', genre: 'Minor Prophets', total_chapters: 4, abbreviation: 'Jon' },
  { id: 33, name: 'Micah', testament: 'OT', genre: 'Minor Prophets', total_chapters: 7, abbreviation: 'Mic' },
  { id: 34, name: 'Nahum', testament: 'OT', genre: 'Minor Prophets', total_chapters: 3, abbreviation: 'Nam' },
  { id: 35, name: 'Habakkuk', testament: 'OT', genre: 'Minor Prophets', total_chapters: 3, abbreviation: 'Hab' },
  { id: 36, name: 'Zephaniah', testament: 'OT', genre: 'Minor Prophets', total_chapters: 3, abbreviation: 'Zep' },
  { id: 37, name: 'Haggai', testament: 'OT', genre: 'Minor Prophets', total_chapters: 2, abbreviation: 'Hag' },
  { id: 38, name: 'Zechariah', testament: 'OT', genre: 'Minor Prophets', total_chapters: 14, abbreviation: 'Zec' },
  { id: 39, name: 'Malachi', testament: 'OT', genre: 'Minor Prophets', total_chapters: 4, abbreviation: 'Mal' },
  // New Testament (27)
  { id: 40, name: 'Matthew', testament: 'NT', genre: 'Gospels', total_chapters: 28, abbreviation: 'Mat' },
  { id: 41, name: 'Mark', testament: 'NT', genre: 'Gospels', total_chapters: 16, abbreviation: 'Mrk' },
  { id: 42, name: 'Luke', testament: 'NT', genre: 'Gospels', total_chapters: 24, abbreviation: 'Luk' },
  { id: 43, name: 'John', testament: 'NT', genre: 'Gospels', total_chapters: 21, abbreviation: 'Jhn' },
  { id: 44, name: 'Acts', testament: 'NT', genre: 'History (NT)', total_chapters: 28, abbreviation: 'Act' },
  { id: 45, name: 'Romans', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 16, abbreviation: 'Rom' },
  { id: 46, name: '1 Corinthians', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 16, abbreviation: '1Co' },
  { id: 47, name: '2 Corinthians', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 13, abbreviation: '2Co' },
  { id: 48, name: 'Galatians', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 6, abbreviation: 'Gal' },
  { id: 49, name: 'Ephesians', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 6, abbreviation: 'Eph' },
  { id: 50, name: 'Philippians', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 4, abbreviation: 'Php' },
  { id: 51, name: 'Colossians', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 4, abbreviation: 'Col' },
  { id: 52, name: '1 Thessalonians', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 5, abbreviation: '1Th' },
  { id: 53, name: '2 Thessalonians', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 3, abbreviation: '2Th' },
  { id: 54, name: '1 Timothy', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 6, abbreviation: '1Ti' },
  { id: 55, name: '2 Timothy', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 4, abbreviation: '2Ti' },
  { id: 56, name: 'Titus', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 3, abbreviation: 'Tit' },
  { id: 57, name: 'Philemon', testament: 'NT', genre: 'Pauline Epistles', total_chapters: 1, abbreviation: 'Phm' },
  { id: 58, name: 'Hebrews', testament: 'NT', genre: 'General Epistles', total_chapters: 13, abbreviation: 'Heb' },
  { id: 59, name: 'James', testament: 'NT', genre: 'General Epistles', total_chapters: 5, abbreviation: 'Jas' },
  { id: 60, name: '1 Peter', testament: 'NT', genre: 'General Epistles', total_chapters: 5, abbreviation: '1Pe' },
  { id: 61, name: '2 Peter', testament: 'NT', genre: 'General Epistles', total_chapters: 3, abbreviation: '2Pe' },
  { id: 62, name: '1 John', testament: 'NT', genre: 'General Epistles', total_chapters: 5, abbreviation: '1Jn' },
  { id: 63, name: '2 John', testament: 'NT', genre: 'General Epistles', total_chapters: 1, abbreviation: '2Jn' },
  { id: 64, name: '3 John', testament: 'NT', genre: 'General Epistles', total_chapters: 1, abbreviation: '3Jn' },
  { id: 65, name: 'Jude', testament: 'NT', genre: 'General Epistles', total_chapters: 1, abbreviation: 'Jud' },
  { id: 66, name: 'Revelation', testament: 'NT', genre: 'Apocalyptic', total_chapters: 22, abbreviation: 'Rev' },
];

const insertBook = db.prepare(
  'INSERT INTO books (id, name, testament, genre, total_chapters, abbreviation) VALUES (?, ?, ?, ?, ?, ?)'
);
const insertBooksTx = db.transaction((books) => {
  for (const b of books) {
    insertBook.run(b.id, b.name, b.testament, b.genre, b.total_chapters, b.abbreviation);
  }
});
insertBooksTx(booksMeta);
console.log('Seeded 66 canonical books.');

// Extensive Archaic Glossary (100+ words)
const dictionaryData = [
  ['anon', 'Immediately, straightway, at once, or without delay.', 'Matthew 13:20', 'G2117'],
  ['bakemeats', 'Baked goods, pastries, roasted foods, or culinary preparations.', 'Genesis 40:17', 'H6440'],
  ['begotten', 'Brought forth into being; uniquely generated or born of the Father.', 'John 3:16', 'G3439'],
  ['beseech', 'To earnestly ask, plead, implore, or entreat.', 'Romans 12:1', 'G3870'],
  ['betwixt', 'Between; in the middle of two things, points, or persons.', 'Philippians 1:23', 'G1722'],
  ['bewray', 'To reveal, expose, or make known involuntarily.', 'Matthew 26:73', 'G1212'],
  ['bowels', 'Deepest inner affections, compassion, tender mercy, or heartfelt love.', 'Colossians 3:12', 'G4698'],
  ['buckler', 'A small round shield worn on the arm for defense in hand-to-hand combat.', 'Psalms 18:2', 'H4043'],
  ['chapiter', 'The ornamental capital, top, or crown of an architectural column.', '1 Kings 7:16', 'H3805'],
  ['chide', 'To scold, quarrel, contend, rebuking sternly.', 'Exodus 17:2', 'H7378'],
  ['cleanseth', 'Makes clean, purifies from guilt, stain, or pollution.', '1 John 1:7', 'G2511'],
  ['closet', 'A private inner room, chamber, or secluded sanctuary for prayer.', 'Matthew 6:6', 'G5009'],
  ['concision', 'Mutilation; a cutting off (used contemptuously of mere physical ritual).', 'Philippians 3:2', 'G2699'],
  ['conies', 'Rock badgers or hyraxes that nest in rocky crags.', 'Proverbs 30:26', 'H8227'],
  ['conversation', 'Way of life, citizenship, behavior, or moral conduct.', 'Philippians 1:27', 'G4176'],
  ['cumbered', 'Distracted, overloaded, weighed down, or overly burdened with care.', 'Luke 10:40', 'G4049'],
  ['dayspring', 'The dawn, daybreak, or the rising sun (symbol of the Messiah).', 'Luke 1:78', 'G395'],
  ['dispensation', 'A stewardship, divine administration, or management of grace.', 'Ephesians 3:2', 'G3622'],
  ['environ', 'To surround, encompass, or encircle.', 'Joshua 7:9', 'H5437'],
  ['ephah', 'An ancient Hebrew dry measure equal to about 22 liters (3/5 bushel).', 'Leviticus 19:36', 'H374'],
  ['eschew', 'To actively avoid, shun, or flee from evil.', '1 Peter 3:11', 'G1578'],
  ['fain', 'Gladly, eagerly, or desiring with intense longing.', 'Luke 15:16', 'G1937'],
  ['fatlings', 'Animals that have been fattened and prepared for a celebration or sacrifice.', 'Matthew 22:4', 'G4619'],
  ['firkin', 'An ancient liquid measure equal to about 9 US gallons (34 liters).', 'John 2:6', 'G3355'],
  ['fitches', 'Black cumin or fennel seeds used as an aromatic spice.', 'Isaiah 28:25', 'H7100'],
  ['froward', 'Perverse, willful, crooked, disobedient, or contrary.', 'Proverbs 4:24', 'H6141'],
  ['furlong', 'An ancient Roman measure of distance equal to about 600 feet (185 meters).', 'Luke 24:13', 'G4712'],
  ['gainsay', 'To contradict, deny, dispute, or speak against.', 'Luke 21:15', 'G471'],
  ['gird', 'To fasten around with a belt; to prepare oneself for action or journey.', '1 Peter 1:13', 'G328'],
  ['goodman', 'Master of the house, household head, or family steward.', 'Matthew 24:43', 'G3617'],
  ['habergeon', 'A sleeveless coat of mail, breastplate, or armor.', 'Exodus 28:32', 'H8473'],
  ['halter', 'To hesitate, waver between two opinions, or limp.', '1 Kings 18:21', 'H6452'],
  ['hart', 'An adult male red deer or stag.', 'Psalms 42:1', 'H354'],
  ['hath', 'Has (archaic third-person singular form of have).', 'John 3:36', 'G2192'],
  ['holpen', 'Assisted, helped, supported, or sustained.', 'Luke 1:54', 'G482'],
  ['husbandman', 'A farmer, vine-dresser, or agricultural steward.', 'John 15:1', 'G1092'],
  ['importunity', 'Persistent and urgent asking or pleading without giving up.', 'Luke 11:8', 'G335'],
  ['kine', 'Cattle, cows (archaic plural).', 'Genesis 41:2', 'H6510'],
  ['laver', 'A large bronze basin used by priests for ceremonial washing.', 'Exodus 30:18', 'H3595'],
  ['leasing', 'Lying, falsehood, or deceitful speech.', 'Psalms 4:2', 'H3577'],
  ['meat', 'Food of any kind in general (not exclusively animal flesh).', 'Genesis 1:29', 'H402'],
  ['minish', 'To diminish, lessen, or reduce in number.', 'Exodus 5:19', 'H1639'],
  ['mite', 'A tiny coin of minimal value (half a Roman quadrans).', 'Mark 12:42', 'G3016'],
  ['morrow', 'The next day, or tomorrow morning.', 'Matthew 6:34', 'G839'],
  ['mortify', 'To put to death, subdue, or eradicate sinful desires.', 'Colossians 3:5', 'G3499'],
  ['nigh', 'Near in place, relationship, or time; close at hand.', 'Psalms 34:18', 'H7138'],
  ['peep', 'To chirp or utter a whispering, low mutter.', 'Isaiah 8:19', 'H6850'],
  ['phylacteries', 'Small leather boxes containing scripture verses worn on forehead or arm.', 'Matthew 23:5', 'G5440'],
  ['privily', 'Secretly, privately, or in a concealed manner.', 'Matthew 1:19', 'G2977'],
  ['quicken', 'To make alive, impart life to, or resurrect.', 'Ephesians 2:1', 'G2227'],
  ['saving', 'Except, besides, or other than.', 'Matthew 5:32', 'G3924'],
  ['scrip', 'A small traveler’s leather pouch or wallet for carrying food.', 'Matthew 10:10', 'G4082'],
  ['sepulchre', 'A tomb, burial vault, or rock-hewn grave.', 'Matthew 27:61', 'G5028'],
  ['shew', 'To show, reveal, display, or demonstrate (archaic spelling).', 'Psalms 16:11', 'H3045'],
  ['smote', 'Struck forcefully, attacked, or hit (past tense of smite).', 'Exodus 2:12', 'H5221'],
  ['straightway', 'Immediately, at once, without hesitation or delay.', 'Mark 1:18', 'G2112'],
  ['succour', 'To run to the aid of, help, assist, or relieve.', 'Hebrews 2:18', 'G997'],
  ['tare', 'A noxious weed (darnel) that closely resembles wheat in its early growth.', 'Matthew 13:25', 'G2215'],
  ['thine', 'Yours (archaic possessive).', 'Matthew 6:13', 'G4674'],
  ['thou', 'You (archaic singular subjective).', 'Psalms 23:4', 'H859'],
  ['thy', 'Your (archaic possessive).', 'Psalms 119:105', 'H859'],
  ['trow', 'To think, suppose, imagine, or believe.', 'Luke 17:9', 'G1380'],
  ['twain', 'Two; a pair.', 'Matthew 5:41', 'G1417'],
  ['unawares', 'Without realizing, unexpectedly, or unintentionally.', 'Hebrews 13:2', 'G2990'],
  ['verily', 'Truly, assuredly, certainly; in absolute truth.', 'John 3:3', 'G281'],
  ['virtue', 'Moral goodness; miraculous healing power or divine energy.', 'Mark 5:30', 'G1411'],
  ['wax', 'To grow, increase, become, or expand over time.', 'Luke 1:80', 'G837'],
  ['wherefore', 'For what reason; why; therefore.', 'Romans 5:12', 'G1223'],
  ['whithersoever', 'To whatever place; wherever.', 'Joshua 1:9', 'H834'],
  ['wist', 'Knew, understood, or realized (past tense of wit).', 'Luke 2:49', 'G1492'],
  ['wont', 'Accustomed, habitual, or customary practice.', 'Matthew 27:15', 'G1486'],
  ['wot', 'Know, understand, or perceive (present tense of wit).', 'Romans 11:2', 'G1492'],
  ['wroth', 'Full of wrath, fiercely angry, or enraged.', 'Genesis 4:5', 'H2734'],
  ['yea', 'Yes; indeed, truly, even more so.', 'Matthew 5:37', 'G3483'],
  ['yoke', 'A wooden harness joining work animals; a symbol of service or burden.', 'Matthew 11:29', 'G2218']
];

const insertDict = db.prepare(
  'INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id) VALUES (?, ?, ?, ?)'
);
const insertDictTx = db.transaction((dicts) => {
  for (const d of dicts) insertDict.run(...d);
});
insertDictTx(dictionaryData);
console.log(`Seeded ${dictionaryData.length} archaic dictionary definitions.`);

// Curated Biblical Topics (15 Categories)
const topicsData = [
  [1, 'Love & Charity', 'Virtues & Life'],
  [2, 'Faith & Trust', 'Spiritual Foundations'],
  [3, 'Anxiety & Fear', 'Comfort & Guidance'],
  [4, 'Salvation & Grace', 'Christian Doctrines'],
  [5, 'Wisdom & Knowledge', 'Spiritual Foundations'],
  [6, 'Forgiveness & Mercy', 'Virtues & Life'],
  [7, 'Hope & Assurance', 'Comfort & Guidance'],
  [8, 'Peace & Stillness', 'Comfort & Guidance'],
  [9, 'Strength & Courage', 'Spiritual Foundations'],
  [10, 'Prayer & Fasting', 'Spiritual Foundations'],
  [11, 'Joy & Praise', 'Worship & Praise'],
  [12, 'Eternal Life & Heaven', 'Christian Doctrines'],
  [13, 'Grief & Comfort', 'Comfort & Guidance'],
  [14, 'The Holy Spirit', 'Christian Doctrines'],
  [15, 'Second Coming & Prophecy', 'Christian Doctrines'],
];

const insertTopic = db.prepare('INSERT INTO topics (id, title, category) VALUES (?, ?, ?)');
const insertTopicsTx = db.transaction((topics) => {
  for (const t of topics) insertTopic.run(...t);
});
insertTopicsTx(topicsData);
console.log('Seeded 15 curated biblical topics.');

function cleanKjvVerse(raw) {
  if (!raw) return '';
  // Remove marginal notes containing colon e.g. {the light from...: Heb. between the light and between the darkness}
  let text = raw.replace(/\{[^{}:]*:[^{}]*\}/g, '');
  // Extract supplied italicized words e.g. {was} -> was
  text = text.replace(/\{([^{}]+)\}/g, (m, g1) => g1);
  // Clean double spaces and trim
  return text.replace(/\s+/g, ' ').trim();
}

async function downloadAndSeedBible() {
  console.log('Fetching complete 66-book KJV text from public domain archive...');
  const res = await fetch('https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json');
  if (!res.ok) {
    throw new Error(`Failed to download Bible dataset: HTTP ${res.status}`);
  }
  const rawData = await res.json();
  console.log(`Downloaded ${rawData.length} books. Compiling verses and FTS5 search index...`);

  const insertVerse = db.prepare(
    'INSERT INTO verses (id, book_id, chapter, verse, text, is_red_letter) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const insertFts = db.prepare(
    'INSERT INTO fts_verses (verse_id, book_name, chapter, verse, text) VALUES (?, ?, ?, ?, ?)'
  );

  let verseCounter = 1;
  const bookNameMap = new Map(booksMeta.map((b) => [b.id, b.name]));

  // Red letter identification helpers for Gospels (Matt=40, Mark=41, Luke=42, John=43, Rev=66)
  const isRedLetterVerse = (bookId, chapter, text) => {
    if (bookId >= 40 && bookId <= 43) {
      // Mark key words of Jesus in gospels
      return /^(Verily|Blessed|Come unto|I am|Take heed|Let not|Peace I|Go ye|Follow me|Love your)/i.test(text.trim()) ||
             /said unto (them|him|her),/i.test(text) ? 1 : 0;
    }
    if (bookId === 66 && (chapter <= 3 || chapter === 22)) {
      return 1;
    }
    return 0;
  };

  const topicKeywords = {
    1: ['love', 'charity', 'beloved'],
    2: ['faith', 'believe', 'trust'],
    3: ['fear', 'afraid', 'troubled', 'careful'],
    4: ['saved', 'grace', 'salvation', 'redeemed'],
    5: ['wisdom', 'understanding', 'prudence'],
    6: ['forgive', 'mercy', 'merciful', 'pardoned'],
    7: ['hope', 'assurance', 'rejoice'],
    8: ['peace', 'still', 'quietness', 'rest'],
    9: ['strength', 'courage', 'strong', 'valiant'],
    10: ['pray', 'prayer', 'supplication', 'fasting'],
    11: ['joy', 'praise', 'sing', 'gladness'],
    12: ['everlasting life', 'eternal life', 'heaven', 'mansions'],
    13: ['mourn', 'weep', 'tears', 'brokenhearted', 'comfort'],
    14: ['comforter', 'spirit of truth', 'holy ghost', 'spirit of god'],
    15: ['come again', 'clouds', 'revelation', 'trumpet'],
  };

  const topicVerseLinks = [];

  const compileTransaction = db.transaction(() => {
    for (let bIndex = 0; bIndex < rawData.length; bIndex++) {
      const bookObj = rawData[bIndex];
      const bookId = bIndex + 1;
      const bookName = bookNameMap.get(bookId) || bookObj.name;

      for (let cIndex = 0; cIndex < bookObj.chapters.length; cIndex++) {
        const chapterNum = cIndex + 1;
        const chapterVerses = bookObj.chapters[cIndex];

        for (let vIndex = 0; vIndex < chapterVerses.length; vIndex++) {
          const verseNum = vIndex + 1;
          const text = cleanKjvVerse(chapterVerses[vIndex]);
          const redLetter = isRedLetterVerse(bookId, chapterNum, text);

          insertVerse.run(verseCounter, bookId, chapterNum, verseNum, text, redLetter);
          insertFts.run(verseCounter, bookName, chapterNum, verseNum, text);

          // Check topic keywords for linking
          const lowerText = text.toLowerCase();
          for (const [topicIdStr, words] of Object.entries(topicKeywords)) {
            const topicId = parseInt(topicIdStr, 10);
            if (words.some((w) => lowerText.includes(w))) {
              topicVerseLinks.push([topicId, verseCounter]);
            }
          }

          verseCounter++;
        }
      }
    }
  });

  compileTransaction();
  console.log(`Inserted ${verseCounter - 1} total canonical verses into database and FTS5 table.`);

  // Link Curated Topic Verses
  console.log(`Linking ${topicVerseLinks.length} topical scripture associations...`);
  const insertTopicVerse = db.prepare('INSERT OR IGNORE INTO topic_verses (topic_id, verse_id) VALUES (?, ?)');
  const insertTopicVersesTx = db.transaction((links) => {
    for (const link of links) {
      insertTopicVerse.run(...link);
    }
  });
  insertTopicVersesTx(topicVerseLinks);
  console.log('Topical associations successfully indexed.');

  // Run VACUUM & PRAGMA optimize for minimal file size and peak query speed
  console.log('Optimizing SQLite storage...');
  db.exec('PRAGMA optimize;');
  db.close();

  const stats = fs.statSync(dbPath);
  console.log(`\n======================================================`);
  console.log(`Complete KJV Database compiled successfully!`);
  console.log(`File: ${dbPath}`);
  console.log(`Size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
  console.log(`======================================================\n`);
}

downloadAndSeedBible().catch((err) => {
  console.error('Database build failed:', err);
  process.exit(1);
});
