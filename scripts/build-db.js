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

console.log('Creating database schema...');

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

// 66 Canonical Books
const booksData = [
  // Old Testament
  [1, 'Genesis', 'OT', 'Law', 50, 'Gen'],
  [2, 'Exodus', 'OT', 'Law', 40, 'Exo'],
  [3, 'Leviticus', 'OT', 'Law', 27, 'Lev'],
  [4, 'Numbers', 'OT', 'Law', 36, 'Num'],
  [5, 'Deuteronomy', 'OT', 'Law', 34, 'Deu'],
  [6, 'Joshua', 'OT', 'History', 24, 'Jos'],
  [7, 'Judges', 'OT', 'History', 21, 'Jdg'],
  [8, 'Ruth', 'OT', 'History', 4, 'Rut'],
  [9, '1 Samuel', 'OT', 'History', 31, '1Sa'],
  [10, '2 Samuel', 'OT', 'History', 24, '2Sa'],
  [11, '1 Kings', 'OT', 'History', 22, '1Ki'],
  [12, '2 Kings', 'OT', 'History', 25, '2Ki'],
  [13, '1 Chronicles', 'OT', 'History', 29, '1Ch'],
  [14, '2 Chronicles', 'OT', 'History', 36, '2Ch'],
  [15, 'Ezra', 'OT', 'History', 10, 'Ezr'],
  [16, 'Nehemiah', 'OT', 'History', 13, 'Neh'],
  [17, 'Esther', 'OT', 'History', 10, 'Est'],
  [18, 'Job', 'OT', 'Poetry', 42, 'Job'],
  [19, 'Psalms', 'OT', 'Poetry', 150, 'Psa'],
  [20, 'Proverbs', 'OT', 'Poetry', 31, 'Pro'],
  [21, 'Ecclesiastes', 'OT', 'Poetry', 12, 'Ecc'],
  [22, 'Song of Solomon', 'OT', 'Poetry', 8, 'Sng'],
  [23, 'Isaiah', 'OT', 'Major Prophets', 66, 'Isa'],
  [24, 'Jeremiah', 'OT', 'Major Prophets', 52, 'Jer'],
  [25, 'Lamentations', 'OT', 'Major Prophets', 5, 'Lam'],
  [26, 'Ezekiel', 'OT', 'Major Prophets', 48, 'Ezk'],
  [27, 'Daniel', 'OT', 'Major Prophets', 12, 'Dan'],
  [28, 'Hosea', 'OT', 'Minor Prophets', 14, 'Hos'],
  [29, 'Joel', 'OT', 'Minor Prophets', 3, 'Jol'],
  [30, 'Amos', 'OT', 'Minor Prophets', 9, 'Amo'],
  [31, 'Obadiah', 'OT', 'Minor Prophets', 1, 'Oba'],
  [32, 'Jonah', 'OT', 'Minor Prophets', 4, 'Jon'],
  [33, 'Micah', 'OT', 'Minor Prophets', 7, 'Mic'],
  [34, 'Nahum', 'OT', 'Minor Prophets', 3, 'Nam'],
  [35, 'Habakkuk', 'OT', 'Minor Prophets', 3, 'Hab'],
  [36, 'Zephaniah', 'OT', 'Minor Prophets', 3, 'Zep'],
  [37, 'Haggai', 'OT', 'Minor Prophets', 2, 'Hag'],
  [38, 'Zechariah', 'OT', 'Minor Prophets', 14, 'Zec'],
  [39, 'Malachi', 'OT', 'Minor Prophets', 4, 'Mal'],
  // New Testament
  [40, 'Matthew', 'NT', 'Gospels', 28, 'Mat'],
  [41, 'Mark', 'NT', 'Gospels', 16, 'Mrk'],
  [42, 'Luke', 'NT', 'Gospels', 24, 'Luk'],
  [43, 'John', 'NT', 'Gospels', 21, 'Jhn'],
  [44, 'Acts', 'NT', 'History (NT)', 28, 'Act'],
  [45, 'Romans', 'NT', 'Pauline Epistles', 16, 'Rom'],
  [46, '1 Corinthians', 'NT', 'Pauline Epistles', 16, '1Co'],
  [47, '2 Corinthians', 'NT', 'Pauline Epistles', 13, '2Co'],
  [48, 'Galatians', 'NT', 'Pauline Epistles', 6, 'Gal'],
  [49, 'Ephesians', 'NT', 'Pauline Epistles', 6, 'Eph'],
  [50, 'Philippians', 'NT', 'Pauline Epistles', 4, 'Php'],
  [51, 'Colossians', 'NT', 'Pauline Epistles', 4, 'Col'],
  [52, '1 Thessalonians', 'NT', 'Pauline Epistles', 5, '1Th'],
  [53, '2 Thessalonians', 'NT', 'Pauline Epistles', 3, '2Th'],
  [54, '1 Timothy', 'NT', 'Pauline Epistles', 6, '1Ti'],
  [55, '2 Timothy', 'NT', 'Pauline Epistles', 4, '2Ti'],
  [56, 'Titus', 'NT', 'Pauline Epistles', 3, 'Tit'],
  [57, 'Philemon', 'NT', 'Pauline Epistles', 1, 'Phm'],
  [58, 'Hebrews', 'NT', 'General Epistles', 13, 'Heb'],
  [59, 'James', 'NT', 'General Epistles', 5, 'Jas'],
  [60, '1 Peter', 'NT', 'General Epistles', 5, '1Pe'],
  [61, '2 Peter', 'NT', 'General Epistles', 3, '2Pe'],
  [62, '1 John', 'NT', 'General Epistles', 5, '1Jn'],
  [63, '2 John', 'NT', 'General Epistles', 1, '2Jn'],
  [64, '3 John', 'NT', 'General Epistles', 1, '3Jn'],
  [65, 'Jude', 'NT', 'General Epistles', 1, 'Jud'],
  [66, 'Revelation', 'NT', 'Apocalyptic', 22, 'Rev'],
];

const insertBook = db.prepare(
  'INSERT INTO books (id, name, testament, genre, total_chapters, abbreviation) VALUES (?, ?, ?, ?, ?, ?)'
);
const insertBooksTransaction = db.transaction((books) => {
  for (const b of books) insertBook.run(...b);
});
insertBooksTransaction(booksData);
console.log('Seeded 66 books.');

// Archaic Dictionary Data
const dictionaryData = [
  ['begotten', 'Generated, fathered, or brought into existence; uniquely born of the Father.', 'John 3:16', 'G3439'],
  ['beseech', 'To earnestly ask, plead, implore, or entreat.', 'Romans 12:1', 'G3870'],
  ['betwixt', 'Between; in the middle of two things or persons.', 'Philippians 1:23', 'G1722'],
  ['bewray', 'To reveal, expose, or make known involuntarily.', 'Matthew 26:73', 'G1212'],
  ['bowels', 'Deepest inner affections, compassion, tender mercy, or heartfelt love.', 'Colossians 3:12', 'G4698'],
  ['concision', 'Mutilation; a cutting off (used contemptuously of mere physical circumcision).', 'Philippians 3:2', 'G2699'],
  ['conversation', 'Way of life, conduct, behavior, or citizenship.', 'Philippians 1:27', 'G4176'],
  ['dayspring', 'The dawn, daybreak, or the rising of the sun (symbol of the Messiah).', 'Luke 1:78', 'G395'],
  ['environ', 'To surround, encompass, or encircle.', 'Joshua 7:9', 'H5437'],
  ['eschew', 'To actively avoid, shun, or turn away from evil.', '1 Peter 3:11', 'G1578'],
  ['fain', 'Gladly, eagerly, or desiring with longing.', 'Luke 15:16', 'G1937'],
  ['firkin', 'An ancient liquid measure equal to about 9 US gallons (34 liters).', 'John 2:6', 'G3355'],
  ['froward', 'Perverse, willful, contrary, disobedient, or rebellious.', 'Proverbs 4:24', 'H6141'],
  ['gainsay', 'To contradict, oppose in speech, or deny.', 'Luke 21:15', 'G471'],
  ['gird', 'To fasten around with a belt; to prepare oneself for action or battle.', '1 Peter 1:13', 'G328'],
  ['goodman', 'Master of the house, head of the family, or householder.', 'Matthew 24:43', 'G3617'],
  ['habergeon', 'A sleeveless coat of armor, breastplate, or chainmail.', 'Exodus 28:32', 'H8473'],
  ['halter', 'To hesitate, waver between two opinions, or limp.', '1 Kings 18:21', 'H6452'],
  ['hart', 'An adult male red deer or stag.', 'Psalms 42:1', 'H354'],
  ['holpen', 'Past participle of help; assisted, supported, or sustained.', 'Luke 1:54', 'G482'],
  ['husbandman', 'A farmer, vine-dresser, or tiller of the soil.', 'John 15:1', 'G1092'],
  ['kine', 'Plural of cow; cattle.', 'Genesis 41:2', 'H6510'],
  ['meat', 'Food in general of any kind, not exclusively animal flesh.', 'Genesis 1:29', 'H402'],
  ['minish', 'To diminish, lessen, or reduce in number or size.', 'Exodus 5:19', 'H1639'],
  ['nigh', 'Near in place, time, or relationship; close at hand.', 'Psalms 34:18', 'H7138'],
  ['peep', 'To chirp or speak in a soft, whispering, or muttered voice.', 'Isaiah 8:19', 'H6850'],
  ['privily', 'Secretly, privately, or in a concealed manner.', 'Matthew 1:19', 'G2977'],
  ['quicken', 'To make alive, impart life to, or resurrect.', 'Ephesians 2:1', 'G2227'],
  ['saving', 'Except, besides, or other than.', 'Matthew 5:32', 'G3924'],
  ['scrip', 'A small bag, purse, or traveller’s wallet for carrying food and provisions.', 'Matthew 10:10', 'G4082'],
  ['shew', 'Archaic spelling of show; to reveal, display, or demonstrate.', 'Psalms 16:11', 'H3045'],
  ['smote', 'Past tense of smite; struck, hit forcefully, or attacked.', 'Exodus 2:12', 'H5221'],
  ['straightway', 'Immediately, at once, without delay.', 'Mark 1:18', 'G2112'],
  ['succour', 'To run to the aid of, help, assist, or relieve.', 'Hebrews 2:18', 'G997'],
  ['trow', 'To believe, suppose, think, or imagine.', 'Luke 17:9', 'G1380'],
  ['twain', 'Two; a pair.', 'Matthew 5:41', 'G1417'],
  ['unawares', 'Without realizing, unexpectedly, or unintentionally.', 'Hebrews 13:2', 'G2990'],
  ['verily', 'Truly, assuredly, certainly; in truth.', 'John 3:3', 'G281'],
  ['virtue', 'Moral excellence; power, strength, or miraculous healing energy.', 'Mark 5:30', 'G1411'],
  ['wax', 'To grow, increase, become, or expand over time.', 'Luke 1:80', 'G837'],
  ['whithersoever', 'To whatever place; wherever.', 'Joshua 1:9', 'H834'],
  ['wist', 'Past tense of wit; knew, understood, or realized.', 'Luke 2:49', 'G1492'],
  ['wot', 'Present tense of wit; know, understand, or perceive.', 'Romans 11:2', 'G1492'],
  ['wont', 'Accustomed, used to, habituated.', 'Matthew 27:15', 'G1486'],
  ['yea', 'Yes; indeed, truly, even more so.', 'Matthew 5:37', 'G3483'],
];

const insertDict = db.prepare(
  'INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id) VALUES (?, ?, ?, ?)'
);
const insertDictTx = db.transaction((dicts) => {
  for (const d of dicts) insertDict.run(...d);
});
insertDictTx(dictionaryData);
console.log('Seeded dictionary entries.');

// Topics Data
const topicsData = [
  [1, 'Love & Charity', 'Virtues'],
  [2, 'Faith & Trust', 'Spiritual Life'],
  [3, 'Anxiety & Fear', 'Comfort & Guidance'],
  [4, 'Salvation & Grace', 'Doctrines'],
  [5, 'Wisdom & Understanding', 'Spiritual Life'],
  [6, 'Forgiveness & Mercy', 'Virtues'],
  [7, 'Hope & Assurance', 'Comfort & Guidance'],
  [8, 'Peace & Stillness', 'Comfort & Guidance'],
  [9, 'Strength & Courage', 'Spiritual Life'],
  [10, 'Prayer & Supplication', 'Spiritual Life'],
];

const insertTopic = db.prepare('INSERT INTO topics (id, title, category) VALUES (?, ?, ?)');
const insertTopicsTx = db.transaction((topics) => {
  for (const t of topics) insertTopic.run(...t);
});
insertTopicsTx(topicsData);
console.log('Seeded curated topics.');

// Comprehensive Canonical Verses Seed across OT and NT with Red Letter tags
const versesData = [
  // Genesis 1 (Full Chapter 1:1 - 1:10 sample and key verses)
  [1, 1, 1, 1, 'In the beginning God created the heaven and the earth.', 0],
  [2, 1, 1, 2, 'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.', 0],
  [3, 1, 1, 3, 'And God said, Let there be light: and there was light.', 0],
  [4, 1, 1, 4, 'And God saw the light, that it was good: and God divided the light from the darkness.', 0],
  [5, 1, 1, 5, 'And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.', 0],
  [6, 1, 1, 6, 'And God said, Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.', 0],
  [7, 1, 1, 7, 'And God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament: and it was so.', 0],
  [8, 1, 1, 8, 'And God called the firmament Heaven. And the evening and the morning were the second day.', 0],
  [9, 1, 1, 9, 'And God said, Let the waters under the heaven be gathered together unto one place, and let the dry land appear: and it was so.', 0],
  [10, 1, 1, 10, 'And God called the dry land Earth; and the gathering together of the waters called he Seas: and God saw that it was good.', 0],
  [11, 1, 1, 26, 'And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth.', 0],
  [12, 1, 1, 27, 'So God created man in his own image, in the image of God created he him; male and female created he them.', 0],
  [13, 1, 1, 31, 'And God saw every thing that he had made, and, behold, it was very good. And the evening and the morning were the sixth day.', 0],

  // Psalm 23 (Full Chapter)
  [20, 19, 23, 1, 'The LORD is my shepherd; I shall not want.', 0],
  [21, 19, 23, 2, 'He maketh me to lie down in green pastures: he leadeth me beside the still waters.', 0],
  [22, 19, 23, 3, 'He restoreth my soul: he leadeth me in the paths of righteousness for his name’s sake.', 0],
  [23, 19, 23, 4, 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.', 0],
  [24, 19, 23, 5, 'Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.', 0],
  [25, 19, 23, 6, 'Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.', 0],

  // Psalm 91 (Key verses)
  [30, 19, 91, 1, 'He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.', 0],
  [31, 19, 91, 2, 'I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.', 0],
  [32, 19, 91, 4, 'He shall cover thee with his feathers, and under his wings shalt thou trust: his truth shall be thy shield and buckler.', 0],
  [33, 19, 91, 11, 'For he shall give his angels charge over thee, to keep thee in all thy ways.', 0],

  // Proverbs 3:5-6
  [40, 20, 3, 5, 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.', 0],
  [41, 20, 3, 6, 'In all thy ways acknowledge him, and he shall direct thy paths.', 0],

  // Isaiah 40:31
  [50, 23, 40, 31, 'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.', 0],

  // Isaiah 41:10
  [51, 23, 41, 10, 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.', 0],

  // Matthew 5 (Beatitudes - Red Letter)
  [60, 40, 5, 1, 'And seeing the multitudes, he went up into a mountain: and when he was set, his disciples came unto him:', 0],
  [61, 40, 5, 2, 'And he opened his mouth, and taught them, saying,', 0],
  [62, 40, 5, 3, 'Blessed are the poor in spirit: for theirs is the kingdom of heaven.', 1],
  [63, 40, 5, 4, 'Blessed are they that mourn: for they shall be comforted.', 1],
  [64, 40, 5, 5, 'Blessed are the meek: for they shall inherit the earth.', 1],
  [65, 40, 5, 6, 'Blessed are they which do hunger and thirst after righteousness: for they shall be filled.', 1],
  [66, 40, 5, 7, 'Blessed are the merciful: for they shall obtain mercy.', 1],
  [67, 40, 5, 8, 'Blessed are the pure in heart: for they shall see God.', 1],
  [68, 40, 5, 9, 'Blessed are the peacemakers: for they shall be called the children of God.', 1],
  [69, 40, 5, 14, 'Ye are the light of the world. A city that is set on an hill cannot be hid.', 1],
  [70, 40, 5, 16, 'Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.', 1],

  // Matthew 6:33-34 (Red Letter)
  [80, 40, 6, 33, 'But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.', 1],
  [81, 40, 6, 34, 'Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself. Sufficient unto the day is the evil thereof.', 1],

  // Matthew 11:28-30 (Red Letter)
  [90, 40, 11, 28, 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.', 1],
  [91, 40, 11, 29, 'Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and ye shall find rest unto your souls.', 1],
  [92, 40, 11, 30, 'For my yoke is easy, and my burden is light.', 1],

  // John 1:1-5
  [100, 43, 1, 1, 'In the beginning was the Word, and the Word was with God, and the Word was God.', 0],
  [101, 43, 1, 2, 'The same was in the beginning with God.', 0],
  [102, 43, 1, 3, 'All things were made by him; and without him was not any thing made that was made.', 0],
  [103, 43, 1, 4, 'In him was life; and the life was the light of men.', 0],
  [104, 43, 1, 5, 'And the light shineth in darkness; and the darkness comprehended it not.', 0],
  [105, 43, 1, 14, 'And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.', 0],

  // John 3:16-17 (Red Letter)
  [110, 43, 3, 16, 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.', 1],
  [111, 43, 3, 17, 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.', 1],

  // John 14:1-6 (Red Letter)
  [120, 43, 14, 1, 'Let not your heart be troubled: ye believe in God, believe also in me.', 1],
  [121, 43, 14, 2, 'In my Father’s house are many mansions: if it were not so, I would have told you. I go to prepare a place for you.', 1],
  [122, 43, 14, 3, 'And if I go and prepare a place for you, I will come again, and receive you unto myself; that where I am, there ye may be also.', 1],
  [123, 43, 14, 6, 'Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.', 1],
  [124, 43, 14, 27, 'Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.', 1],

  // Romans 8:28, 31, 38-39
  [130, 45, 8, 28, 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.', 0],
  [131, 45, 8, 31, 'What shall we then say to these things? If God be for us, who can be against us?', 0],
  [132, 45, 8, 38, 'For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,', 0],
  [133, 45, 8, 39, 'Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.', 0],

  // Romans 12:1-2
  [140, 45, 12, 1, 'I beseech you therefore, brethren, by the mercies of God, that ye present your bodies a living sacrifice, holy, acceptable unto God, which is your reasonable service.', 0],
  [141, 45, 12, 2, 'And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.', 0],

  // 1 Corinthians 13:4-8, 13 (The Love Chapter)
  [150, 46, 13, 4, 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,', 0],
  [151, 46, 13, 5, 'Doth not behave itself unseemly, seeketh not her own, is not easily provoked, thinketh no evil;', 0],
  [152, 46, 13, 6, 'Rejoiceth not in iniquity, but rejoiceth in the truth;', 0],
  [153, 46, 13, 7, 'Beareth all things, believeth all things, hopeth all things, endureth all things.', 0],
  [154, 46, 13, 8, 'Charity never faileth: but whether there be prophecies, they shall fail; whether there be tongues, they shall cease; whether there be knowledge, it shall vanish away.', 0],
  [155, 46, 13, 13, 'And now abideth faith, hope, charity, these three; but the greatest of these is charity.', 0],

  // Philippians 4:6-7, 13
  [160, 50, 4, 6, 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.', 0],
  [161, 50, 4, 7, 'And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.', 0],
  [162, 50, 4, 13, 'I can do all things through Christ which strengtheneth me.', 0],
  [163, 50, 4, 19, 'But my God shall supply all your need according to his riches in glory by Christ Jesus.', 0],

  // Hebrews 11:1, 6
  [170, 58, 11, 1, 'Now faith is the substance of things hoped for, the evidence of things not seen.', 0],
  [171, 58, 11, 6, 'But without faith it is impossible to please him: for he that cometh to God must believe that he is, and that he is a rewarder of them that diligently seek him.', 0],

  // James 1:2-5
  [180, 59, 1, 2, 'My brethren, count it all joy when ye fall into divers temptations;', 0],
  [181, 59, 1, 3, 'Knowing this, that the trying of your faith worketh patience.', 0],
  [182, 59, 1, 4, 'But let patience have her perfect work, that ye may be perfect and entire, wanting nothing.', 0],
  [183, 59, 1, 5, 'If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.', 0],

  // 1 Peter 5:7
  [190, 60, 5, 7, 'Casting all your care upon him; for he careth for you.', 0],

  // 1 John 4:7-8, 18-19
  [200, 62, 4, 7, 'Beloved, let us love one another: for love is of God; and every one that loveth is born of God, and knoweth God.', 0],
  [201, 62, 4, 8, 'He that loveth not knoweth not God; for God is love.', 0],
  [202, 62, 4, 18, 'There is no fear in love; but perfect love casteth out fear: because fear hath torment. He that feareth is not made perfect in love.', 0],
  [203, 62, 4, 19, 'We love him, because he first loved us.', 0],

  // Revelation 21:3-4
  [210, 66, 21, 3, 'And I heard a great voice out of heaven saying, Behold, the tabernacle of God is with men, and he will dwell with them, and they shall be his people, and God himself shall be with them, and be their God.', 0],
  [211, 66, 21, 4, 'And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away.', 0],
];

const bookMap = new Map(booksData.map((b) => [b[0], b[1]]));

const insertVerse = db.prepare(
  'INSERT INTO verses (id, book_id, chapter, verse, text, is_red_letter) VALUES (?, ?, ?, ?, ?, ?)'
);
const insertFts = db.prepare(
  'INSERT INTO fts_verses (verse_id, book_name, chapter, verse, text) VALUES (?, ?, ?, ?, ?)'
);

const insertVersesTx = db.transaction((verses) => {
  for (const v of verses) {
    insertVerse.run(...v);
    const bookName = bookMap.get(v[1]) || 'Unknown';
    insertFts.run(v[0], bookName, v[2], v[3], v[4]);
  }
});
insertVersesTx(versesData);
console.log(`Seeded ${versesData.length} verses and populated FTS5 index.`);

// Map topics to verses
const topicVersesData = [
  // 1: Love & Charity -> John 3:16, 1 Cor 13:4, 1 Cor 13:13, 1 John 4:7, 1 John 4:8, 1 John 4:19
  [1, 110], [1, 150], [1, 155], [1, 200], [1, 201], [1, 203],
  // 2: Faith & Trust -> Prov 3:5, Prov 3:6, Heb 11:1, Heb 11:6, James 1:3
  [2, 40], [2, 41], [2, 170], [2, 171], [2, 181],
  // 3: Anxiety & Fear -> Isa 41:10, Matt 6:34, Phil 4:6, 1 Pet 5:7, 1 John 4:18
  [3, 51], [3, 81], [3, 160], [3, 190], [3, 202],
  // 4: Salvation & Grace -> John 3:16, John 14:6, Rom 8:38, Rom 8:39
  [4, 110], [4, 123], [4, 132], [4, 133],
  // 5: Wisdom & Understanding -> Prov 3:5, James 1:5
  [5, 40], [5, 183],
  // 6: Forgiveness & Mercy -> Matt 5:7, Psalm 23:6, James 1:2
  [6, 66], [6, 25], [6, 180],
  // 7: Hope & Assurance -> Rom 8:28, Isa 40:31, 1 Cor 13:13, Rev 21:4
  [7, 130], [7, 50], [7, 155], [7, 211],
  // 8: Peace & Stillness -> Psalm 23:2, John 14:27, Phil 4:7
  [8, 21], [8, 124], [8, 161],
  // 9: Strength & Courage -> Isa 40:31, Isa 41:10, Phil 4:13, Psalm 91:2
  [9, 50], [9, 51], [9, 162], [9, 31],
  // 10: Prayer & Supplication -> Matt 6:33, Phil 4:6, Matt 11:28
  [10, 80], [10, 160], [10, 90]
];

const insertTopicVerse = db.prepare('INSERT INTO topic_verses (topic_id, verse_id) VALUES (?, ?)');
const insertTopicVersesTx = db.transaction((tv) => {
  for (const item of tv) insertTopicVerse.run(...item);
});
insertTopicVersesTx(topicVersesData);
console.log('Linked topic verse mappings.');

// Optimize database
db.exec('PRAGMA optimize;');
db.close();

console.log(`Database generated successfully at: ${dbPath}`);
