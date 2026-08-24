/**
 * seed-whole-bible-tooltips.js
 * 
 * Comprehensive whole-Bible dictionary expansion.
 * Adds ~548 new archaic word definitions covering:
 *   - Core KJV pronouns & grammar particles
 *   - Archaic verb forms (-eth, -est, -edst)
 *   - Hard vocabulary & unfamiliar nouns
 *   - Theological & doctrinal terms
 *   - Biblical nouns (animals, plants, materials)
 *
 * Run: node scripts/seed-whole-bible-tooltips.js
 */

const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

// Load all 3 part files
const part1 = require('./seed-whole-bible-tooltips-part1.js');
const part2 = require('./seed-whole-bible-tooltips-part2.js');
const part3 = require('./seed-whole-bible-tooltips-part3.js');

// Merge and deduplicate (later parts override earlier if same word)
const allEntries = [...part1, ...part2, ...part3];
const deduped = new Map();
for (const entry of allEntries) {
  const key = entry.word.toLowerCase();
  deduped.set(key, entry);
}

const entries = [...deduped.values()];
console.log(`Total unique entries to insert: ${entries.length}`);

// Prepare the upsert statement
const stmt = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id
`);

// Count before
const beforeCount = db.prepare('SELECT COUNT(*) as c FROM dictionary').get().c;
console.log(`Dictionary entries BEFORE: ${beforeCount}`);

// Run all inserts in a transaction
const insertMany = db.transaction((rows) => {
  let inserted = 0;
  let updated = 0;
  for (const row of rows) {
    const existing = db.prepare('SELECT id FROM dictionary WHERE word = ? COLLATE NOCASE').get(row.word);
    const result = stmt.run({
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

// Count after
const afterCount = db.prepare('SELECT COUNT(*) as c FROM dictionary').get().c;

console.log(`\\nResults:`);
console.log(`  New entries inserted: ${result.inserted}`);
console.log(`  Existing entries updated: ${result.updated}`);
console.log(`  Dictionary entries AFTER: ${afterCount}`);
console.log(`  Net new: ${afterCount - beforeCount}`);
console.log(`\\n✅ Done!`);
