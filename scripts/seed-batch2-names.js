const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

const BATCH_2_NAMES = [
  {
    word: 'Jethro',
    modern_meaning: 'Hebrew: Yitro, meaning "His excellence / Posterity" (also Reuel, "Friend of God"). Priest of Midian and father-in-law of Moses who advised on judicial elders.',
    kjv_context: 'Exodus 18:1; Exodus 18:17-24',
    strongs_id: 'H3503 (Yithro)'
  },
  {
    word: 'Zipporah',
    modern_meaning: 'Hebrew: Tzipporah, meaning "Little bird / Sparrow". Daughter of Jethro and wife of Moses who circumcised their son Gershom.',
    kjv_context: 'Exodus 2:21; Exodus 4:25',
    strongs_id: 'H6855 (Tsipporah)'
  },
  {
    word: 'Hur',
    modern_meaning: 'Hebrew: Chur, meaning "Noble / White linen". Leader of Judah who, with Aaron, held up Moses\' hands during the battle with Amalek.',
    kjv_context: 'Exodus 17:12; Exodus 24:14',
    strongs_id: 'H2354 (Chur)'
  },
  {
    word: 'Balaam',
    modern_meaning: 'Hebrew: Bil\'am, meaning "Devourer / Not of the people". Prophet from Pethor hired by Balak to curse Israel, whose donkey rebuked him and who could only utter divine blessings.',
    kjv_context: 'Numbers 22:5; Numbers 24:17; 2 Peter 2:15',
    strongs_id: 'H1109 (Bilam)'
  },
  {
    word: 'Balak',
    modern_meaning: 'Hebrew: Balaq, meaning "Devastator / Waster". King of Moab who sought to hire Balaam to curse the advancing camp of Israel.',
    kjv_context: 'Numbers 22:2',
    strongs_id: 'H1111 (Balaq)'
  },
  {
    word: 'Phinehas',
    modern_meaning: 'Hebrew: Pinechas, meaning "Mouth of brass" or "Dark-skinned". Zealously righteous grandson of Aaron who turned away God\'s wrath at Peor and received an everlasting covenant of priesthood.',
    kjv_context: 'Numbers 25:11-13; Psalm 106:30-31',
    strongs_id: 'H6372 (Pinechas)'
  },
  {
    word: 'Othniel',
    modern_meaning: 'Hebrew: Otniel, meaning "Lion of God" or "Force of God". First Judge of Israel after Joshua, younger brother of Caleb who conquered Debir.',
    kjv_context: 'Joshua 15:17; Judges 3:9',
    strongs_id: 'H6274 (Othniel)'
  },
  {
    word: 'Ehud',
    modern_meaning: 'Hebrew: Echud, meaning "United / Strong". Left-handed Benjamite Judge who delivered Israel from Eglon king of Moab with a double-edged dagger.',
    kjv_context: 'Judges 3:15',
    strongs_id: 'H164 (Echud)'
  },
  {
    word: 'Barak',
    modern_meaning: 'Hebrew: Baraq, meaning "Lightning / Flash". Military commander of Naphtali who fought with the prophetess Deborah to route the armies of Jabin.',
    kjv_context: 'Judges 4:6; Hebrews 11:32',
    strongs_id: 'H1301 (Baraq)'
  },
  {
    word: 'Jael',
    modern_meaning: 'Hebrew: Ya\'el, meaning "Mountain goat / Climber". Kenite heroine who drove a tent peg through the temple of the sleeping Canaanite general Sisera.',
    kjv_context: 'Judges 4:21; Judges 5:24',
    strongs_id: 'H3278 (Yael)'
  },
  {
    word: 'Jephthah',
    modern_meaning: 'Hebrew: Yiftach, meaning "He opens / God delivers". Mighty warrior and Judge of Gilead who made a solemn vow to God and defeated the Ammonites.',
    kjv_context: 'Judges 11:1; Hebrews 11:32',
    strongs_id: 'H3316 (Yiphtach)'
  },
  {
    word: 'Hannah',
    modern_meaning: 'Hebrew: Channah, meaning "Grace / Favor". Devout wife of Elkanah who prayed in deep anguish at the Tabernacle for a child and dedicated the prophet Samuel to the Lord.',
    kjv_context: '1 Samuel 1:2; 1 Samuel 2:1',
    strongs_id: 'H2584 (Channah)'
  },
  {
    word: 'Eli',
    modern_meaning: 'Hebrew: Eli, meaning "Ascent / High / Exalted". High Priest and Judge of Shiloh who fostered young Samuel but failed to restrain his corrupt sons.',
    kjv_context: '1 Samuel 1:3; 1 Samuel 3:13',
    strongs_id: 'H5941 (Eli)'
  },
  {
    word: 'Jesse',
    modern_meaning: 'Hebrew: Yishay, meaning "Wealthy / Gift of God". Bethlehemite grandson of Boaz and Ruth, and father of King David (the Root and Stem of Jesse).',
    kjv_context: '1 Samuel 16:1; Isaiah 11:1',
    strongs_id: 'H3448 (Yishay)'
  },
  {
    word: 'Joab',
    modern_meaning: 'Hebrew: Yo\'av, meaning "The LORD is Father". Nephew of David and ruthless commander-in-chief of Israel\'s armies.',
    kjv_context: '2 Samuel 2:18; 2 Samuel 18:14',
    strongs_id: 'H3097 (Yoav)'
  },
  {
    word: 'Asa',
    modern_meaning: 'Hebrew: Asa, meaning "Healer / Physician". King of Judah who removed idolatrous high places and trusted God against a million-man Ethiopian army.',
    kjv_context: '1 Kings 15:8; 2 Chronicles 14:11',
    strongs_id: 'H609 (Asa)'
  },
  {
    word: 'Jehoshaphat',
    modern_meaning: 'Hebrew: Yehoshafat, meaning "The LORD has judged". Godly king of Judah whose singers praised the beauty of holiness, defeating invading armies without lifting a weapon.',
    kjv_context: '1 Kings 22:41; 2 Chronicles 20:21-22',
    strongs_id: 'H3092 (Yehoshaphat)'
  },
  {
    word: 'Uzziah',
    modern_meaning: 'Hebrew: Uzziyahu, meaning "My strength is the LORD" (also Azariah). Prosperous king of Judah who invented defensive war engines but was struck with leprosy for usurping the priesthood.',
    kjv_context: '2 Chronicles 26:1; Isaiah 6:1',
    strongs_id: 'H5818 (Uzziyahu)'
  },
  {
    word: 'Hosea',
    modern_meaning: 'Hebrew: Hoshe\'a, meaning "Salvation". Prophet commanded to marry unfaithful Gomer to depict God\'s relentless, steadfast, redeeming love for backsliding Israel.',
    kjv_context: 'Hosea 1:2; Hosea 3:1',
    strongs_id: 'H1954 (Hoshea)'
  },
  {
    word: 'Joel',
    modern_meaning: 'Hebrew: Yo\'el, meaning "Yahweh is God". Prophet who warned of the locust plague and prophesied the worldwide outpouring of the Holy Spirit on all flesh (fulfilled at Pentecost).',
    kjv_context: 'Joel 1:1; Joel 2:28; Acts 2:16-17',
    strongs_id: 'H3100 (Yoel)'
  },
  {
    word: 'Amos',
    modern_meaning: 'Hebrew: Amos, meaning "Burden-bearer / Heavy". Herdsman and sycamore-fruit dresser of Tekoa called to proclaim divine justice in the Northern Kingdom.',
    kjv_context: 'Amos 1:1; Amos 5:24',
    strongs_id: 'H5986 (Amos)'
  },
  {
    word: 'Obadiah',
    modern_meaning: 'Hebrew: Ovadyah, meaning "Servant / Worshipper of the LORD". Prophet who pronounced doom against proud Edom for their violence against brother Jacob.',
    kjv_context: 'Obadiah 1:1',
    strongs_id: 'H5662 (Ovadyah)'
  },
  {
    word: 'Micah',
    modern_meaning: 'Hebrew: Mikhah, meaning "Who is like the LORD?". Prophet who foretold the humble birthplace of the Messiah in Bethlehem Ephratah.',
    kjv_context: 'Micah 1:1; Micah 5:2; Micah 6:8',
    strongs_id: 'H4318 (Mikhah)'
  },
  {
    word: 'Nahum',
    modern_meaning: 'Hebrew: Nachum, meaning "Comfort / Consolation". Prophet who proclaimed the complete destruction of Nineveh, the bloody Assyrian capital.',
    kjv_context: 'Nahum 1:1; Nahum 1:7',
    strongs_id: 'H5151 (Nachum)'
  },
  {
    word: 'Habakkuk',
    modern_meaning: 'Hebrew: Chavaqquq, meaning "Embrace / Wrestler". Prophet who questioned God about Babylon\'s violence and celebrated unshakeable faith ("The just shall live by his faith").',
    kjv_context: 'Habakkuk 1:1; Habakkuk 2:4; Habakkuk 3:17-18',
    strongs_id: 'H2265 (Chabaqquq)'
  },
  {
    word: 'Zephaniah',
    modern_meaning: 'Hebrew: Tsefanyah, meaning "Hidden / Protected by the LORD". Prophet of royal descent in Josiah\'s reign who warned of the great and terrible Day of the LORD.',
    kjv_context: 'Zephaniah 1:1; Zephaniah 3:17',
    strongs_id: 'H6846 (Tsephanyah)'
  },
  {
    word: 'Haggai',
    modern_meaning: 'Hebrew: Chaggay, meaning "Festive / Born on a feast day". Post-exilic prophet who exhorted the returned remnant to consider their ways and rebuild the Second Temple.',
    kjv_context: 'Haggai 1:1; Haggai 2:9',
    strongs_id: 'H2292 (Chaggay)'
  },
  {
    word: 'Zacchaeus',
    modern_meaning: 'Greek / Hebrew: Zakkay, meaning "Pure / Innocent / Just". Wealthy chief tax collector of Jericho who climbed a sycamore tree to see Jesus and received salvation into his house.',
    kjv_context: 'Luke 19:2-9',
    strongs_id: 'G2195 (Zakchaios)'
  },
  {
    word: 'Bartimaeus',
    modern_meaning: 'Aramaic: Bar-Timmay, meaning "Son of Timaeus (Honor / Uncleanness)". Blind beggar outside Jericho who cried "Jesus, thou Son of David, have mercy on me!" and received his sight.',
    kjv_context: 'Mark 10:46-52',
    strongs_id: 'G924 (Bartimaios)'
  },
  {
    word: 'Priscilla',
    modern_meaning: 'Latin: Prisca, meaning "Ancient / Venerable". Devout Christian tentmaker, wife of Aquila, who hosted house churches with Paul and instructed Apollos in the Way of God.',
    kjv_context: 'Acts 18:2; Acts 18:26; Romans 16:3',
    strongs_id: 'G4252 (Priscilla)'
  },
  {
    word: 'Aquila',
    modern_meaning: 'Latin: Meaning "An eagle". Jewish Christian tentmaker expelled from Rome under Claudius, beloved co-laborer with Paul.',
    kjv_context: 'Acts 18:2; Romans 16:3',
    strongs_id: 'G207 (Akulas)'
  },
  {
    word: 'Onesimus',
    modern_meaning: 'Greek: Onesimos, meaning "Profitable / Useful". Runaway slave belonging to Philemon who was converted under Paul\'s ministry in Rome and restored as a beloved brother.',
    kjv_context: 'Philemon 1:10-11; Colossians 4:9',
    strongs_id: 'G3682 (Onesimos)'
  },
  {
    word: 'Philemon',
    modern_meaning: 'Greek: Philemon, meaning "Loving / Affectionate". Wealthy Colossian believer and friend of Paul in whose home the local church gathered.',
    kjv_context: 'Philemon 1:1',
    strongs_id: 'G5371 (Philemon)'
  },
  {
    word: 'Lydia',
    modern_meaning: 'Greek: Meaning "Travailer / From Lydia". Merchant seller of purple dyed fabrics in Philippi whose heart the Lord opened at the riverside prayer meeting, the first European convert.',
    kjv_context: 'Acts 16:14-15',
    strongs_id: 'G3070 (Ludia)'
  },
  {
    word: 'Dorcas',
    modern_meaning: 'Greek: Dorkas (Aramaic: Tabitha), meaning "Gazelle / Roe". Benevolent disciple at Joppa full of good works and almsdeeds, whom Peter raised from the dead.',
    kjv_context: 'Acts 9:36-40',
    strongs_id: 'G1393 (Dorkas)'
  },
  {
    word: 'Mount Sinai',
    modern_meaning: 'Sacred mountain in the wilderness of the Sinai peninsula where God gave the Law to Moses with thunder, lightning, and the sound of the trumpet.',
    kjv_context: 'Exodus 19:11; Exodus 20:1',
    strongs_id: 'H2022 + H5514'
  },
  {
    word: 'Mount of Olives',
    modern_meaning: 'Two-mile ridge east of Jerusalem overlooking the Temple Mount, site of Jesus\' weeping over the city, the Olivet Discourse, and His glorious Ascension.',
    kjv_context: 'Matthew 24:3; Luke 22:39; Acts 1:11-12',
    strongs_id: 'G3735 + G1636'
  },
  {
    word: 'Mount Carmel',
    modern_meaning: 'Hebrew: Karmel, meaning "Garden land / Fruitful orchard". Promontory mountain near the Mediterranean where Elijah confronted the 450 prophets of Baal with fire from heaven.',
    kjv_context: '1 Kings 18:19; 1 Kings 18:38',
    strongs_id: 'H3760 (Karmel)'
  },
  {
    word: 'Mount Hermon',
    modern_meaning: 'Hebrew: Chermon, meaning "Sacred mountain / Sanctuary". Snow-capped northern mountain range of the Anti-Lebanon, source of the Jordan River and traditional site of Christ\'s Transfiguration.',
    kjv_context: 'Psalm 133:3; Matthew 17:1',
    strongs_id: 'H2768 (Chermon)'
  }
];

const insert = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id
`);

for (const entry of BATCH_2_NAMES) {
  insert.run(entry);
}

const total = db.prepare('SELECT count(*) as c FROM dictionary').get().c;
console.log('Batch 2 seeded! New Total Dictionary Count:', total);
