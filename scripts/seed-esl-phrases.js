const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

console.log('Seeding ESL & Non-Native English Biblical Phrases into:', dbPath);

const insertStmt = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id;
`);

const ESL_VOCABULARY = [
  // --- USER SPECIFIC REQUESTS ---
  {
    word: "conceived",
    modern_meaning: "Became pregnant; began carrying a child in the mother's womb.",
    kjv_context: "Genesis 4:1; 16:4; Luke 1:31. 'And she conceived, and bare a son.'",
    strongs_id: "H2029 (harah) / G4815 (syllambano)",
  },
  {
    word: "conceive",
    modern_meaning: "To become pregnant with a child; or to form an idea in the mind.",
    kjv_context: "Genesis 30:38; Psalm 51:5; Isaiah 7:14; James 1:15.",
    strongs_id: "H2029 (harah) / G4815 (syllambano)",
  },
  {
    word: "keeper of sheep",
    modern_meaning: "A shepherd; one who guards, feeds, and watches over sheep.",
    kjv_context: "Genesis 4:2. 'And Abel was a keeper of sheep.'",
    strongs_id: "H7462 (ra'ah tson)",
  },
  {
    word: "tiller of the ground",
    modern_meaning: "A farmer; one who works the soil, plows, and grows agricultural crops.",
    kjv_context: "Genesis 4:2. 'Cain was a tiller of the ground.'",
    strongs_id: "H5647/H127 (avad adamah)",
  },
  {
    word: "firstlings",
    modern_meaning: "The firstborn newborn animals of a flock, presented to God as the dedicated portion.",
    kjv_context: "Genesis 4:4; Exodus 13:2; Deuteronomy 12:6.",
    strongs_id: "H1062 (bekhorah)",
  },
  {
    word: "firstling",
    modern_meaning: "The firstborn offspring of an animal.",
    kjv_context: "Exodus 13:12, 13; Numbers 18:15.",
    strongs_id: "H1060 (bekhor)",
  },
  {
    word: "offering",
    modern_meaning: "A dedicated gift, tribute, or sacrifice presented to God in worship.",
    kjv_context: "Genesis 4:3-5; Exodus 29:18; Ephesians 5:2.",
    strongs_id: "H4503 (minchah) / G4376 (prosphora)",
  },
  {
    word: "offerings",
    modern_meaning: "Sacrifices and sacred gifts brought to the Lord's altar.",
    kjv_context: "Leviticus 1:2; Hebrews 10:8.",
    strongs_id: "H4503 (minchah) / G4376 (prosphora)",
  },
  {
    word: "countenance",
    modern_meaning: "Facial expression; the look, mood, or demeanor on someone's face.",
    kjv_context: "Genesis 4:5-6; Numbers 6:26; 1 Samuel 16:7; Acts 2:28.",
    strongs_id: "H6440 (panim) / G4383 (prosopon)",
  },
  {
    word: "artificer",
    modern_meaning: "A skilled craftsman, blacksmith, carpenter, or metal fabricator.",
    kjv_context: "Genesis 4:22; 1 Chronicles 29:5; 2 Chronicles 24:12.",
    strongs_id: "H2796 (charash)",
  },
  {
    word: "artificers",
    modern_meaning: "Skilled master craftsmen, builders, and artisans.",
    kjv_context: "1 Chronicles 29:5; 2 Chronicles 34:11.",
    strongs_id: "H2796 (charash)",
  },

  // --- COMMON ESL / NON-NATIVE IDIOMS & PHRASES ---
  {
    word: "gave up the ghost",
    modern_meaning: "Died; took his or her final breath.",
    kjv_context: "Genesis 25:8; 35:29; Matthew 27:50; Luke 23:46; Acts 5:5, 10.",
    strongs_id: "H1478 (gava) / G1606 (ekpneo)",
  },
  {
    word: "give up the ghost",
    modern_meaning: "To die; to yield up the human spirit at death.",
    kjv_context: "Job 10:18; 11:20; 14:10; Luke 23:46.",
    strongs_id: "H1478 (gava) / G1606 (ekpneo)",
  },
  {
    word: "fell on his face",
    modern_meaning: "Bowed down prostrate to the ground in deep reverence, humble worship, or fearful prayer.",
    kjv_context: "Genesis 17:3; Leviticus 9:24; Numbers 16:22; Matthew 26:39; Luke 17:16.",
    strongs_id: "H5307/H6440 (nafal al-panav)",
  },
  {
    word: "fell on their faces",
    modern_meaning: "Bowed low to the earth in awe and reverent submission.",
    kjv_context: "Genesis 17:17; Revelation 7:11; 11:16.",
    strongs_id: "H5307/H6440 (nafal al-panav)",
  },
  {
    word: "gird up your loins",
    modern_meaning: "Prepare your mind and heart for tough, decisive spiritual action (like tying up long robes to run).",
    kjv_context: "1 Peter 1:13; Job 38:3; Jeremiah 1:17.",
    strongs_id: "G328 (anazonnumi)",
  },
  {
    word: "girded his loins",
    modern_meaning: "Fastened his belt tight around his waist in preparation for work or battle.",
    kjv_context: "2 Kings 4:29; 9:1; Proverbs 31:17.",
    strongs_id: "H2296 (chagar)",
  },
  {
    word: "hardened his heart",
    modern_meaning: "Became stubbornly defiant, unyielding, and rebellious against God's command.",
    kjv_context: "Exodus 8:15, 32; 9:34; 2 Chronicles 36:13.",
    strongs_id: "H3513 (kaved) / H2388 (chazaq)",
  },
  {
    word: "hardened their hearts",
    modern_meaning: "Refused to listen or submit to the truth, growing spiritually insensitive.",
    kjv_context: "1 Samuel 6:6; Mark 6:52; 8:17.",
    strongs_id: "G4456 (poroo)",
  },
  {
    word: "smote his breast",
    modern_meaning: "Beat on his chest in deep sorrow, sincere grief, and humble repentance.",
    kjv_context: "Luke 18:13; 23:48. 'The publican... smote upon his breast, saying, God be merciful to me a sinner.'",
    strongs_id: "G5180 (typto)",
  },
  {
    word: "apple of his eye",
    modern_meaning: "Something cherished with tender care, highly valued, and fiercely protected.",
    kjv_context: "Deuteronomy 32:10; Psalm 17:8; Proverbs 7:2; Zechariah 2:8.",
    strongs_id: "H380 (iyshown) - pupil of the eye",
  },
  {
    word: "horn of salvation",
    modern_meaning: "A powerful, mighty, victorious Savior (the horn symbolizes animal strength and royal dominion).",
    kjv_context: "Psalm 18:2; Luke 1:69.",
    strongs_id: "H7161 (qeren) / G2768 (keras)",
  },
  {
    word: "bowels of mercies",
    modern_meaning: "Deep, heartfelt, compassionate tenderness and genuine love toward others.",
    kjv_context: "Colossians 3:12; Philippians 2:1.",
    strongs_id: "G4698 (splagchnon oiktirmou)",
  },
  {
    word: "plenteous in mercy",
    modern_meaning: "Abundantly gracious, rich in forgiving love, and overflowing with kindness.",
    kjv_context: "Psalm 86:5, 15; 103:8.",
    strongs_id: "H7227 (rav-chesed)",
  },
  {
    word: "whited sepulchres",
    modern_meaning: "Hypocrites who look clean, moral, and attractive on the outside, but are spiritually dead inside.",
    kjv_context: "Matthew 23:27.",
    strongs_id: "G2867/G5028 (kekoniamena taphoi)",
  },
  {
    word: "sojourner",
    modern_meaning: "A temporary resident, traveler, or immigrant foreigner living in a land not his own.",
    kjv_context: "Genesis 23:4; Exodus 12:45; Psalm 39:12; 1 Peter 2:11.",
    strongs_id: "H8453 (toshav) / G3927 (parepidemos)",
  },
  {
    word: "sojourners",
    modern_meaning: "Temporary resident foreigners, strangers living away from their homeland.",
    kjv_context: "Leviticus 25:23, 35; 1 Chronicles 29:15.",
    strongs_id: "H8453 (toshav)",
  },
  {
    word: "sojourn",
    modern_meaning: "To live temporarily in a place as a guest, visitor, or foreign resident.",
    kjv_context: "Genesis 12:10; 26:3; Judges 17:7; Hebrews 11:9.",
    strongs_id: "H1481 (gur) / G3939 (paroikeo)",
  },
  {
    word: "sojourned",
    modern_meaning: "Lived temporarily as a foreigner or traveler in another land.",
    kjv_context: "Genesis 20:1; 21:34; Exodus 12:40; Hebrews 11:9.",
    strongs_id: "H1481 (gur)",
  },
  {
    word: "succour",
    modern_meaning: "To give immediate relief, rescue, aid, or help to someone suffering in distress.",
    kjv_context: "2 Samuel 8:5; 21:17; 2 Corinthians 6:2; Hebrews 2:18.",
    strongs_id: "H5826 (azar) / G997 (boetheo)",
  },
  {
    word: "succourer",
    modern_meaning: "A helper, protector, and generous patron giving assistance to those in need.",
    kjv_context: "Romans 16:2. Describing Phoebe who helped many believers.",
    strongs_id: "G4368 (prostatis)",
  },
  {
    word: "stiffnecked",
    modern_meaning: "Stubborn, obstinate, and rebellious (like an ox refusing the wooden yoke).",
    kjv_context: "Exodus 32:9; 33:3, 5; Deuteronomy 9:6; Acts 7:51.",
    strongs_id: "H7186/H6203 (qasheh oref) / G4644",
  },
  {
    word: "uncircumcised in heart",
    modern_meaning: "Spiritually insensitive and closed off, unwilling to respond to God's Holy Spirit.",
    kjv_context: "Jeremiah 9:26; Acts 7:51.",
    strongs_id: "G564 (aperitmetoi te kardia)",
  },
  {
    word: "flesh of my flesh",
    modern_meaning: "A close physical and family union; bone of my bones (referring to marriage and kinship).",
    kjv_context: "Genesis 2:23; 29:14; Ephesians 5:30.",
    strongs_id: "H1320 (basar)",
  },
  {
    word: "wellpleasing",
    modern_meaning: "Deeply pleasing, bringing delight and full divine approval to God.",
    kjv_context: "Philippians 4:18; Colossians 3:20; Hebrews 13:21.",
    strongs_id: "G2101 (euarestos)",
  },
  {
    word: "begotten",
    modern_meaning: "Fathered, generated, brought into life; Christ as the unique, eternal, only-begotten Son.",
    kjv_context: "Psalm 2:7; John 1:14, 18; 3:16; Hebrews 1:5; 1 John 5:1.",
    strongs_id: "H3205 (yalad) / G3439 (monogenes)",
  },
  {
    word: "firstborn",
    modern_meaning: "The first child born; spiritually the preeminent heir holding highest rank, authority, and inheritance rights.",
    kjv_context: "Exodus 4:22; Psalm 89:27; Romans 8:29; Colossians 1:15, 18; Hebrews 1:6.",
    strongs_id: "H1060 (bekhor) / G4416 (prototokos)",
  },
  {
    word: "leaven",
    modern_meaning: "Yeast; used symbolically to represent sin, hypocrisy, false doctrine, or corrupting influence that spreads quietly.",
    kjv_context: "Exodus 12:15; Matthew 16:6, 12; 1 Corinthians 5:6-8; Galatians 5:9.",
    strongs_id: "H7603 (se'or) / G2219 (zyme)",
  },
  {
    word: "unleavened",
    modern_meaning: "Bread baked without yeast; symbolically representing holiness, purity, and truth.",
    kjv_context: "Exodus 12:8; Leviticus 2:4; 1 Corinthians 5:8.",
    strongs_id: "H4682 (matstsah) / G106 (azymos)",
  },
  {
    word: "remnant",
    modern_meaning: "A small, faithful surviving portion of God's people who stay true during times of national apostasy.",
    kjv_context: "Genesis 45:7; 1 Kings 19:18; Isaiah 10:20-22; Romans 9:27; 11:5.",
    strongs_id: "H7611 (she'erit) / G3005 (leimma)",
  },
  {
    word: "born again",
    modern_meaning: "Spiritual rebirth from above by the Holy Spirit, receiving new eternal life in Christ.",
    kjv_context: "John 3:3, 7; 1 Peter 1:23.",
    strongs_id: "G1080/G509 (gennao anothen)",
  },
  {
    word: "salt of the earth",
    modern_meaning: "Believers whose lives preserve moral goodness and bring spiritual flavor to the world.",
    kjv_context: "Matthew 5:13.",
    strongs_id: "G217 (halas tes ges)",
  },
  {
    word: "strait gate",
    modern_meaning: "The narrow, restricted, specific entrance of repentance and faith in Christ leading to life.",
    kjv_context: "Matthew 7:13-14; Luke 13:24.",
    strongs_id: "G4728 (stene pyle)",
  },
  {
    word: "broad way",
    modern_meaning: "The easy, popular, permissive path of self-will that leads to spiritual destruction.",
    kjv_context: "Matthew 7:13.",
    strongs_id: "G2149 (eurychoros hodos)",
  },
  {
    word: "shield of faith",
    modern_meaning: "Steadfast trust in God's promises that extinguishes all the fiery darts and lies of the enemy.",
    kjv_context: "Ephesians 6:16.",
    strongs_id: "G2375 (thyreos tes pisteos)",
  },
  {
    word: "sword of the spirit",
    modern_meaning: "The inspired Word of God used to defeat temptation, falsehood, and spiritual assault.",
    kjv_context: "Ephesians 6:17; Hebrews 4:12.",
    strongs_id: "G3162 (machaira tou pneumatos)",
  },
  {
    word: "helmet of salvation",
    modern_meaning: "The assurance of deliverance and eternal security protecting the mind and thoughts.",
    kjv_context: "Ephesians 6:17; 1 Thessalonians 5:8.",
    strongs_id: "G4030 (perikephalaia tou soteriou)",
  },
  {
    word: "breastplate of righteousness",
    modern_meaning: "The imputed righteousness of Christ and moral integrity protecting the heart and conscience.",
    kjv_context: "Ephesians 6:14; 1 Thessalonians 5:8.",
    strongs_id: "G2382 (thorax tes dikaiosynes)",
  },
];

console.log(`Inserting ${ESL_VOCABULARY.length} ESL & non-native English terms and phrases...`);

const insertESL = db.transaction((list) => {
  for (const item of list) {
    insertStmt.run(item);
  }
});

insertESL(ESL_VOCABULARY);

const finalCount = db.prepare('SELECT COUNT(*) as cnt FROM dictionary').get();
console.log(`=======================================================`);
console.log(`GRAND TOTAL MASTER + ESL DICTIONARY: ${finalCount.cnt} ENTRIES!`);
console.log(`=======================================================`);
