const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, '..', 'assets', 'databases', 'kjv.db'));

// Get all existing dictionary words
const existing = new Set(
  db.prepare('SELECT word FROM dictionary').all().map(r => r.word.toLowerCase())
);
console.log('Current dictionary size:', existing.size);

// =========================================================================
// 1. SCAN ENTIRE BIBLE FOR FREQUENT WORDS NOT IN DICTIONARY
// =========================================================================
const allVerses = db.prepare('SELECT book_id, text FROM verses').all();
const wordFreq = {};
const phraseFreq = {};

for (const row of allVerses) {
  const text = row.text.toLowerCase();
  const tokens = text.replace(/[^a-z\s'-]/g, '').split(/\s+/).filter(t => t.length >= 3);
  
  for (const t of tokens) {
    if (!existing.has(t)) {
      wordFreq[t] = (wordFreq[t] || 0) + 1;
    }
  }
}

// =========================================================================
// 2. FIND ALL PROPER NAMES (Capitalized words) NOT IN DICTIONARY
// =========================================================================
const nameFreq = {};
for (const row of allVerses) {
  // Match capitalized words that aren't at sentence start
  const matches = row.text.match(/(?<=\s)[A-Z][a-z]{2,}/g) || [];
  for (const name of matches) {
    const lower = name.toLowerCase();
    if (!existing.has(lower) && !existing.has(name)) {
      nameFreq[name] = (nameFreq[name] || 0) + 1;
    }
  }
}

// =========================================================================
// 3. CATEGORIZE MISSING WORDS
// =========================================================================

// Common English words to exclude (not worth defining)
const SKIP_WORDS = new Set([
  'the','and','that','shall','unto','they','them','with','which','said','their',
  'have','will','thee','from','when','this','were','upon','there','then','people',
  'came','house','into','come','children','before','your','also','land','against',
  'hand','saying','made','went','even','every','therefore','these','because','after',
  'things','sons','down','make','over','what','father','great','name','away','among',
  'thereof','forth','give','neither','days','take','city','brought','pass','heart',
  'according','should','whom','know','took','thus','bring','good','place','word',
  'fathers','more','sent','again','like','mine','heard','about','called','time',
  'kings','evil','holy','hundred','heaven','done','brethren','many','words','hear',
  'thing','fire','years','himself','thousand','speak','spirit','voice','eyes','cast',
  'given','priest','servant','answered','servants','three','together','than','ever',
  'gave','those','other','through','seven','hands','soul','would','life','cities',
  'another','blood','priests','commanded','side','first','peace','without','sword',
  'mouth','flesh','work','gold','face','high','themselves','found','glory','where',
  'fear','water','wife','under','death','drink','brother','year','until','burnt',
  'head','dead','keep','both','bread','woman','right','none','left','toward',
  'five','wicked','stood','taken','chief','nations','sight','same','been','four',
  'cause','daughter','silver','round','whose','pray','love','night','young',
  'deliver','judgment','twenty','field','delivered','being','written','waters',
  'turned','spoken','lord','king','not','for','all','was','his','but','are',
  'you','had','one','our','him','her','she','man','men','two','out','let',
  'day','own','did','god','son','now','may','put','set','way','say','see',
  'far','old','yet','new','ten','off','how','nor','who','end','top','why',
  'can','has','got','too','its','saw','ran','eat','sat','lay','ask','get',
  'cut','met','die','led','war','cry','sin','fit','bid','few','won','ago',
  'hath','thou','also','art','nor','was','had','may','yea','nay'
]);

// Filter to meaningful archaic/biblical words
const archaicPatterns = /eth$|est$|edst$|ment$|tion$|ness$/;
const sortedWords = Object.entries(wordFreq)
  .filter(([w, c]) => c >= 8 && !SKIP_WORDS.has(w) && w.length >= 4)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 150);

const sortedNames = Object.entries(nameFreq)
  .filter(([n, c]) => c >= 5)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 100);

console.log('\n========================================');
console.log('TOP 150 MISSING FREQUENT WORDS (8+ occurrences):');
console.log('========================================');
for (const [w, c] of sortedWords) {
  console.log(`${String(c).padStart(5)}x  ${w}`);
}

console.log('\n========================================');
console.log('TOP 100 MISSING PROPER NAMES (5+ occurrences):');
console.log('========================================');
for (const [n, c] of sortedNames) {
  console.log(`${String(c).padStart(5)}x  ${n}`);
}

// =========================================================================
// 4. FIND KJV-SPECIFIC ARCHAIC VERB FORMS (-eth, -est, -edst)
// =========================================================================
const archaicVerbs = Object.entries(wordFreq)
  .filter(([w, c]) => c >= 5 && (w.endsWith('eth') || w.endsWith('est') || w.endsWith('edst')) && !SKIP_WORDS.has(w))
  .sort((a, b) => b[1] - a[1])
  .slice(0, 60);

console.log('\n========================================');
console.log('TOP 60 MISSING ARCHAIC VERB FORMS (-eth/-est):');
console.log('========================================');
for (const [w, c] of archaicVerbs) {
  console.log(`${String(c).padStart(5)}x  ${w}`);
}

// =========================================================================
// 5. BOOK-BY-BOOK ANALYSIS: Find words unique to specific books
// =========================================================================
const bookNames = db.prepare('SELECT id, name FROM books ORDER BY id').all();
const bookWordSets = {};
for (const book of bookNames) {
  bookWordSets[book.name] = new Set();
}

for (const row of allVerses) {
  const bookName = bookNames.find(b => b.id === row.book_id)?.name;
  if (!bookName) continue;
  const tokens = row.text.toLowerCase().replace(/[^a-z\s'-]/g, '').split(/\s+/).filter(t => t.length >= 4);
  for (const t of tokens) {
    if (!existing.has(t) && !SKIP_WORDS.has(t)) {
      bookWordSets[bookName].add(t);
    }
  }
}

console.log('\n========================================');
console.log('MISSING UNIQUE WORDS PER MAJOR BOOK (sample):');
console.log('========================================');
const keyBooks = ['Genesis','Exodus','Leviticus','Psalms','Proverbs','Isaiah','Matthew','John','Romans','Revelation'];
for (const b of keyBooks) {
  if (bookWordSets[b]) {
    const arr = [...bookWordSets[b]].slice(0, 15);
    console.log(`${b}: ${arr.join(', ')}`);
  }
}
