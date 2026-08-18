const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

console.log('Seeding Targeted Narrative, Historical & ESL Lexicon Words into SQLite...');

const insertStmt = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id;
`);

const allVerses = db.prepare('SELECT id, book_id, chapter, verse, text FROM verses').all();
const books = db.prepare('SELECT id, name FROM books').all();
const bookMap = new Map(books.map(b => [b.id, b.name]));

function findVerseContext(phrase) {
  const lowerPhrase = phrase.toLowerCase();
  for (const v of allVerses) {
    if (v.text.toLowerCase().includes(lowerPhrase)) {
      const bName = bookMap.get(v.book_id);
      return `${bName} ${v.chapter}:${v.verse}`;
    }
  }
  return null;
}

const NEW_TARGET_WORDS = [
  // --- USER SPECIFIC REQUESTS ---
  {
    word: "departed",
    meaning: "Left, went away, traveled onwards from a location; or passed away in physical death.",
    strongs: "H1980 (halakh) / G565 (aperchomai)"
  },
  {
    word: "depart",
    meaning: "To leave, go away, withdraw from a place; or to die.",
    strongs: "H1980 (halakh) / G565 (aperchomai)"
  },
  {
    word: "reigned",
    meaning: "Ruled, governed, exercised sovereign authority as king or queen over a nation or kingdom.",
    strongs: "H4427 (malakh) / G936 (basileuo)"
  },
  {
    word: "reign",
    meaning: "To rule as king or monarch; or royal royal sovereignty.",
    strongs: "H4427 (malakh) / G936 (basileuo)"
  },
  {
    word: "reigneth",
    meaning: "Rules, governs with sovereign power (e.g. 'The LORD reigneth').",
    strongs: "H4427 (malakh) / G936 (basileuo)"
  },
  {
    word: "ass",
    meaning: "A donkey; an ancient domesticated beast of burden used for riding, travel, and carrying agricultural loads (in biblical times, riding a donkey colt was a royal symbol of peaceful entry).",
    strongs: "H2543 (chamor) / G3688 (onos)"
  },
  {
    word: "asses",
    meaning: "Donkeys; pack animals used in ancient farming, transport, and travel.",
    strongs: "H2543 (chamorim) / G3688 (onoi)"
  },
  {
    word: "she-ass",
    meaning: "A female donkey, prized in ancient herds for milk and breeding (e.g. Balaam's donkey).",
    strongs: "H860 (aton)"
  },
  {
    word: "she-asses",
    meaning: "Female donkeys in ancient livestock herds.",
    strongs: "H860 (atonot)"
  },
  {
    word: "abomination",
    meaning: "Something deeply disgusting, morally detestable, idolatrous, or offensive in God's holy sight.",
    strongs: "H8441 (to'evah) / G946 (bdelygma)"
  },
  {
    word: "abominations",
    meaning: "Detestable pagan practices, idols, and gross moral sins violating God's law.",
    strongs: "H8441 (to'evot)"
  },
  {
    word: "abominable",
    meaning: "Utterly detestable, hateful, loathsome, and disgusting in the eyes of God.",
    strongs: "H8581 (ta'av) / G947 (bdelyktos)"
  },
  {
    word: "besieged",
    meaning: "Surrounded by an enemy army, blockading all food, water, and gates to force starvation and surrender.",
    strongs: "H6696 (tsur) / H4692 (matsor)"
  },
  {
    word: "besiege",
    meaning: "To surround a fortified city with troops and siege engines to capture it.",
    strongs: "H6696 (tsur)"
  },
  {
    word: "dwelt",
    meaning: "Lived, resided, settled continuously, or made one's home in a place.",
    strongs: "H3427 (yashav) / G2730 (katoikeo)"
  },
  {
    word: "dwell",
    meaning: "To live, reside, inhabit, or abide permanently.",
    strongs: "H3427 (yashav) / G2730 (katoikeo)"
  },
  {
    word: "dwelleth",
    meaning: "Lives, resides, inhabits continuously (e.g. 'He that dwelleth in the secret place of the most High').",
    strongs: "H3427 (yashav) / G2730 (katoikeo)"
  },
  {
    word: "dwelling",
    meaning: "A home, habitation, permanent residence, or tent.",
    strongs: "H4908 (mishkan) / G2733 (katoikesis)"
  },

  // --- ADDITIONAL FREQUENT NARRATIVE & KINGS TERMS ---
  {
    word: "smote",
    meaning: "Struck, hit with a heavy blow, attacked, slaughtered, or defeated in battle.",
    strongs: "H5221 (nakah) / G3960 (patasso)"
  },
  {
    word: "smitten",
    meaning: "Struck down, severely wounded, afflicted, or punished by divine judgment.",
    strongs: "H5221 (nakah) / G3960 (patasso)"
  },
  {
    word: "smite",
    meaning: "To strike, hit, defeat, or strike dead.",
    strongs: "H5221 (nakah) / G3960 (patasso)"
  },
  {
    word: "compassed",
    meaning: "Surrounded, encircled on all sides, or marched completely around (e.g. Jericho).",
    strongs: "H5437 (savav) / G2944 (kykloo)"
  },
  {
    word: "compass",
    meaning: "To encircle, surround, or go around.",
    strongs: "H5437 (savav)"
  },
  {
    word: "host",
    meaning: "A massive army, military troop, or the company of heavenly angels ('LORD of hosts').",
    strongs: "H6635 (tsava) / G4756 (stratia)"
  },
  {
    word: "hosts",
    meaning: "Mighty armies of soldiers or angelic heavenly forces.",
    strongs: "H6635 (tseva'ot)"
  },
  {
    word: "chariot",
    meaning: "A two-wheeled horse-drawn military war vehicle or royal transport carriage.",
    strongs: "H4818 (merkavah) / G712 (harma)"
  },
  {
    word: "chariots",
    meaning: "Horse-drawn military combat vehicles used in ancient warfare.",
    strongs: "H7393 (rekhev)"
  },
  {
    word: "tribute",
    meaning: "A mandatory tax, levy, or payment of wealth given by a conquered nation to a king.",
    strongs: "H4522 (mas) / G5411 (phoros)"
  },
  {
    word: "stronghold",
    meaning: "A fortified military citadel, refuge, or defensive rock fortress.",
    strongs: "H4679 (metsad) / G3794 (ochyroma)"
  },
  {
    word: "strongholds",
    meaning: "Fortified fortresses or defensive towers; spiritually false belief systems and sinful strongholds.",
    strongs: "H4679 (metsadot) / G3794 (ochyromata)"
  },
  {
    word: "privily",
    meaning: "Secretly, in private, without public knowledge.",
    strongs: "G2977 (lathra)"
  },
  {
    word: "espoused",
    meaning: "Betrothed, legally engaged to be married (under Jewish law, binding as marriage before the wedding).",
    strongs: "H781 (aras) / G3423 (mnesteuo)"
  },
  {
    word: "espouse",
    meaning: "To betroth or promise in marriage.",
    strongs: "G718 (harmozo)"
  },
  {
    word: "plague",
    meaning: "A severe epidemic disease, destructive disaster, or divine stroke of judgment.",
    strongs: "H5061 (nega) / G4127 (plege)"
  },
  {
    word: "plagues",
    meaning: "Disasters, deadly epidemics, or judgments sent upon Egypt and in Revelation.",
    strongs: "H4347 (makkot) / G4127 (plegai)"
  },
  {
    word: "alms",
    meaning: "Money, food, or charitable relief given generously to the poor and needy.",
    strongs: "G1654 (eleemosyne)"
  },
  {
    word: "blasphemy",
    meaning: "Profane, slanderous speech insulting God's holy name, nature, or authority.",
    strongs: "G988 (blasphemia)"
  },
  {
    word: "blaspheme",
    meaning: "To speak evil of God or insult divine holiness.",
    strongs: "G987 (blasphemeo)"
  },
  {
    word: "blasphemed",
    meaning: "Spoke irreverently or insulted God's holy character.",
    strongs: "G987 (blasphemeo)"
  },
  {
    word: "chamberlain",
    meaning: "A high-ranking royal officer in charge of a king's palace chambers, bedchambers, or city treasury.",
    strongs: "H5631 (saris) / G2846 (koitonites)"
  },
  {
    word: "chamberlains",
    meaning: "Trusted royal palace attendants and court officials.",
    strongs: "H5631 (sarisim)"
  },
  {
    word: "governor",
    meaning: "A ruler appointed over a province, district, or territory by an empire (e.g. Pontius Pilate).",
    strongs: "H6346 (pechah) / G2232 (hegemon)"
  },
  {
    word: "governors",
    meaning: "Provincial rulers and administrators.",
    strongs: "H6346 (pechot) / G2232 (hegemones)"
  },
  {
    word: "tetrarch",
    meaning: "A Roman governor appointed over a fourth part of a divided kingdom or province.",
    strongs: "G5076 (tetrarches)"
  },
  {
    word: "proconsul",
    meaning: "A governor appointed by the Roman senate over a peaceful province.",
    strongs: "G446 (anthypatos)"
  },
];

console.log(`Inserting ${NEW_TARGET_WORDS.length} target narrative words and terms into SQLite...`);

const insertNewList = db.transaction((list) => {
  for (const item of list) {
    const autoContext = findVerseContext(item.word);
    const contextStr = autoContext ? `${autoContext}. Contextual Scripture occurrence.` : 'Biblical context.';
    insertStmt.run({
      word: item.word,
      modern_meaning: item.meaning,
      kjv_context: contextStr,
      strongs_id: item.strongs,
    });
  }
});

insertNewList(NEW_TARGET_WORDS);

const total = db.prepare('SELECT COUNT(*) as cnt FROM dictionary').get();
console.log(`=======================================================`);
console.log(`GRAND TOTAL MASTER DICTIONARY: ${total.cnt} ENTRIES!`);
console.log(`=======================================================`);
