const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to database at:', dbPath);
const db = new Database(dbPath);

const TWOKINGS_PASTORAL_LEXICON = [
  // =========================================================================
  // 1. REQUESTED WORDS & PASTORAL / ARCHAIC TERMS
  // =========================================================================
  {
    word: 'mules',
    modern_meaning: 'Hybrid pack and riding animals bred from a male donkey and female horse, prized in ancient Israel for royal dignity, stamina, and surefooted mountain transport (ridden by David, Absalom, and Solomon). Naaman requested "two mules\' burden of earth" to build an altar to Yahweh in Damascus.',
    kjv_context: '2 Kings 5:17; 2 Samuel 13:29; 1 Kings 10:25; Psalm 32:9; Ezra 2:66',
    strongs_id: 'H6505 (pered)'
  },
  {
    word: 'mule',
    modern_meaning: 'A hybrid beast of burden (donkey + horse). King Solomon was mounted upon King David\'s own royal mule when escorted to Gihon to be anointed king over Israel.',
    kjv_context: '1 Kings 1:33, 38, 44; 2 Samuel 18:9',
    strongs_id: 'H6505 (pered)'
  },
  {
    word: "two mules' burden",
    modern_meaning: 'The quantity of sacred soil from the land of Israel loaded onto two pack mules that Naaman the healed Syrian general requested from Elisha to take back to Damascus, believing that Yahweh the true God should be worshiped upon the holy soil of His covenant land.',
    kjv_context: '2 Kings 5:17',
    strongs_id: 'H6505 + H4853 (massa peredim)'
  },
  {
    word: 'henceforth',
    modern_meaning: 'Archaic English: From this time forward; from now on into the future. "Henceforth there is laid up for me a crown of righteousness" (2 Timothy 4:8); "henceforth know we no man after the flesh" (2 Corinthians 5:16).',
    kjv_context: '2 Kings 5:17; 2 Corinthians 5:16; Ephesians 4:17; 2 Timothy 4:8',
    strongs_id: 'G3371 (meketi) / G3063 (loipon)'
  },
  {
    word: 'worship',
    modern_meaning: 'Hebrew "shachah" / Greek "proskuneo": To bow down, prostrate oneself face-to-the-ground in reverent awe, adoration, humble submission, and complete allegiance before the Almighty God.',
    kjv_context: 'Genesis 22:5; 2 Kings 5:18; Psalm 95:6; Matthew 2:2; Matthew 4:10; John 4:24; Revelation 19:10',
    strongs_id: 'H7812 (shachah) / G4352 (proskuneo)'
  },
  {
    word: 'leaneth',
    modern_meaning: 'Archaic English for "leans": To rest one\'s physical body weight upon another person\'s arm or staff for balance and support. The aging Syrian king leaned on Naaman\'s hand when entering the house of Rimmon (2 Kings 5:18); the Bride leans upon her Beloved (Song of Solomon 8:5).',
    kjv_context: '2 Kings 5:18; Song of Solomon 8:5; 2 Kings 7:2',
    strongs_id: 'H8172 (sha\'an)'
  },
  {
    word: 'servant',
    modern_meaning: 'Hebrew "ebed" / Greek "doulos": A bondservant, attendant, minister, or loyal worshiper completely devoted to executing the will of a master or God. Used as an honorable title for biblical giants ("Moses the servant of the LORD", "David my servant", "Paul, a servant of Jesus Christ").',
    kjv_context: 'Genesis 24:2; 2 Kings 5:15, 18, 25; Romans 1:1; Philippians 1:1; Revelation 1:1',
    strongs_id: 'H5650 (ebed) / G1401 (doulos)'
  },
  {
    word: 'servants',
    modern_meaning: 'Plural of servant: Household attendants, ministers, or disciples serving a master, king, or the LORD.',
    kjv_context: 'Genesis 14:15; 2 Kings 5:13; Matthew 22:3; Romans 6:16',
    strongs_id: 'H5650 (ebed) / G1401 (doulos)'
  },
  {
    word: 'mount Ephraim',
    modern_meaning: 'The fertile, central mountainous hill country of Canaan assigned to the tribe of Ephraim (including Bethel, Shiloh, and Shechem). Home to Joshua\'s burial place (Timnath-serah), Deborah\'s judgment palm, Samuel\'s birthplace Ramah, and the northern kingdom\'s heartland.',
    kjv_context: 'Joshua 19:50; Judges 4:5; 1 Samuel 1:1; 2 Kings 5:22; 2 Chronicles 13:4',
    strongs_id: 'H2022 + H669 (Har Ephrayim)'
  },
  {
    word: 'oliveyards',
    modern_meaning: 'Plural of oliveyard: Orchards and groves of cultivated olive trees, essential to ancient Near Eastern agricultural life for oil used in lamps, sacred tabernacle anointing, cooking, and medicine.',
    kjv_context: 'Joshua 24:13; 1 Samuel 8:14; 2 Kings 5:26; Nehemiah 5:11; 9:25',
    strongs_id: 'H2132 (zayith)'
  },
  {
    word: 'oliveyard',
    modern_meaning: 'A planted orchard or plantation of olive trees.',
    kjv_context: 'Exodus 23:11',
    strongs_id: 'H2132 (zayith)'
  },
  {
    word: 'vineyards',
    modern_meaning: 'Plural of vineyard: Terraced hillsides cultivated with grapevines for harvesting grapes, making wine, and drying raisins. A symbol of peace, fruitfulness, and covenant blessing in Israel.',
    kjv_context: 'Numbers 22:24; 1 Kings 21:1; 2 Kings 5:26; Isaiah 65:21; Amos 9:14',
    strongs_id: 'H3754 (kerem)'
  },
  {
    word: 'vineyard',
    modern_meaning: 'A plantation of grapevines. In Isaiah 5 and Jesus\' parables (Matthew 20, 21), the vineyard represents the house of Israel and the kingdom of God cultivated by the divine Husbandman.',
    kjv_context: '1 Kings 21:1-2; Isaiah 5:1-7; Matthew 20:1; Matthew 21:33',
    strongs_id: 'H3754 (kerem) / G290 (ampelon)'
  },
  {
    word: 'sheep',
    modern_meaning: 'Hebrew "tseh" / "tson", Greek "probaton": Clean domesticated flock animals yielding wool, milk, and sacrificial lambs. Central biblical metaphor for God\'s people: vulnerable, needing guidance, and dependent upon the Good Shepherd ("The LORD is my shepherd; I shall not want").',
    kjv_context: 'Genesis 4:2; 2 Kings 5:26; Psalm 23:1; Psalm 100:3; Isaiah 53:6; John 10:11-16',
    strongs_id: 'H6629 (tson) / G4263 (probaton)'
  },
  {
    word: 'oxen',
    modern_meaning: 'Plural of ox: Strong castrated bovine draft animals harnessed in yokes for heavy field plowing, hauling wagons, and treading out threshing floor grain. Elisha was plowing with twelve yoke of oxen when Elijah cast his mantle upon him.',
    kjv_context: '1 Kings 19:19-21; 2 Kings 5:26; Luke 14:19; 1 Corinthians 9:9',
    strongs_id: 'H1241 (baqar) / G1016 (bous)'
  },
  {
    word: 'ox',
    modern_meaning: 'A domesticated bovine draft animal known for immense physical pulling strength.',
    kjv_context: 'Exodus 20:17; Deuteronomy 25:4; Luke 13:15; 1 Timothy 5:18',
    strongs_id: 'H7794 (shor) / G1016 (bous)'
  },
  {
    word: 'menservants',
    modern_meaning: 'Plural of menservant: Male bondservants, hired workers, or household stewards in ancient patriarchal and estate households.',
    kjv_context: 'Genesis 12:16; 20:14; 2 Kings 5:26; Luke 12:45',
    strongs_id: 'H5650 (ebed) / G3816 (pais)'
  },
  {
    word: 'menservant',
    modern_meaning: 'A male servant or household attendant.',
    kjv_context: 'Exodus 20:10; Deuteronomy 5:14',
    strongs_id: 'H5650 (ebed)'
  },
  {
    word: 'maidservants',
    modern_meaning: 'Plural of maidservant: Female household servants, handmaidens, or domestic workers (such as the young Hebrew captive girl who told Naaman\'s wife about the prophet Elisha in Samaria).',
    kjv_context: 'Genesis 20:17; 30:43; 2 Kings 5:26; Luke 12:45',
    strongs_id: 'H8198 (shiphchah) / H519 (amah)'
  },
  {
    word: 'maidservant',
    modern_meaning: 'A female handmaid or domestic worker.',
    kjv_context: 'Exodus 20:10; Deuteronomy 5:14; Job 31:13',
    strongs_id: 'H8198 (shiphchah) / H519 (amah)'
  },
  {
    word: 'white as snow',
    modern_meaning: 'A profound biblical idiom with two contrasting meanings: 1) Advanced, flaking leprosy covering the entire skin as a horrifying mark of judgment (Gehazi in 2 Kings 5:27; Miriam in Numbers 12:10; Moses in Exodus 4:6). 2) Miraculous, complete spiritual purification and total forgiveness from sin through divine mercy: "though your sins be as scarlet, they shall be as white as snow" (Isaiah 1:18; Psalm 51:7). Also describes the garments and hair of the Son of Man and the Ancient of Days (Daniel 7:9; Matthew 28:3; Revelation 1:14).',
    kjv_context: '2 Kings 5:27; Exodus 4:6; Numbers 12:10; Isaiah 1:18; Psalm 51:7; Matthew 28:3; Revelation 1:14',
    strongs_id: 'H7950 (sheleg) / G5510 (chion)'
  },
  {
    word: 'beam',
    modern_meaning: '1) A heavy squared timber log felled from a forest used for roofing or building (as the sons of the prophets felling beams by the Jordan in 2 Kings 6:2). 2) A massive plank in Jesus\' proverb exposing hypocrisy: "why beholdest thou the mote that is in thy brother\'s eye, but considerest not the beam that is in thine own eye?" (Matthew 7:3). 3) A weaver\'s thick wooden roller to which Goliath\'s spear shaft was compared.',
    kjv_context: '2 Kings 6:2, 5; 1 Samuel 17:7; Song of Solomon 1:17; Matthew 7:3-5; Luke 6:41-42',
    strongs_id: 'H6982 (qorah) / G1385 (dokos)'
  },
  {
    word: 'blindness',
    modern_meaning: '1) The physical inability to see (healed frequently by Christ). 2) Sudden supernatural optical illusion or blindness sent by God upon the Syrian army sent to capture Elisha at Dothan (2 Kings 6:18) and the wicked men of Sodom (Genesis 19:11). 3) Spiritual blindness — hardness of heart and inability to perceive spiritual truth (Romans 11:25; 2 Corinthians 4:4; Ephesians 4:18).',
    kjv_context: 'Genesis 19:11; 2 Kings 6:18; Deuteronomy 28:28; Zechariah 12:4; Romans 11:25; Ephesians 4:18',
    strongs_id: 'H5575 (sanverim) / H5788 (ivvaron) / G4457 (porosis)'
  },
  {
    word: 'seek',
    modern_meaning: 'Hebrew "baqash" / "darash", Greek "zeteo": To earnestly, diligently search out, pursue with focused intent, inquire of God in prayer, and crave His presence: "Seek ye the LORD while he may be found" (Isaiah 55:6); "seek ye first the kingdom of God, and his righteousness" (Matthew 6:33).',
    kjv_context: 'Deuteronomy 4:29; 2 Kings 6:19; Psalm 27:8; Isaiah 55:6; Matthew 6:33; Matthew 7:7',
    strongs_id: 'H1245 (baqash) / H1875 (darash) / G2212 (zeteo)'
  },
  {
    word: 'captive',
    modern_meaning: 'A prisoner taken by force in war, bound, and deported into foreign servitude (like the young Hebrew maid in Syria in 2 Kings 5:2). Jesus announced His Messianic mission: "to preach deliverance to the captives" (Luke 4:18).',
    kjv_context: '2 Kings 5:2; 2 Kings 6:22; Isaiah 61:1; Jeremiah 13:17; Luke 4:18; 2 Timothy 3:6',
    strongs_id: 'H7617 (shabah) / G164 (aichmalotos)'
  },
  {
    word: 'captives',
    modern_meaning: 'Plural of captive: War prisoners and deported exiles.',
    kjv_context: 'Deuteronomy 21:10; 2 Kings 24:14; Isaiah 61:1; Luke 4:18',
    strongs_id: 'H7622 (shebith) / G164 (aichmalotos)'
  },
  {
    word: 'fourscore',
    modern_meaning: 'Archaic English cardinal number meaning eighty (four twenties: 4 × 20 = 80). "The days of our years are threescore years and ten; and if by reason of strength they be fourscore years" (Psalm 90:10); during the severe famine in besieged Samaria, an ass\'s head sold for fourscore pieces of silver (2 Kings 6:25).',
    kjv_context: '2 Kings 6:25; 2 Kings 10:24; 2 Kings 19:35; Psalm 90:10; Luke 2:37; Luke 16:7',
    strongs_id: 'H8084 (shemonim) / G3589 (ogdoekonta)'
  },

  // =========================================================================
  // 2. ADDITIONAL 2 KINGS 4-7 NARRATIVE ENTRIES
  // =========================================================================
  {
    word: 'Shunammite',
    modern_meaning: 'A native of the town of Shunem in the Jezreel Valley (Issachar). Refers especially to the wealthy, noble woman who showed great hospitality to the prophet Elisha by building him a furnished prophet\'s chamber on her roof, and whose son Elisha miraculously restored to life when he died of sunstroke.',
    kjv_context: '2 Kings 4:12, 25, 36; 2 Kings 8:1-6; 1 Kings 1:3',
    strongs_id: 'H7767 (Shunammith)'
  },
  {
    word: 'Dothan',
    modern_meaning: 'Hebrew: "Two Wells". An ancient town situated in a green valley north of Shechem and Samaria. 1) The site where young Joseph found his brothers and was thrown into a dry pit before being sold to Ishmeelite traders (Genesis 37:17). 2) The city where Elisha resided when surrounded by the Syrian army with horses and chariots of fire defending him (2 Kings 6:13).',
    kjv_context: 'Genesis 37:17; 2 Kings 6:13',
    strongs_id: 'H1886 (Dothan)'
  },
  {
    word: 'horses and chariots of fire',
    modern_meaning: 'The supernatural, heavenly angelic military host and cavalry of the LORD God of hosts manifested in blazing spiritual fire. Revealed by God to Elisha\'s fearful servant at Dothan when surrounded by the Syrian army: "And the LORD opened the eyes of the young man; and he saw: and, behold, the mountain was full of horses and chariots of fire round about Elisha."',
    kjv_context: '2 Kings 6:17; 2 Kings 2:11',
    strongs_id: 'H5483 + H7393 + H784 (Susim ve-Rekhev Esh)'
  },
  {
    word: 'axe head',
    modern_meaning: 'The iron cutting blade (Hebrew "barzel" / iron) of an axe that slipped from its wooden handle and fell into the deep, muddy waters of the Jordan River while the sons of the prophets were felling beams. When the worker cried out that it was borrowed, Elisha threw a stick into the water and the heavy iron blade miraculously floated to the surface.',
    kjv_context: '2 Kings 6:5',
    strongs_id: 'H1270 (barzel)'
  },
  {
    word: "ass's head",
    modern_meaning: 'The skull/meat of a donkey (an unclean animal forbidden for food under Mosaic Law with minimal nutrition) sold for the astronomical price of eighty pieces of silver (fourscore) during the catastrophic siege of Samaria by Ben-hadad of Syria, illustrating the extreme, desperate starvation of the besieged population.',
    kjv_context: '2 Kings 6:25',
    strongs_id: 'H2543 + H7218 (Rosh Chamor)'
  },
  {
    word: "dove's dung",
    modern_meaning: 'Sold during the severe famine of the Syrian siege of Samaria (the fourth part of a cab for five silver pieces). Scholars interpret this as either 1) the literal excrement of doves gathered and sold under extreme starvation, or 2) a popular colloquial ancient nickname for roasted wild chickpea pods (Cicer arietinum) or bulb roots of Ornithogalum (Star of Bethlehem).',
    kjv_context: '2 Kings 6:25',
    strongs_id: 'H2755 (chiryyonim / dibyyonim)'
  }
];

console.log(`Starting insertion of ${TWOKINGS_PASTORAL_LEXICON.length} 2 Kings & pastoral lexicon entries...`);

const insertOrUpdate = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id
`);

const insertMany = db.transaction((entries) => {
  let count = 0;
  for (const entry of entries) {
    insertOrUpdate.run(entry);
    count++;
  }
  return count;
});

const updatedCount = insertMany(TWOKINGS_PASTORAL_LEXICON);
console.log(`Successfully seeded ${updatedCount} entries.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`GRAND TOTAL DICTIONARY ENTRIES: ${totalCount}`);
console.log(`=======================================================`);
