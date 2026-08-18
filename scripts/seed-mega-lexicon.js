const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

const MEGA_LEXICON = [
  // =========================================================================
  // PSALMS & MUSICAL / LITURGICAL TERMS
  // =========================================================================
  {
    word: 'Selah',
    modern_meaning: 'Hebrew musical and liturgical pause marker in the Psalms: "Pause and calmly think on that" — a moment of meditative reflection and musical interlude.',
    kjv_context: 'Psalm 3:2; Psalm 46:3; Habakkuk 3:3',
    strongs_id: 'H5542 (Celah)'
  },
  {
    word: 'Higgaion',
    modern_meaning: 'Hebrew: "Meditation / Solemn sound" — a musical notation calling for deep, solemn instrumental contemplation or harp meditation.',
    kjv_context: 'Psalm 9:16; Psalm 19:14; Psalm 92:3',
    strongs_id: 'H1902 (Higgayon)'
  },
  {
    word: 'Maschil',
    modern_meaning: 'Hebrew: "Instruction / Contemplative poem" — a didactic Psalm designed to impart spiritual wisdom, understanding, and skillful insight.',
    kjv_context: 'Psalm 32:Title; Psalm 42:Title; Psalm 89:Title',
    strongs_id: 'H4905 (Maskil)'
  },
  {
    word: 'Michtam',
    modern_meaning: 'Hebrew: "Golden poem / Engraved jewel" — six precious personal Psalms of David (16, 56–60) expressing unshakeable trust in God during mortal danger.',
    kjv_context: 'Psalm 16:Title; Psalm 56:Title; Psalm 60:Title',
    strongs_id: 'H4387 (Miktam)'
  },
  {
    word: 'psaltery',
    modern_meaning: 'A multi-stringed plucked harp or zither (Hebrew "nevel") with 10 or 12 strings, used in temple worship to accompany sacred singing.',
    kjv_context: '1 Samuel 10:5; Psalm 33:2; Psalm 144:9',
    strongs_id: 'H5035 (nebel) / G5568 (psalterion)'
  },
  {
    word: 'dulcimer',
    modern_meaning: 'A stringed or reed musical instrument (Aramaic "sumponya" / bagpipe or struck zither) played at Nebuchadnezzar\'s golden idol ceremony.',
    kjv_context: 'Daniel 3:5; Daniel 3:10; Daniel 3:15',
    strongs_id: 'H5481 (sumponyah)'
  },
  {
    word: 'sackbut',
    modern_meaning: 'An ancient musical instrument (Aramaic "sabbeka" / triangular harp or lyre with high-pitched strings) mentioned in Daniel.',
    kjv_context: 'Daniel 3:5; Daniel 3:7',
    strongs_id: 'H5443 (sabbeka)'
  },
  {
    word: 'cornet',
    modern_meaning: 'A curved horn or trumpet made of a ram\'s horn (shofar) or metal, blown to announce feasts, sound alarms, and worship God.',
    kjv_context: '1 Chronicles 15:28; Psalm 98:6; Daniel 3:5',
    strongs_id: 'H7782 (shophar) / H7162 (qeren)'
  },

  // =========================================================================
  // SACRED BEINGS, ANGELIC ORDERS & SUPERNATURAL TERMS
  // =========================================================================
  {
    word: 'cherubim',
    modern_meaning: 'Mighty winged celestial beings flanking God\'s throne, guarding the tree of life, and hammered in pure gold above the Mercy Seat.',
    kjv_context: 'Genesis 3:24; Exodus 25:18; Ezekiel 10:1; Hebrews 9:5',
    strongs_id: 'H3742 (keruv) / G5502 (cheroubin)'
  },
  {
    word: 'seraphim',
    modern_meaning: 'Hebrew: "Burning ones" — six-winged celestial beings hovering above God\'s throne in Isaiah\'s vision, crying "Holy, holy, holy, is the LORD of hosts!"',
    kjv_context: 'Isaiah 6:2; Isaiah 6:6',
    strongs_id: 'H8314 (saraph)'
  },
  {
    word: 'archangel',
    modern_meaning: 'A chief or ruling angel of supreme rank in the heavenly host (Michael). Mentioned at the Rapture: "with the voice of the archangel."',
    kjv_context: '1 Thessalonians 4:16; Jude 1:9',
    strongs_id: 'G743 (archaggelos)'
  },
  {
    word: 'Satan',
    modern_meaning: 'Hebrew: "Adversary / Accuser" (Greek: Diabolos / Devil). The fallen archangel (Lucifer) who rebelled against God, deceived humanity, and accuses believers day and night.',
    kjv_context: '1 Chronicles 21:1; Job 1:6; Matthew 4:10; Revelation 12:9',
    strongs_id: 'H7854 (Satan) / G4567 (Satanas)'
  },
  {
    word: 'Lucifer',
    modern_meaning: 'Latin / Hebrew: Helel ben Shachar ("Shining one, son of the morning"). Prophetic title depicting the proud celestial king who said "I will ascend into heaven" and was cast down.',
    kjv_context: 'Isaiah 14:12',
    strongs_id: 'H1966 (heylel)'
  },
  {
    word: 'Beelzebub',
    modern_meaning: 'Philistine / Hebrew: "Lord of the flies" or "Lord of dung" — a derogatory Jewish title for the prince of demons, identified with Satan.',
    kjv_context: '2 Kings 1:2; Matthew 10:25; Matthew 12:24',
    strongs_id: 'G954 (Beelzeboul)'
  },

  // =========================================================================
  // APOSTOLIC & THEOLOGICAL TERMS
  // =========================================================================
  {
    word: 'Anathema',
    modern_meaning: 'Greek: "Accursed / Devoted to destruction". A solemn ban or curse separating an unrepentant person or false gospel from God\'s covenant community.',
    kjv_context: '1 Corinthians 16:22; Galatians 1:8-9',
    strongs_id: 'G331 (anathema)'
  },
  {
    word: 'Maranatha',
    modern_meaning: 'Aramaic prayer: "Our Lord, come!" — the fervent watchword of early Christians anticipating the imminent Second Coming of Jesus Christ.',
    kjv_context: '1 Corinthians 16:22',
    strongs_id: 'G3134 (maranatha)'
  },
  {
    word: 'concupiscence',
    modern_meaning: 'Archaic term for intense sinful lust, unregulated sensual desire, or depraved longing of the flesh.',
    kjv_context: 'Romans 7:8; Colossians 3:5; 1 Thessalonians 4:5',
    strongs_id: 'G1939 (epithumia)'
  },
  {
    word: 'reprobate',
    modern_meaning: 'Tested and rejected as counterfeit, worthless, or disqualified from truth; morally depraved and hardened against God.',
    kjv_context: 'Jeremiah 6:30; Romans 1:28; 2 Timothy 3:8; Titus 1:16',
    strongs_id: 'H3988 (maas) / G96 (adokimos)'
  },
  {
    word: 'presbytery',
    modern_meaning: 'The assembly or council of elders (presbyters) in the local church who laid hands upon Timothy for ministerial ordination.',
    kjv_context: '1 Timothy 4:14',
    strongs_id: 'G4244 (presbuterion)'
  },
  {
    word: 'meat offering',
    modern_meaning: 'In KJV English, "meat" meant food in general. The "meat offering" was a grain/cereal offering of fine flour, olive oil, and frankincense without leaven or honey.',
    kjv_context: 'Leviticus 2:1; Numbers 28:5; Hebrews 10:5',
    strongs_id: 'H4503 (minchah)'
  },
  {
    word: 'peace offering',
    modern_meaning: 'Hebrew "shelem": A voluntary sacrifice expressing gratitude, fellowship, and covenant peace with God, shared in a sacred meal between priests and worshippers.',
    kjv_context: 'Leviticus 3:1; Leviticus 7:11; 1 Kings 8:63',
    strongs_id: 'H8002 (shelem)'
  },
  {
    word: 'wave offering',
    modern_meaning: 'A sacrificial portion (breast/shoulder) ceremonially waved horizontally toward the altar and back, dedicating it to God and receiving it back for the priests.',
    kjv_context: 'Exodus 29:24; Leviticus 7:30; Numbers 6:20',
    strongs_id: 'H8573 (tenuphah)'
  },
  {
    word: 'heave offering',
    modern_meaning: 'A sacred portion lifted up vertically toward heaven as a gift to God, set apart for the perpetual support of the Levitical priesthood.',
    kjv_context: 'Exodus 29:27; Numbers 15:19; Numbers 18:8',
    strongs_id: 'H8641 (terumah)'
  },
  {
    word: 'proselyte',
    modern_meaning: 'A Gentile convert to Judaism who embraced circumcision, baptism, and the full observance of the Mosaic Law.',
    kjv_context: 'Matthew 23:15; Acts 2:10; Acts 6:5; Acts 13:43',
    strongs_id: 'G4339 (proselutos)'
  },
  {
    word: 'simony',
    modern_meaning: 'The corrupt practice of attempting to buy or sell sacred spiritual offices or gifts with money, derived from Simon Magus in Acts 8.',
    kjv_context: 'Acts 8:18-20',
    strongs_id: 'From Simon (G4613)'
  }
];

const insertOrUpdate = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id
`);

for (const entry of MEGA_LEXICON) {
  insertOrUpdate.run(entry);
}

const total = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log('Mega-lexicon batch seeded! Total dictionary count:', total);
