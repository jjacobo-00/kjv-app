const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

console.log('Checking topic_verses table schema:');
const sample = db.prepare('SELECT * FROM topic_verses LIMIT 5').all();
console.log('Sample topic_verses:', sample);

const schema = db.prepare("SELECT sql FROM sqlite_master WHERE name='topic_verses'").get();
console.log('topic_verses SQL:', schema.sql);

const topicsSchema = db.prepare("SELECT sql FROM sqlite_master WHERE name='topics'").get();
console.log('topics SQL:', topicsSchema.sql);
