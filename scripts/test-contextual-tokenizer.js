const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, '..', 'assets', 'databases', 'kjv.db'));

const dictRows = db.prepare('SELECT word, modern_meaning, kjv_context, strongs_id FROM dictionary').all();
const dictionary = {};
for (const r of dictRows) {
  dictionary[r.word.toLowerCase()] = r;
}

const multiWordKeys = Object.keys(dictionary)
  .filter((k) => k.includes(' '))
  .sort((a, b) => b.length - a.length);

function tokenizeVerseText(verseText, dictionary) {
  if (!verseText) return [];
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
          definition: dictionary[phrase.toLowerCase()],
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
    const def = dictionary[cleanWord];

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

const testVerses = [
  'Ye blind guides, which strain at a gnat, and swallow a camel.',
  'To appoint unto them that mourn in Zion, to give unto them beauty for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness;',
  'Therefore if thine enemy hunger, feed him; if he thirst, give him drink: for in so doing thou shalt heap coals of fire on his head.',
  'Every good gift and every perfect gift is from above, and cometh down from the Father of lights, with whom is no variableness, neither shadow of turning.',
  'Wherefore gird up the loins of your mind, be sober, and hope to the end for the grace that is to be brought unto you at the revelation of Jesus Christ;'
];

for (const tv of testVerses) {
  console.log('\n--- VERSE: ' + tv);
  const tokens = tokenizeVerseText(tv, dictionary);
  const archaicTokens = tokens.filter(t => t.isArchaic);
  for (const at of archaicTokens) {
    console.log('  [TOOLTIP] "' + at.text + '" -> ' + at.definition.modern_meaning.substring(0, 75) + '...');
  }
}
