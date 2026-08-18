const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

console.log('Testing clean FTS query on', dbPath);

const stmt = db.prepare(`
  SELECT verse_id, book_name, chapter, verse, text
  FROM fts_verses
  WHERE text MATCH ?
  LIMIT ? OFFSET ?
`);

const rows = stmt.all('faith*', 10, 0);
console.log('FTS results count for "faith*":', rows.length);
console.log('Sample result:', rows[0]);
