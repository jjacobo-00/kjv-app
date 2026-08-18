const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'assets', 'databases', 'kjv.db'));

console.log('Testing Scripture Reference Lookup for New Topics...');

const findVerse = (bookName, chapter, verse) => {
  const row = db.prepare(`
    SELECT v.id, b.name as bookName, v.chapter, v.verse, v.text
    FROM verses v
    JOIN books b ON v.book_id = b.id
    WHERE LOWER(b.name) = LOWER(?) AND v.chapter = ? AND v.verse = ?
  `).get(bookName, chapter, verse);
  return row;
};

console.log('Genesis 9:16:', findVerse('Genesis', 9, 16));
console.log('Isaiah 53:5:', findVerse('Isaiah', 53, 5));
console.log('Micah 6:8:', findVerse('Micah', 6, 8));
console.log('Matthew 5:3:', findVerse('Matthew', 5, 3));
console.log('Revelation 21:4:', findVerse('Revelation', 21, 4));
