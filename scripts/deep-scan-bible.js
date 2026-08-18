const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'assets', 'databases', 'kjv.db'));

const existing = new Set(
  db.prepare('SELECT word FROM dictionary').all().map(r => r.word.toLowerCase())
);
console.log('Current Dictionary Size:', existing.size);

const verses = db.prepare('SELECT book_id, text FROM verses').all();
const fullText = verses.map(v => v.text).join(' ');

// =========================================================================
// COMPREHENSIVE CANDIDATE LIST — EVERYTHING WE HAVEN'T ADDED YET
// =========================================================================
const candidates = [
  // ---------- ANIMALS & CREATURES ----------
  'unicorn', 'behemoth', 'leviathan', 'cockatrice', 'satyr', 'dragon', 'asp',
  'adder', 'viper', 'basilisk', 'bittern', 'cormorant', 'ossifrage', 'osprey',
  'pelican', 'heron', 'lapwing', 'hoopoe', 'coney', 'hare', 'swine', 'hart',
  'roe', 'fallow deer', 'chamois', 'pygarg', 'wild ox', 'wild goat', 'locust',
  'cankerworm', 'caterpillar', 'palmerworm', 'horseleach', 'moth', 'spider',
  'scorpion', 'serpent', 'whale', 'stork', 'crane', 'swallow', 'sparrow',
  'eagle', 'vulture', 'owl', 'ostrich', 'nighthawk', 'cuckoo',

  // ---------- GEMSTONES & PRECIOUS MATERIALS ----------
  'sapphire', 'emerald', 'topaz', 'carbuncle', 'diamond', 'beryl', 'jasper',
  'agate', 'amethyst', 'chrysolite', 'chrysoprasus', 'sardonyx', 'sardius',
  'ligure', 'jacinth', 'chalcedony', 'ruby', 'coral', 'pearl', 'amber',
  'crystal', 'bdellium', 'antimony',

  // ---------- OCCUPATIONS & ROLES ----------
  'vinedresser', 'husbandman', 'fuller', 'potter', 'smith', 'coppersmith',
  'silversmith', 'goldsmith', 'tanner', 'tentmaker', 'fisherman', 'publican',
  'centurion', 'procurator', 'tetrarch', 'governor', 'steward', 'chamberlain',
  'cupbearer', 'seer', 'soothsayer', 'necromancer', 'enchanter', 'diviner',
  'sorcerer', 'astrologer', 'stargazer', 'charmer', 'wizard', 'familiar spirit',
  'medium', 'minstrel', 'porter', 'watchman', 'herald',

  // ---------- CLOTHING & TEXTILES ----------
  'ephod', 'mitre', 'turban', 'phylactery', 'breastplate', 'coat of mail',
  'helmet', 'corselet', 'tunic', 'cloak', 'mantle', 'sash', 'sandal', 'buskins',
  'swaddling band', 'linen', 'silk', 'purple', 'embroidery', 'needlework',

  // ---------- ARCHITECTURE & STRUCTURES ----------
  'parapet', 'battlement', 'rampart', 'bulwark', 'watchtower', 'cistern',
  'dungeon', 'prison', 'inn', 'manger', 'upper room', 'cenacle', 'pillar',
  'threshold', 'lintel', 'doorpost', 'lattice', 'porch', 'pinnacle',

  // ---------- AGRICULTURAL & BOTANICAL ----------
  'threshing', 'winnowing', 'gleaning', 'vintage', 'fallow ground', 'furrow',
  'yoke', 'goad', 'mattock', 'pruning', 'grafting', 'olive tree', 'fig tree',
  'sycamore tree', 'cedar', 'cypress', 'oak', 'terebinth', 'acacia', 'palm tree',
  'pomegranate', 'almond', 'wheat', 'barley', 'flax', 'corn', 'pulse',
  'fitches', 'cummin', 'dill', 'anise', 'mint', 'rue',

  // ---------- WEATHER & NATURAL PHENOMENA ----------
  'whirlwind', 'tempest', 'earthquake', 'thunder', 'lightning', 'hail',
  'dew', 'rainbow', 'pillar of cloud', 'pillar of fire', 'burning bush',

  // ---------- CONCEPTS, STATES & ACTIONS ----------
  'covet', 'usury', 'surety', 'pledge', 'ransom', 'vow', 'oath',
  'consecrate', 'sanctify', 'purify', 'anoint', 'ordain', 'dedicate',
  'consecration', 'hallowed', 'profane', 'excommunicate', 'impute', 'reckon',
  'smite', 'avenge', 'requite', 'chasten', 'scourge', 'buffet',
  'revile', 'mock', 'reproach', 'upbraid', 'rebuke', 'exhort',
  'edify', 'admonish', 'entreat', 'persuade', 'constrain', 'compel',
  'longsuffering', 'lovingkindness', 'loving-kindness', 'lovingkindnesses',
  'longanim', 'forbearance', 'temperance', 'meekness', 'godliness',
  'edification', 'exhortation', 'consolation', 'tribulation',
  'predestinate', 'foreknowledge', 'election', 'calling',
  'imputation', 'adoption', 'reconciliation', 'mediation', 'advocate',

  // ---------- MUSICAL INSTRUMENTS ----------
  'harp', 'lyre', 'lute', 'pipe', 'flute', 'trumpet', 'shofar',
  'cymbal', 'sistrum', 'organ',

  // ---------- FOOD & DRINK ----------
  'pottage', 'parched corn', 'unleavened bread', 'bitter herbs',
  'coriander', 'locust', 'honey', 'butter', 'cheese', 'curds',
  'vinegar', 'gall', 'wormwood', 'new wine', 'strong drink', 'mixed wine',

  // ---------- REMAINING PROPER NAMES ----------
  'Jethro', 'Zipporah', 'Balak', 'Sihon', 'Og', 'Achan', 'Othniel',
  'Ehud', 'Deborah', 'Barak', 'Jael', 'Sisera', 'Gideon', 'Abimelech',
  'Jephthah', 'Delilah', 'Boaz', 'Naomi', 'Orpah', 'Abigail',
  'Joab', 'Abner', 'Absalom', 'Tamar', 'Amnon', 'Rizpah',
  'Hiram', 'Jeroboam', 'Rehoboam', 'Elisha', 'Jezebel', 'Athaliah',
  'Huldah', 'Josiah', 'Manasseh', 'Sennacherib', 'Nebuchadnezzar',
  'Belshazzar', 'Cyrus', 'Darius', 'Artaxerxes', 'Zerubbabel',
  'Haggai', 'Zechariah', 'Malachi', 'Simeon', 'Anna', 'Nicodemus',
  'Lazarus', 'Martha', 'Zacchaeus', 'Caiaphas', 'Annas', 'Herod',
  'Pontius Pilate', 'Joseph of Arimathea', 'Stephen', 'Philip',
  'Barnabas', 'Silas', 'Timothy', 'Titus', 'Luke', 'Apollos',
  'Aquila', 'Priscilla', 'Lydia', 'Onesimus', 'Philemon'
];

const results = [];
for (const cand of candidates) {
  if (existing.has(cand.toLowerCase())) continue;
  const escaped = cand.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  const regex = new RegExp('\\b' + escaped + '\\b', 'gi');
  const match = fullText.match(regex);
  const count = match ? match.length : 0;
  if (count > 0) {
    results.push({ word: cand, count });
  }
}

results.sort((a, b) => b.count - a.count);

console.log(`\nFound ${results.length} HIGH-VALUE missing terms!\n`);

// Group by category
const animals = results.filter(r => ['unicorn','behemoth','leviathan','cockatrice','satyr','dragon','asp','adder','viper','basilisk','bittern','cormorant','ossifrage','osprey','pelican','heron','lapwing','hoopoe','coney','hare','swine','hart','roe','fallow deer','chamois','pygarg','wild ox','wild goat','locust','cankerworm','caterpillar','palmerworm','horseleach','moth','spider','scorpion','serpent','whale','stork','crane','swallow','sparrow','eagle','vulture','owl','ostrich','nighthawk','cuckoo'].includes(r.word));
const gems = results.filter(r => ['sapphire','emerald','topaz','carbuncle','diamond','beryl','jasper','agate','amethyst','chrysolite','chrysoprasus','sardonyx','sardius','ligure','jacinth','chalcedony','ruby','coral','pearl','amber','crystal','bdellium','antimony'].includes(r.word));
const names = results.filter(r => r.word[0] === r.word[0].toUpperCase() && !animals.includes(r) && !gems.includes(r));
const other = results.filter(r => !animals.includes(r) && !gems.includes(r) && !names.includes(r));

console.log('=== ANIMALS & CREATURES ===');
for (const r of animals) console.log(`${String(r.count).padStart(4)}x  ${r.word}`);

console.log('\n=== GEMSTONES & MATERIALS ===');
for (const r of gems) console.log(`${String(r.count).padStart(4)}x  ${r.word}`);

console.log('\n=== PROPER NAMES (PEOPLE) ===');
for (const r of names.slice(0, 80)) console.log(`${String(r.count).padStart(4)}x  ${r.word}`);

console.log('\n=== ACTIONS, CONCEPTS, TOOLS, FOOD ===');
for (const r of other.slice(0, 80)) console.log(`${String(r.count).padStart(4)}x  ${r.word}`);
