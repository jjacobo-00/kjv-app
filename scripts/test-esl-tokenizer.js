const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'assets', 'databases', 'kjv.db'));

// Load dictionary map
const rows = db.prepare('SELECT id, word, modern_meaning, kjv_context, strongs_id FROM dictionary').all();
const dictionary = {};
for (const r of rows) {
  dictionary[r.word.toLowerCase()] = {
    id: r.id,
    word: r.word,
    modernMeaning: r.modern_meaning,
    kjvContext: r.kjv_context,
    strongsId: r.strongs_id
  };
}

// Tokenizer logic from src/utils/archaicTokenizer.ts
function tokenizeVerseText(verseText, dict) {
  if (!verseText) return [];
  if (!dict || Object.keys(dict).length === 0) {
    return [{ text: verseText, isArchaic: false }];
  }

  const multiWordKeys = Object.keys(dict)
    .filter((k) => k.includes(' '))
    .sort((a, b) => b.length - a.length);

  const tokens = [];
  let remaining = verseText;

  while (remaining.length > 0) {
    let matchedMultiWord = false;

    for (const phrase of multiWordKeys) {
      const regex = new RegExp('^(' + phrase.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + ')\\b', 'i');
      const match = remaining.match(regex);
      if (match) {
        tokens.push({
          text: match[0],
          isArchaic: true,
          definition: dict[phrase.toLowerCase()],
        });
        remaining = remaining.substring(match[0].length);
        matchedMultiWord = true;
        break;
      }
    }

    if (matchedMultiWord) continue;

    const singleMatch = remaining.match(/^(\s+|[.,;:?!—()[\]"'“”‘’]+|[a-zA-Z0-9-]+|.)/);
    if (!singleMatch) break;

    const chunk = singleMatch[0];
    const cleanWord = chunk.toLowerCase().replace(/[^a-z-]/g, '');
    const def = dict[cleanWord];

    if (def && cleanWord.length >= 2) {
      tokens.push({
        text: chunk,
        isArchaic: true,
        definition: def,
      });
    } else {
      tokens.push({
        text: chunk,
        isArchaic: false,
      });
    }

    remaining = remaining.substring(chunk.length);
  }

  return tokens;
}

// Test sample verses
const testVerses = [
  "And he said unto them, The Son of man is Lord also of the sabbath.",
  "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  "And thou shalt make the horns of the altar upon the four corners thereof.",
  "And straightway the fountain of her blood was dried up; and she felt in her body that she was healed of that plague.",
  "Then shall the dust return to the earth as it was: and the spirit shall return unto God who gave it.",
  "And as Jesus passed by, he saw a man which was blind from his birth."
];

console.log('Testing Tokenizer on Real Verses:\n');
for (const v of testVerses) {
  console.log('ORIGINAL:', v);
  const tokens = tokenizeVerseText(v, dictionary);
  const highlighted = tokens.map(t => t.isArchaic ? `[${t.text}*]` : t.text).join('');
  console.log('TOKENS:  ', highlighted);
  const matchedWords = tokens.filter(t => t.isArchaic).map(t => t.definition.word);
  console.log('MATCHES: ', matchedWords.join(', '));
  console.log('----------------------------------------------------');
}
