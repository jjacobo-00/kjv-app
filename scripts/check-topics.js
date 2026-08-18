const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

console.log('Inspecting topics schema & current data:');
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
console.log('Tables:', tables);

const topics = db.prepare('SELECT * FROM topics').all();
console.log('Current topics count:', topics.length);
console.log('Sample topics:', topics);

const topicVersesCount = db.prepare('SELECT COUNT(*) as cnt FROM topic_verses').get();
console.log('Current topic_verses count:', topicVersesCount.cnt);
