const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

const insertStmt = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id;
`);

const BATCH_3 = [
  // Prophetic, Covenantal & Eschatological Terms
  { word: "apocalypse", modern_meaning: "An unveiling, revelation, or disclosure of divine heavenly secrets and future realities.", kjv_context: "Revelation 1:1 (The Revelation of Jesus Christ).", strongs_id: "G602 (apokalypsis)" },
  { word: "millennium", modern_meaning: "The future one-thousand-year reign of Jesus Christ upon the earth.", kjv_context: "Revelation 20:2-7.", strongs_id: "G5507 (chilia ete)" },
  { word: "tribulation", modern_meaning: "Intense distress, crushing oppression, affliction, and spiritual pressure.", kjv_context: "Matthew 24:21, 29; John 16:33; Romans 5:3; Revelation 7:14.", strongs_id: "G2347 (thlipsis)" },
  { word: "armageddon", modern_meaning: '"Hill of Megiddo" - the historic battleground in northern Israel where the final climactic battle occurs at Christ\'s return.', kjv_context: "Revelation 16:16.", strongs_id: "G717 (harmagedon)" },
  { word: "antichrist", modern_meaning: "One who opposes Christ and falsely assumes Christ's place; the final lawless world ruler.", kjv_context: "1 John 2:18, 22; 4:3; 2 John 1:7.", strongs_id: "G500 (antichristos)" },
  { word: "alpha", modern_meaning: "The first letter of the Greek alphabet; signifying Christ as the absolute origin and beginning of all things.", kjv_context: "Revelation 1:8, 11; 21:6; 22:13.", strongs_id: "G1 (alpha)" },
  { word: "omega", modern_meaning: "The final letter of the Greek alphabet; signifying Christ as the ultimate culmination and goal of creation.", kjv_context: "Revelation 1:8, 11; 21:6; 22:13.", strongs_id: "G5598 (o)" },
  { word: "amen", modern_meaning: '"Truly, so be it, firm and faithful" - a solemn affirmation of divine certainty; a title of Christ.', kjv_context: "Deuteronomy 27:15; 2 Corinthians 1:20; Revelation 3:14.", strongs_id: "H543 (amen) / G281 (amen)" },
  { word: "shekinah", modern_meaning: 'The visible, luminous cloud of divine presence and glory resting upon the Tabernacle and Temple.', kjv_context: "Exodus 40:34-35; 1 Kings 8:10-11.", strongs_id: "H7931 (shakan)" },
  { word: "hyssop", modern_meaning: "A small aromatic plant with bushy leaves used as a sprinkler for sacrificial blood and purification rituals.", kjv_context: "Exodus 12:22; Leviticus 14:4; Psalm 51:7; John 19:29; Hebrews 9:19.", strongs_id: "H231 (ezov) / G5301 (hyssopos)" },
  { word: "frankincense", modern_meaning: "A precious, fragrant, white resin extracted from Boswellia trees, burned on the altar of incense and presented to the infant Christ.", kjv_context: "Exodus 30:34; Leviticus 2:1; Matthew 2:11; Revelation 18:13.", strongs_id: "H3828 (levonah) / G3030 (libanos)" },
  { word: "myrrh", modern_meaning: "A costly fragrant gum resin used in anointing oils, embalming, royal perfumery, and presented to Jesus at birth and burial.", kjv_context: "Genesis 37:25; Psalm 45:8; Matthew 2:11; John 19:39.", strongs_id: "H4753 (mor) / G4666 (smyrna)" },
  { word: "aloes", modern_meaning: "Fragrant powdered wood from the agarwood tree used as a luxurious perfume and for burial preparation.", kjv_context: "Psalm 45:8; Proverbs 7:17; John 19:39.", strongs_id: "H174 (ahalim) / G250 (aloe)" },
  { word: "spikenard", modern_meaning: "An exceedingly costly, highly fragrant ointment imported from the Himalayas used to anoint Jesus' head and feet.", kjv_context: "Song of Solomon 1:12; Mark 14:3; John 12:3.", strongs_id: "H5373 (nerd) / G3487 (nardos)" },
  { word: "corban", modern_meaning: '"A gift dedicated to God" - a vow used hypocritically by some to avoid supporting elderly parents.', kjv_context: "Mark 7:11.", strongs_id: "G2878 (korban)" },
  { word: "talitha", modern_meaning: '"Little girl, arise" - tender Aramaic words spoken by Jesus when raising Jairus\' daughter from the dead.', kjv_context: "Mark 5:41. 'Talitha cumi.'", strongs_id: "G5008 (talitha)" },
  { word: "ephphatha", modern_meaning: '"Be opened!" - an authoritative Aramaic command spoken by Jesus to heal a deaf and mute man.', kjv_context: "Mark 7:34.", strongs_id: "G2188 (ephphatha)" },
  { word: "golgotha", modern_meaning: '"The Place of a Skull" - the hill outside Jerusalem\'s walls where Jesus was crucified.', kjv_context: "Matthew 27:33; Mark 15:22; John 19:17.", strongs_id: "G1115 (golgotha)" },
  { word: "calvary", modern_meaning: 'Latin-derived name (Calvaria) for Golgotha, "The Skull", where Christ died for our sins.', kjv_context: "Luke 23:33.", strongs_id: "G2898 (kranion)" },
  { word: "gethsemane", modern_meaning: '"Oil Press" - the olive orchard on the Mount of Olives where Jesus agonized in prayer before His arrest.', kjv_context: "Matthew 26:36; Mark 14:32.", strongs_id: "G1068 (gethsemane)" },
  { word: "bethesda", modern_meaning: '"House of Mercy" - a pool in Jerusalem with five porticoes where the sick gathered for healing.', kjv_context: "John 5:2.", strongs_id: "G964 (bethesda)" },
  { word: "siloam", modern_meaning: '"Sent" - a reservoir pool in Jerusalem where Jesus sent a blind man to wash and receive sight.', kjv_context: "Luke 13:4; John 9:7, 11.", strongs_id: "G4611 (siloam)" },
  { word: "nazarene", modern_meaning: "An inhabitant of Nazareth; a prophetic title designating Jesus the Messiah.", kjv_context: "Matthew 2:23; Acts 24:5.", strongs_id: "G3479 (nazoraios)" },
  { word: "nazarite", modern_meaning: "One consecrated under a special vow of voluntary separation, abstaining from wine, razor, and dead bodies.", kjv_context: "Numbers 6:2-21; Judges 13:5; Amos 2:11.", strongs_id: "H5139 (nazir)" },
  { word: "centurion", modern_meaning: "A Roman military commander in charge of an imperial century (approx 100 soldiers).", kjv_context: "Matthew 8:5; 27:54; Luke 7:2; Acts 10:1 (Cornelius); 27:1.", strongs_id: "G1543 (hekatontarches)" },
  { word: "publican", modern_meaning: "A tax collector contracted by the Roman government, notoriously despised by Jews for extortion.", kjv_context: "Matthew 9:10; 18:17; Luke 18:10-13; 19:2 (Zacchaeus).", strongs_id: "G5057 (telones)" },
  { word: "pharisee", modern_meaning: '"Separated One" - a prominent Jewish religious sect fiercely zealous for oral tradition and legalistic ritual purity.', kjv_context: "Matthew 3:7; 23:1-33; Luke 18:10; Acts 23:6; Philippians 3:5.", strongs_id: "G5330 (pharisaios)" },
  { word: "sadducee", modern_meaning: "An aristocratic Jewish priestly party that controlled the Temple, rejecting the resurrection, angels, and oral tradition.", kjv_context: "Matthew 3:7; 16:1, 6; 22:23; Acts 23:8.", strongs_id: "G4523 (saddoukaios)" },
  { word: "scribe", modern_meaning: "A scholar and copyist of the Mosaic Law, serving as professional legal teacher and interpreter.", kjv_context: "Ezra 7:6; Matthew 7:29; 23:2; Mark 12:28.", strongs_id: "H5608 (sofer) / G1122 (grammateus)" },
  { word: "sanhedrin", modern_meaning: "The supreme judicial council and religious governing body of 71 elders in Jerusalem headed by the High Priest.", kjv_context: "Matthew 26:59; Acts 4:15; 5:21 (the council).", strongs_id: "G4892 (synedrion)" },
  { word: "samaritan", modern_meaning: "An inhabitant of Samaria descended from intermarriage between northern Israelites and foreign colonists, despised by Judean Jews.", kjv_context: "Luke 10:33; John 4:9, 39; 8:48.", strongs_id: "G4541 (samareites)" },
  { word: "proselyte", modern_meaning: "A Gentile convert who embraced Judaism and underwent circumcision, baptism, and sacrificial ritual.", kjv_context: "Matthew 23:15; Acts 2:10; 6:5; 13:43.", strongs_id: "G4339 (proselytos)" },
  { word: "pentateuch", modern_meaning: 'The "Five Books" of Moses (Genesis, Exodus, Leviticus, Numbers, Deuteronomy), known as the Torah.', kjv_context: "Luke 24:44; Acts 28:23 (the law of Moses).", strongs_id: "H8451 (torah)" },
  { word: "torah", modern_meaning: '"Instruction, Teaching, Law" - the foundational five books of divine revelation given through Moses.', kjv_context: "Joshua 1:8; Psalm 1:2; Matthew 5:17.", strongs_id: "H8451 (torah)" },
  { word: "tanakh", modern_meaning: "The Hebrew canon of the Old Testament: Torah (Law), Nevi'im (Prophets), and Ketuvim (Writings).", kjv_context: "Luke 24:44.", strongs_id: "H8451/H5030/H3791" },
  { word: "septuagint", modern_meaning: "The ancient Greek translation of the Hebrew Old Testament (LXX) produced around 250 BC in Alexandria.", kjv_context: "Quoted extensively by New Testament writers and apostles.", strongs_id: "G1672 (hellenistai)" },
  { word: "vail", modern_meaning: "The thick woven curtain in the Tabernacle and Temple separating the Holy Place from the Holy of Holies, torn in two at Christ's death.", kjv_context: "Exodus 26:31; Matthew 27:51; Hebrews 6:19; 10:20.", strongs_id: "H6532 (parokhet) / G2665 (katapetasma)" },
  { word: "veil", modern_meaning: "The sacred curtain separating the Holy of Holies, torn from top to bottom at the crucifixion.", kjv_context: "Hebrews 6:19; 9:3; 10:20; 2 Corinthians 3:13-16.", strongs_id: "G2665 (katapetasma)" },
  { word: "holy of holies", modern_meaning: "The innermost, most sacred sanctuary of the Tabernacle and Temple where the Ark of the Covenant sat and God's glory dwelt.", kjv_context: "Exodus 26:34; 1 Kings 6:16; Hebrews 9:3.", strongs_id: "H6944 (qodesh ha-qadashim) / G39" },
  { word: "most holy", modern_meaning: "The supreme sacred sanctuary or offerings dedicated exclusively to the Lord.", kjv_context: "Exodus 29:37; 1 Kings 6:5; Daniel 9:24; Hebrews 9:3.", strongs_id: "H6944 (qodesh qadashim)" },
  { word: "altar of incense", modern_meaning: "The golden altar in front of the veil where sweet incense burned continuously as a symbol of prevailing prayer.", kjv_context: "Exodus 30:1-10; Luke 1:11; Revelation 8:3.", strongs_id: "H4196 (mizbeach ha-qetoret)" },
  { word: "brazen altar", modern_meaning: "The large bronze altar in the outer court where animal blood sacrifices and burnt offerings were consumed.", kjv_context: "Exodus 27:1-8; 38:1-7; 1 Kings 8:64.", strongs_id: "H4196 (mizbach hanechoshet)" },
  { word: "laver", modern_meaning: "The large bronze water basin in the tabernacle courtyard where priests washed their hands and feet before ministry.", kjv_context: "Exodus 30:18-21; 38:8; 1 Kings 7:38; Titus 3:5.", strongs_id: "H3595 (kiyor) / G3067 (loutron)" },
  { word: "menorah", modern_meaning: "The seven-branched golden lampstand in the Holy Place representing divine light and the Holy Spirit.", kjv_context: "Exodus 25:31-40; Zechariah 4:2; Revelation 1:12, 20.", strongs_id: "H4501 (menorah) / G3087 (lychnia)" },
  { word: "candlestick", modern_meaning: "The solid gold seven-branched lampstand in the Holy Place fueled by pure beaten olive oil.", kjv_context: "Exodus 25:31; Hebrews 9:2; Revelation 1:12.", strongs_id: "H4501 (menorah) / G3087 (lychnia)" },
  { word: "manna", modern_meaning: '"What is it?" - the supernatural bread from heaven with which God fed Israel for 40 years in the wilderness.', kjv_context: "Exodus 16:15, 31; Psalm 78:24; John 6:31-35, 49; Revelation 2:17.", strongs_id: "H4478 (man) / G3121 (manna)" },
  { word: "aaron's rod", modern_meaning: "The almond branch that miraculously blossomed and produced ripe almonds, vindicating Aaron's divine priesthood.", kjv_context: "Numbers 17:8; Hebrews 9:4.", strongs_id: "H4294 (matteh)" },
  { word: "golden pot", modern_meaning: "The golden urn containing an omer of manna preserved inside the Ark of the Covenant as an everlasting memorial.", kjv_context: "Exodus 16:33; Hebrews 9:4.", strongs_id: "G4713 (stamnos)" },
];

console.log(`Inserting ${BATCH_3.length} Batch 3 terms...`);

const insertBatch = db.transaction((list) => {
  for (const item of list) {
    insertStmt.run(item);
  }
});

insertBatch(BATCH_3);

const finalCount = db.prepare('SELECT COUNT(*) as cnt FROM dictionary').get();
console.log(`=========================================`);
console.log(`GRAND TOTAL MASTER DICTIONARY: ${finalCount.cnt} entries!`);
console.log(`=========================================`);
