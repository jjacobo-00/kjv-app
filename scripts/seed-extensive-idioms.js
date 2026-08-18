const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

console.log('Seeding Comprehensive Biblical Idioms, Euphemisms & Cultural Terms...');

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

const EXTENSIVE_IDIOMS = [
  // --- USER SPECIFIC REQUESTS ---
  {
    word: "high places",
    meaning: "Elevated hilltop shrines, stone platforms, and altars where pagan gods (and illicit sacrifices) were worshipped.",
    strongs: "H1116 (bamot)"
  },
  {
    word: "high place",
    meaning: "An elevated outdoor hilltop altar or platform used for pagan or unauthorized worship.",
    strongs: "H1116 (bamah)"
  },
  {
    word: "slept with his fathers",
    meaning: "Died peacefully and was buried in the ancestral family tomb; biblical euphemism for physical death.",
    strongs: "H7901 (shakhav im avotav)"
  },
  {
    word: "slept with their fathers",
    meaning: "Died and were gathered to their ancestors in death.",
    strongs: "H7901 (shakhav im avotam)"
  },
  {
    word: "slept",
    meaning: "Rested in sleep; or died bodily (common biblical euphemism for death awaiting resurrection).",
    strongs: "H7901 (shakhav) / G2837 (koimao)"
  },
  {
    word: "fallen asleep",
    meaning: "Died in physical body (used especially for believers whose souls are with the Lord awaiting resurrection).",
    strongs: "G2837 (koimao)"
  },
  {
    word: "fall asleep",
    meaning: "To die physically.",
    strongs: "G2837 (koimao)"
  },
  {
    word: "sleep in jesus",
    meaning: "Believers who have physically died in faith, who will rise first at Christ's return.",
    strongs: "G2837 (koimao en Iesou)"
  },

  // --- DEATH, BURIAL & SHEOL ---
  {
    word: "gathered unto his people",
    meaning: "Died and joined the community of his ancestors in the afterlife.",
    strongs: "H622 (asaf el ammiv)"
  },
  {
    word: "gathered unto their fathers",
    meaning: "Passed away in death and buried with preceding generations.",
    strongs: "H622 (asaf el avotam)"
  },
  {
    word: "went the way of all the earth",
    meaning: "Reached the end of earthly mortal life; died as all humans eventually must.",
    strongs: "H1980 (halakh be-derekh kol ha-arets)"
  },
  {
    word: "put off this tabernacle",
    meaning: "To die; to depart from this temporary physical earthly body.",
    strongs: "G587 (apothesis tou skenomatos)"
  },
  {
    word: "yielded up the ghost",
    meaning: "Died; surrendered the spirit at the moment of death.",
    strongs: "G863 (apheke to pneuma)"
  },

  // --- IDOLATRY & CANAANITE CULTS ---
  {
    word: "groves",
    meaning: "Wooden cult poles, sacred tree shrines, or groves dedicated to the pagan Canaanite goddess Asherah.",
    strongs: "H842 (asherim)"
  },
  {
    word: "grove",
    meaning: "A wooden cult pole or sacred tree shrine used in pagan fertility worship.",
    strongs: "H842 (asherah)"
  },
  {
    word: "baal",
    meaning: '"Master/Lord" - the primary Canaanite storm and fertility god worshipped with pagan rituals.',
    strongs: "H1168 (ba'al)"
  },
  {
    word: "baalim",
    meaning: "Plural of Baal; the various local Canaanite false gods and idols.",
    strongs: "H1168 (ba'alim)"
  },
  {
    word: "ashtaroth",
    meaning: "Canaanite goddess of fertility, love, and warfare, paired with Baal in illicit worship.",
    strongs: "H6252 (ashtarot)"
  },
  {
    word: "molech",
    meaning: "The national deity of Ammon to whom children were horrifyingly burned alive in fire sacrifices.",
    strongs: "H4432 (molekh)"
  },
  {
    word: "moloch",
    meaning: "The pagan god Molech to whom human child sacrifices were offered.",
    strongs: "G3434 (moloch)"
  },
  {
    word: "tophet",
    meaning: "A high place in the Valley of Hinnom south of Jerusalem where child sacrifices were burned to Molech.",
    strongs: "H8612 (tofet)"
  },
  {
    word: "familiar spirits",
    meaning: "Demonic spirits invoked through occult mediums, necromancy, and witchcraft.",
    strongs: "H178 (ov)"
  },
  {
    word: "familiar spirit",
    meaning: "A demonic spirit contacted by a medium or occultist.",
    strongs: "H178 (ov)"
  },
  {
    word: "soothsayers",
    meaning: "Pagan fortune-tellers and diviners who attempted to predict future events by omens.",
    strongs: "H6049 (anan) / G3132 (manteuomai)"
  },

  // --- FAMILY, MARRIAGE & REPRODUCTIVE EUPHEMISMS ---
  {
    word: "knew his wife",
    meaning: "Had intimate marital sexual relations with his wife, resulting in pregnancy.",
    strongs: "H3045 (yada ishto)"
  },
  {
    word: "knew her",
    meaning: "Had marital sexual relations with her.",
    strongs: "H3045 (yada)"
  },
  {
    word: "uncovered her nakedness",
    meaning: "Engaged in forbidden incestuous or illicit sexual relations.",
    strongs: "H1540 (galah ervah)"
  },
  {
    word: "issue of blood",
    meaning: "A chronic, incurable female hemorrhage and continual bleeding.",
    strongs: "G4511 (rhysis haimatos)"
  },
  {
    word: "barren",
    meaning: "Incapable of producing offspring or conceiving children; a source of deep sorrow in ancient times.",
    strongs: "H6135 (aqarah) / G4723 (steira)"
  },
  {
    word: "opened her womb",
    meaning: "Supernaturally granted conception and the ability to give birth to children.",
    strongs: "H6605 (patach rechem)"
  },
  {
    word: "closed her womb",
    meaning: "Temporarily prevented conception or caused infertility.",
    strongs: "H5462 (sagar rechem)"
  },
  {
    word: "concubine",
    meaning: "A secondary legal wife in ancient times with recognized rights but lower social standing than the primary wife.",
    strongs: "H6370 (pilegesh)"
  },
  {
    word: "handmaid",
    meaning: "A personal female servant, attendant, or domestic helper.",
    strongs: "H8198 (shifchah) / G1399 (doule)"
  },
  {
    word: "bondmaid",
    meaning: "A female indentured servant or slave.",
    strongs: "H8198 (amah)"
  },
  {
    word: "bondman",
    meaning: "A male servant or slave bound in servitude.",
    strongs: "H5650 (eved)"
  },
  {
    word: "bondmen",
    meaning: "Male slaves or indentured servants.",
    strongs: "H5650 (avadim)"
  },
  {
    word: "eunuch",
    meaning: "A castrated male official appointed to royal chambers, harems, or high government administrative posts.",
    strongs: "H5631 (saris) / G2135 (eunouchos)"
  },
  {
    word: "eunuchs",
    meaning: "Castrated court officials and royal administrators.",
    strongs: "H5631 (sarisim)"
  },

  // --- ACTIONS, GESTURES & HEBREW IDIOMS ---
  {
    word: "rent his clothes",
    meaning: "Tore his outer garments in two as an intense cultural expression of profound sorrow, grief, or horror.",
    strongs: "H7167 (qara begadav)"
  },
  {
    word: "rent their clothes",
    meaning: "Tore their robes in deep mourning, national crisis, or anguish.",
    strongs: "H7167 (qara begadeyhem)"
  },
  {
    word: "lifted up his eyes",
    meaning: "Looked up attentively; focused his gaze upon something.",
    strongs: "H5375 (nasa eynav)"
  },
  {
    word: "lifted up their eyes",
    meaning: "Looked up intently to observe.",
    strongs: "H5375 (nasa eyneyhem)"
  },
  {
    word: "lifted up his voice",
    meaning: "Shouted, cried aloud, or wept openly with great emotion.",
    strongs: "H5375 (nasa qolo)"
  },
  {
    word: "lifted up their voice",
    meaning: "Cried out together loudly in prayer, distress, or weeping.",
    strongs: "H5375 (nasa qolam)"
  },
  {
    word: "set his face",
    meaning: "Firmly resolved with determined, unwavering purpose toward a goal.",
    strongs: "H7760 (sam panav) / G4741"
  },
  {
    word: "found grace in his eyes",
    meaning: "Received generous favor, unmerited goodwill, and kind acceptance.",
    strongs: "H4672 (matsa chen be-eynav)"
  },
  {
    word: "found favour in his sight",
    meaning: "Gained kindness, goodwill, and pleased approval from someone in authority.",
    strongs: "H4672 (matsa chen)"
  },
  {
    word: "hide his face",
    meaning: "Withdraw divine favor, presence, and blessings as a consequence of sin.",
    strongs: "H5641 (hastir panim)"
  },
  {
    word: "hid his face",
    meaning: "Withdrew fellowship, protection, or looked away in grief.",
    strongs: "H5641 (histir panav)"
  },
  {
    word: "make his face shine",
    meaning: "Grant divine blessing, warm favor, and the smile of God's presence.",
    strongs: "H215 (ha'er panav)"
  },
  {
    word: "uncircumcised lips",
    meaning: "Clumsy, hesitant, halting, or ineloquent speech (Moses' self-description).",
    strongs: "H6189 (aral sefatayim)"
  },
  {
    word: "uncircumcised ears",
    meaning: "Stubbornly closed ears that refuse to listen or obey God's message.",
    strongs: "H6189 (arel ozen) / G564"
  },
  {
    word: "flesh and blood",
    meaning: "Mortal human nature and physical weakness, unable to inherit the kingdom without spiritual transformation.",
    strongs: "G4561/G129 (sarx kai haima)"
  },
  {
    word: "kick against the pricks",
    meaning: "Stubbornly resist God's convicting guidance (like an ox kicking against the sharp wooden driving goad).",
    strongs: "G2917 (laktizein pros kentra)"
  },
  {
    word: "coals of fire on his head",
    meaning: "Showing unexpected kindness to an enemy that brings burning shame and conviction to their conscience.",
    strongs: "H1513 (gechalim) / G440"
  },
  {
    word: "filthy lucre",
    meaning: "Money or profit acquired through greedy, dishonest, or corrupt means.",
    strongs: "G146 (aischrokerdes)"
  },
  {
    word: "double minded",
    meaning: "Vacillating, wavering between faith and worldly doubt; divided in loyalties.",
    strongs: "G1374 (dipsychos)"
  },
  {
    word: "eye for an eye",
    meaning: "The legal principle of exact, proportional justice (lex talionis), preventing excessive personal revenge.",
    strongs: "H5869 (ayin tachat ayin)"
  },
  {
    word: "cut off from his people",
    meaning: "Excommunicated, banished from the covenant community, or executed by divine judgment.",
    strongs: "H3772 (nikhrat me-ammav)"
  },
  {
    word: "smote hip and thigh",
    meaning: "Slaughtered completely and decisively with overwhelming military force.",
    strongs: "H5221 (hikkah shoq al-yarekh)"
  },
  {
    word: "put to the sword",
    meaning: "Killed or executed by the edge of a sword in battle.",
    strongs: "H5221 (hikkah lefi-cherev)"
  },
  {
    word: "fleshpots",
    meaning: "Pots of cooked meat representing the comfortable food and physical security of Egyptian slavery.",
    strongs: "H5518 (sir ha-basar)"
  },
  {
    word: "fleshpot",
    meaning: "A large cooking pot of meat.",
    strongs: "H5518 (sir)"
  },
  {
    word: "snuffers",
    meaning: "Golden scissors or wick-trimmers used by priests to maintain the holy lampstand.",
    strongs: "H4212 (mezammerot)"
  },
  {
    word: "snuffdishes",
    meaning: "Golden trays used to catch burned wick trimmings from the tabernacle menorah.",
    strongs: "H4289 (machtot)"
  },
  {
    word: "firepans",
    meaning: "Bronze or gold pans used to transport hot burning coals for incense.",
    strongs: "H4289 (machtot)"
  },
];

console.log(`Inserting ${EXTENSIVE_IDIOMS.length} idioms, euphemisms, and cultural terms...`);

const insertAllIdioms = db.transaction((list) => {
  for (const item of list) {
    const autoContext = findVerseContext(item.word);
    const contextStr = autoContext ? `${autoContext}. Contextual occurrence.` : 'Biblical context.';
    insertStmt.run({
      word: item.word,
      modern_meaning: item.meaning,
      kjv_context: contextStr,
      strongs_id: item.strongs,
    });
  }
});

insertAllIdioms(EXTENSIVE_IDIOMS);

const total = db.prepare('SELECT COUNT(*) as cnt FROM dictionary').get();
console.log(`=======================================================`);
console.log(`GRAND TOTAL ENRICHED BIBLE LEXICON: ${total.cnt} ENTRIES!`);
console.log(`=======================================================`);
