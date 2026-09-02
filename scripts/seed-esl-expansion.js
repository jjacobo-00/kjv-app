/**
 * seed-esl-expansion.js
 *
 * Expands the KJV dictionary with ~260+ ESL-friendly definitions for:
 *   - High-frequency nouns (brethren, saints, disciples, etc.)
 *   - Common verbs and past tenses (laid, prevailed, forsaken, etc.)
 *   - Adjectives & adverbs (wicked, fruitful, grievous, etc.)
 *   - Pauline & theological terms (principalities, dominions, preeminence, etc.)
 *   - NT Names & Places (Timotheus, Timotheos, Pilate, Thessalonica, etc.)
 *   - General biblical ESL vocabulary
 *
 * Run: node scripts/seed-esl-expansion.js
 */

const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

const partA = require('./seed-esl-expansion-partA.js');
const partB = require('./seed-esl-expansion-partB.js');

// Merge and deduplicate
const extraEntries = [
  {
    word: 'Timotheos',
    modern_meaning: 'Greek form of Timothy ("honoring God"); faithful young co-worker and disciple of the apostle Paul.',
    kjv_context: '1 Corinthians 4:17; Colossians 1:1',
    strongs_id: 'G5095'
  },
  {
    word: 'principality',
    modern_meaning: 'A high rank of ruling power or dominion, especially used of high-ranking angelic or demonic rulers.',
    kjv_context: 'Romans 8:38; Ephesians 1:21',
    strongs_id: 'G746'
  },
  {
    word: 'dominion',
    modern_meaning: 'Supreme authority, sovereignty, lordship, or the territory ruled by a sovereign power.',
    kjv_context: 'Genesis 1:26; Colossians 1:16',
    strongs_id: 'G2963 / H4474'
  }
];

const allEntries = [...partA, ...partB, ...extraEntries];
const deduped = new Map();

for (const entry of allEntries) {
  if (!entry || !entry.word) continue;
  const key = entry.word.toLowerCase();
  deduped.set(key, entry);
}

const entries = [...deduped.values()];
console.log(`Total unique entries to process: ${entries.length}`);

// Prepare upsert statement
const stmt = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id
`);

const beforeCount = db.prepare('SELECT COUNT(*) as c FROM dictionary').get().c;
console.log(`Dictionary entries BEFORE: ${beforeCount}`);

const insertMany = db.transaction((rows) => {
  let inserted = 0;
  let updated = 0;
  for (const row of rows) {
    const existing = db.prepare('SELECT id FROM dictionary WHERE word = ? COLLATE NOCASE').get(row.word);
    stmt.run({
      word: row.word,
      modern_meaning: row.modern_meaning,
      kjv_context: row.kjv_context || '',
      strongs_id: row.strongs_id || ''
    });
    if (existing) {
      updated++;
    } else {
      inserted++;
    }
  }
  return { inserted, updated };
});

const result = insertMany(entries);

const afterCount = db.prepare('SELECT COUNT(*) as c FROM dictionary').get().c;

console.log(`\nResults:`);
console.log(`  New entries inserted: ${result.inserted}`);
console.log(`  Existing entries updated: ${result.updated}`);
console.log(`  Dictionary entries AFTER: ${afterCount}`);
console.log(`  Net new: ${afterCount - beforeCount}`);
console.log(`\n✅ Done!`);
