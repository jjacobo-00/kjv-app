const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

function testQuery(query) {
  const cleaned = query.trim().replace(/[^a-zA-Z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned || cleaned.length === 0) return [];
  const tokens = cleaned.split(' ').filter((t) => t.length > 0);
  const sanitized = tokens.map((t) => `"${t}"*`).join(' ');

  console.log(`Original: "${query}" -> Cleaned: "${cleaned}" -> FTS MATCH: "${sanitized}"`);

  const stmt = db.prepare(`
    SELECT verse_id, book_name, chapter, verse, text
    FROM fts_verses
    WHERE text MATCH ?
    LIMIT 5
  `);

  try {
    const res = stmt.all(sanitized);
    console.log(`Success! Matches count: ${res.length}`);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

testQuery('Hebrew 3:');
testQuery('Hebrew:');
testQuery('John 3:16');
testQuery('faith & love');
testQuery('***');
