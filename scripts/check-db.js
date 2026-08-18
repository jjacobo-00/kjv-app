const Database = require('better-sqlite3');
const db = new Database('assets/databases/kjv.db');

const total = db.prepare('SELECT count(*) as c FROM dictionary').get().c;
console.log('Total dictionary entries:', total);

const samples = db.prepare(`
  SELECT word, substr(modern_meaning, 1, 80) as preview FROM dictionary
  WHERE word IN ('Abraham','Jesus','Jerusalem','firmament','help meet','tree of life','altar','covenant','propitiation','mustard seed','bruise','vagabond','giants','fig leaves')
`).all();

console.log('\nSample entries:');
for (const s of samples) {
  console.log(`  ${s.word}: ${s.preview}...`);
}
