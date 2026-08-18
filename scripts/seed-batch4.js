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

const BATCH_4 = [
  { word: "shepherd", modern_meaning: "A tender guardian, protector, and guide of sheep; the supreme title of Jesus Christ (Good, Great, and Chief Shepherd).", kjv_context: "Psalm 23:1; John 10:11; Hebrews 13:20; 1 Peter 5:4.", strongs_id: "H7462 (ra'ah) / G4166 (poimen)" },
  { word: "cornerstone", modern_meaning: "The foundational stone laid at the junction of two walls, determining the angle, orientation, and stability of the entire structure; Jesus Christ.", kjv_context: "Psalm 118:22; Isaiah 28:16; Ephesians 2:20; 1 Peter 2:6.", strongs_id: "H6438 (pinnah) / G204 (akrogoniaios)" },
  { word: "stumblingblock", modern_meaning: "An obstacle over which one trips, leading to spiritual fall, offense, or error.", kjv_context: "Leviticus 19:14; Romans 14:13; 1 Corinthians 1:23.", strongs_id: "H4383 (mikshol) / G4625 (skandalon)" },
  { word: "scandal", modern_meaning: "A spiritual trap, snare, cause of moral ruin or offense.", kjv_context: "Matthew 16:23; 18:7; Romans 9:33.", strongs_id: "G4625 (skandalon)" },
  { word: "chastisement", modern_meaning: "Loving discipline, correction, and instructive training administered by a father to a son.", kjv_context: "Isaiah 53:5; Hebrews 12:5-11.", strongs_id: "H4148 (musar) / G3809 (paideia)" },
  { word: "parable", modern_meaning: "An earthly story with a heavenly, spiritual meaning placed alongside to illustrate kingdom truth.", kjv_context: "Matthew 13:3, 10, 34; Luke 15:3.", strongs_id: "G3850 (parabole)" },
  { word: "resurrection", modern_meaning: "The physical bodily rising from the dead into eternal, glorified, imperishable life.", kjv_context: "Matthew 22:30; John 11:25; 1 Corinthians 15:12-22; Philippians 3:10.", strongs_id: "G386 (anastasis)" },
  { word: "ascension", modern_meaning: "The bodily departure of Jesus Christ from earth into heaven forty days after His resurrection.", kjv_context: "Luke 24:51; Acts 1:9-11; Ephesians 4:8-10.", strongs_id: "G305 (anabaino)" },
  { word: "atonement", modern_meaning: "The reconciliation and covering of sins through the blood of an innocent substitute, restoring fellowship with holy God.", kjv_context: "Exodus 30:10; Leviticus 16:34; Romans 5:11.", strongs_id: "H3725 (kippur) / G2643 (katallage)" },
  { word: "scourged", modern_meaning: "Whipped severely with a multi-thonged Roman whip embedded with pieces of bone and metal.", kjv_context: "Matthew 27:26; Mark 15:15; John 19:1.", strongs_id: "G5421 (phragelloo)" },
  { word: "crucified", modern_meaning: "Executed by being nailed and bound to a wooden cross; the method of Roman capital punishment.", kjv_context: "Matthew 27:35; Mark 15:25; Galatians 2:20.", strongs_id: "G4717 (stauroo)" },
  { word: "sepulchre", modern_meaning: "A burial tomb or cave hewn out of rock, sealed with a large stone.", kjv_context: "Genesis 23:6; Matthew 27:60, 64; 28:1.", strongs_id: "H6913 (qever) / G3419 (mnemeion)" },
  { word: "crown of thorns", modern_meaning: "The wreath of thorny branches platted and pressed onto Jesus' head by Roman soldiers in cruel mockery of His kingship.", kjv_context: "Matthew 27:29; Mark 15:17; John 19:2, 5.", strongs_id: "G4735/G173 (stephanos ex akanthon)" },
  { word: "living water", modern_meaning: "Fresh flowing spring water; spiritually the Holy Spirit and eternal life imparted by Jesus Christ.", kjv_context: "Jeremiah 2:13; Zechariah 14:8; John 4:10-14; 7:38.", strongs_id: "H4325 (mayim chayyim) / G5204" },
  { word: "bread of life", modern_meaning: "Jesus Christ, the true spiritual sustenance that descends from heaven to give eternal life to the world.", kjv_context: "John 6:35, 48, 51.", strongs_id: "G740 (artos tes zoes)" },
  { word: "light of the world", modern_meaning: "Jesus Christ, who dispels spiritual darkness, exposes sin, and illuminates truth for all mankind.", kjv_context: "John 8:12; 9:5; Matthew 5:14.", strongs_id: "G5457 (phos tou kosmou)" },
  { word: "good shepherd", modern_meaning: "Jesus Christ, who knows His sheep by name, leads them, and willingly lays down His life for them.", kjv_context: "John 10:11, 14.", strongs_id: "G4166 (poimen ho kalos)" },
  { word: "true vine", modern_meaning: "Jesus Christ, the root and source of all spiritual life and fruitfulness, in whom believers must abide.", kjv_context: "John 15:1, 5.", strongs_id: "G288 (ampelos he alethine)" },
  { word: "great high priest", modern_meaning: "Jesus Christ, who entered the heavenly Holy of Holies with His own blood as our eternal advocate and mediator.", kjv_context: "Hebrews 4:14; 8:1; 9:11.", strongs_id: "G749 (archiereus megas)" },
  { word: "king of kings", modern_meaning: "The sovereign title of the Lord Jesus Christ over all earthly rulers, dominions, and authorities.", kjv_context: "1 Timothy 6:15; Revelation 17:14; 19:16.", strongs_id: "G935 (basileus basileon)" },
];

console.log(`Inserting ${BATCH_4.length} Batch 4 terms...`);

const insertB4 = db.transaction((list) => {
  for (const item of list) {
    insertStmt.run(item);
  }
});

insertB4(BATCH_4);

const total = db.prepare('SELECT COUNT(*) as cnt FROM dictionary').get();
console.log(`=================================================`);
console.log(`FINAL MASTER THEOLOGICAL DICTIONARY: ${total.cnt} ENTRIES!`);
console.log(`=================================================`);
