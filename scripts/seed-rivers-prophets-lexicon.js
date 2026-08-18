const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to database at:', dbPath);
const db = new Database(dbPath);

const RIVERS_PROPHETS_LEXICON = [
  // =========================================================================
  // 1. BIBLICAL RIVERS, BROOKS & SACRED WATERS
  // =========================================================================
  {
    word: 'Abana',
    modern_meaning: 'Hebrew "Amanah" / "Stony / Constant": A principal river of Damascus (modern Barada River) flowing from the Anti-Lebanon mountains through the city, famed for its clear, cold mountain waters. Naaman the Syrian general protested: "Are not Abana and Pharpar, rivers of Damascus, better than all the waters of Israel?"',
    kjv_context: '2 Kings 5:12',
    strongs_id: 'H71 (Abanah)'
  },
  {
    word: 'Pharpar',
    modern_meaning: 'Hebrew "Parpar" / "Swift / Rapid": The second famous river of Damascus (modern Nahr al-Awaj) flowing from the southern slopes of Mount Hermon through the fertile Ghouta plains. Naaman compared it favorably to the turbid waters of the Jordan River.',
    kjv_context: '2 Kings 5:12',
    strongs_id: 'H6554 (Parpar)'
  },
  {
    word: 'Gihon',
    modern_meaning: 'Hebrew: "Bursting Forth / Gushing". 1) The second river of the Garden of Eden compassing the land of Ethiopia (Cush). 2) The principal perennial freshwater spring outside the walls of Jerusalem (Kidron Valley) where Solomon was anointed king by Zadok and Nathan, later diverted by King Hezekiah through his rock tunnel into the Pool of Siloam.',
    kjv_context: 'Genesis 2:13; 1 Kings 1:33, 38, 45; 2 Chronicles 32:30; 33:14',
    strongs_id: 'H1521 (Gichon)'
  },
  {
    word: 'Pison',
    modern_meaning: 'Hebrew: "Full-flowing / Dispersive". The first of the four rivers issuing out of the Garden of Eden, which compassed the entire land of Havilah where there is pure gold, aromatic bdellium gum, and the onyx stone.',
    kjv_context: 'Genesis 2:11',
    strongs_id: 'H6376 (Pishon)'
  },
  {
    word: 'Hiddekel',
    modern_meaning: 'Hebrew: "Rapid / Darting". Ancient biblical and Akkadian name for the Tigris River, the third river flowing eastward from Eden toward Assyria. Daniel received his vision of the glorious linen-clothed heavenly messenger while standing beside the great river Hiddekel.',
    kjv_context: 'Genesis 2:14; Daniel 10:4',
    strongs_id: 'H2313 (Chiddeqel)'
  },
  {
    word: 'Ulai',
    modern_meaning: 'Hebrew: "Pure Water". A major river/canal (the ancient Eulaeus, modern Karun/Karkheh River) near the royal citadel palace of Shushan (Susa) in Elam/Persia, beside which the prophet Daniel stood when he saw the prophetic vision of the two-horned ram and rough goat.',
    kjv_context: 'Daniel 8:2, 16',
    strongs_id: 'H195 (Ulay)'
  },
  {
    word: 'Besor',
    modern_meaning: 'Hebrew: "Glad Tidings / Cool Brook". A seasonal torrent ravine in the Negev south of Ziklag where 200 of David\'s exhausted warriors remained behind to guard the baggage while 400 pursued and defeated the Amalekite raiders. David established the timeless statute: "as his part is that goeth down to the battle, so shall his part be that tarrieth by the stuff: they shall part alike."',
    kjv_context: '1 Samuel 30:9, 10, 21',
    strongs_id: 'H1308 (Besor)'
  },
  {
    word: 'Eshcol',
    modern_meaning: 'Hebrew: "Cluster of Grapes". A fertile valley and brook near Hebron where the twelve Hebrew spies cut down a single vine branch bearing a cluster of grapes so enormous that two men had to carry it suspended between them upon a staff, along with pomegranates and figs.',
    kjv_context: 'Numbers 13:23, 24; Numbers 32:9; Deuteronomy 1:24',
    strongs_id: 'H812 (Eshkol)'
  },
  {
    word: 'Sorek',
    modern_meaning: 'Hebrew: "Choice Vine / Red Grapes". A picturesque valley winding from the hills of Judah down toward the Mediterranean Philistine coastal plain; the homeland of Delilah where Samson fell in love with her and was enticed to reveal the secret of his Nazarite strength.',
    kjv_context: 'Judges 16:4',
    strongs_id: 'H8305 (Soreq)'
  },
  {
    word: 'Zered',
    modern_meaning: 'Hebrew: "Luxuriant Growth / Willow Brook". A river valley (modern Wadi al-Hasa) flowing into the southern end of the Dead Sea, marking the southern border of Moab and the exact boundary where Israel\'s 38-year punitive wandering in the wilderness came to a close.',
    kjv_context: 'Numbers 21:12; Deuteronomy 2:13, 14',
    strongs_id: 'H2218 (Zered)'
  },
  {
    word: 'Cedron',
    modern_meaning: 'Greek/Hebrew form of "Kidron" ("Turbid / Dark Stream"): The deep valley and seasonal brook ravine immediately east of Jerusalem separating the Temple Mount from the Mount of Olives. King David crossed weeping when fleeing Absalom, and Jesus crossed with His disciples on the night He was betrayed to enter the Garden of Gethsemane.',
    kjv_context: 'John 18:1; 2 Samuel 15:23; 1 Kings 15:13; 2 Kings 23:4, 6, 12',
    strongs_id: 'G2748 (Kedron) / H6939 (Qidron)'
  },
  {
    word: 'brook Cedron',
    modern_meaning: 'The winter brook flowing through the Kidron Valley east of Jerusalem. Crossed by Jesus and His disciples after the Last Supper on their way to Gethsemane.',
    kjv_context: 'John 18:1; 2 Kings 23:6',
    strongs_id: 'G2748 (Kedron) / H6939 (Qidron)'
  },
  {
    word: 'pool of Siloam',
    modern_meaning: 'Greek "Siloam" from Hebrew "Shiloach" ("Sent"): A freshwater rock-cut pool on the southern slope of Jerusalem fed by the Gihon Spring via King Hezekiah\'s 1,750-foot underground tunnel. Jesus anointed a blind man\'s eyes with clay and commanded: "Go, wash in the pool of Siloam, (which is by interpretation, Sent.) He went his way therefore, and washed, and came seeing."',
    kjv_context: 'John 9:7, 11; Luke 13:4; Nehemiah 3:15; Isaiah 8:6',
    strongs_id: 'G4611 (Siloam) / H7975 (Shiloach)'
  },
  {
    word: 'pool of Bethesda',
    modern_meaning: 'Aramaic: "House of Mercy / House of Grace". A reservoir near the Sheep Gate in northeast Jerusalem surrounded by five covered colonnades (porches) where a multitude of blind, lame, and paralyzed people waited for the stirring of the waters. Here Jesus miraculously commanded an invalid of 38 years: "Rise, take up thy bed, and walk."',
    kjv_context: 'John 5:2-9',
    strongs_id: 'G964 (Bethesda)'
  },

  // =========================================================================
  // 2. PROPHETIC, PRIESTLY & SPIRITUAL ROLES & TITLES
  // =========================================================================
  {
    word: 'prophet',
    modern_meaning: 'Hebrew "nabi" / Greek "prophetes": An inspired, divinely called spokesperson, forthteller, and seer who proclaims God\'s authoritative truth, exposes sin, calls for repentance, and reveals future events under the guidance of the Holy Spirit.',
    kjv_context: 'Deuteronomy 18:18; 1 Samuel 3:20; Matthew 13:57; Luke 24:19; 2 Peter 1:21',
    strongs_id: 'H5030 (nabi) / G4396 (prophetes)'
  },
  {
    word: 'prophetess',
    modern_meaning: 'Hebrew "nebiah" / Greek "prophetis": A woman endowed with the prophetic gift to proclaim God\'s inspired Word and counsel His people. Biblical examples include Miriam (Moses\' sister), Deborah (judge of Israel), Huldah (consulted by Josiah), Noadiah, and Anna (who rejoiced at infant Jesus in the Temple).',
    kjv_context: 'Exodus 15:20; Judges 4:4; 2 Kings 22:14; Luke 2:36; Acts 21:9',
    strongs_id: 'H5031 (nebiah) / G4398 (prophetis)'
  },
  {
    word: 'priest',
    modern_meaning: 'Hebrew "kohen" / Greek "hiereus": An ordained minister and consecrated mediator representing man before God, offering blood sacrifices, incense, and prayers for atonement and blessing. Under the New Covenant, Jesus Christ is our Great High Priest, and all believers constitute a "royal priesthood."',
    kjv_context: 'Exodus 28:1; Leviticus 1:5; Hebrews 4:14-16; 1 Peter 2:9; Revelation 1:6',
    strongs_id: 'H3548 (kohen) / G2409 (hiereus)'
  },
  {
    word: 'Levite',
    modern_meaning: 'A member of the Hebrew tribe of Levi, chosen and set apart by God in place of all firstborn males to assist Aaron\'s sons in the sacred duties, music, gatekeeping, transport, and maintenance of the Tabernacle and Temple, receiving no territorial land inheritance except 48 dedicated cities and tithes.',
    kjv_context: 'Numbers 3:12; Numbers 18:21; Deuteronomy 10:8-9; Luke 10:32; Acts 4:36',
    strongs_id: 'H3881 (Levi) / G3019 (Leuites)'
  },
  {
    word: 'disciple',
    modern_meaning: 'Greek "mathetes": A dedicated learner, student, apprentice, and pupil who commits to follow, obey, and replicate the teachings, character, and life of their Master teacher.',
    kjv_context: 'Matthew 10:1; Matthew 28:19; Luke 14:26-27; John 8:31; Acts 11:26',
    strongs_id: 'G3101 (mathetes)'
  },
  {
    word: 'elder',
    modern_meaning: 'Hebrew "zaqen" / Greek "presbuteros": A mature, respected leader, overseer, and shepherd in the Old Testament community, Jewish synagogue council, or New Testament local church responsible for spiritual governance, teaching, prayer, and pastoral care.',
    kjv_context: 'Exodus 3:16; Acts 14:23; Acts 20:17; 1 Timothy 5:17; 1 Peter 5:1-3',
    strongs_id: 'H2205 (zaqen) / G4245 (presbuteros)'
  },
  {
    word: 'pastor',
    modern_meaning: 'Latin/Greek "poimen": A shepherd. One of the ministry gifts given by the ascended Christ to shepherd, feed with sound biblical truth, guide, comfort, and protect the spiritual flock of God.',
    kjv_context: 'Ephesians 4:11; Jeremiah 3:15; Jeremiah 23:1-4',
    strongs_id: 'G4166 (poimen) / H7462 (raah)'
  },
  {
    word: 'teacher',
    modern_meaning: 'Greek "didaskalos": An instructor gifted by the Holy Spirit to clearly expound, analyze, interpret, and apply the Scriptures to ground believers in sound doctrine.',
    kjv_context: 'Acts 13:1; 1 Corinthians 12:28; Ephesians 4:11; 2 Timothy 1:11; James 3:1',
    strongs_id: 'G1320 (didaskalos)'
  },
  {
    word: 'rabbi',
    modern_meaning: 'Hebrew/Aramaic: "My Master / My Great One". An honorable title of deep respect given by Jews to authoritative teachers and doctors of the Mosaic Law. Jesus was frequently addressed as Rabbi by His disciples and seekers.',
    kjv_context: 'Matthew 23:7-8; Mark 9:5; John 1:38, 49; John 3:2; John 6:25',
    strongs_id: 'G4461 (rhabbi)'
  },
  {
    word: 'rabboni',
    modern_meaning: 'Aramaic: "My Great Master / Supreme Lord". An intensified, profoundly personal and affectionate title of reverence used by Bartimaeus when asking for his sight, and by Mary Magdalene when she recognized the risen Jesus outside the empty tomb.',
    kjv_context: 'John 20:16; Mark 10:51',
    strongs_id: 'G4462 (rhabboni)'
  },
  {
    word: 'wise men',
    modern_meaning: 'Greek "magoi" (Magi): Scholarly eastern astronomers, philosophers, and counselors from Persia, Media, or Babylon who studied celestial signs, observed the miraculous Star of Bethlehem, traveled west to Judea, and presented the young King Jesus with gold, frankincense, and myrrh.',
    kjv_context: 'Matthew 2:1-12; Daniel 2:12, 27',
    strongs_id: 'G3097 (magos) / H2445 (chakim)'
  },
  {
    word: 'ruler of the synagogue',
    modern_meaning: 'Greek "archisunagogos": The elected Jewish lay official responsible for supervising the practical affairs, worship schedule, order, and selection of public Scripture readers and speakers in a local synagogue (such as Jairus in Galilee or Crispus and Sosthenes in Corinth).',
    kjv_context: 'Mark 5:22, 35; Luke 8:49; Luke 13:14; Acts 13:15; Acts 18:8, 17',
    strongs_id: 'G752 (archisunagogos)'
  },
  {
    word: 'counsellor',
    modern_meaning: 'Hebrew "yoets" / Greek "bouleutes": A wise advisor or statesman offering strategic guidance to monarchs and judges. Also a prophetic title of the Messiah: "His name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace."',
    kjv_context: 'Isaiah 9:6; Proverbs 11:14; Mark 15:43; Luke 23:50',
    strongs_id: 'H3289 (yaats) / G1010 (bouleutes)'
  },
  {
    word: 'Herodians',
    modern_meaning: 'A influential Jewish political-religious faction committed to supporting the dynasty of King Herod and cooperating with Roman imperial dominion. Although normally ideological rivals of the Pharisees, they united with them in plotting to trap and kill Jesus.',
    kjv_context: 'Matthew 22:16; Mark 3:6; Mark 12:13',
    strongs_id: 'G2264 (Herodianos)'
  },
  {
    word: 'magistrate',
    modern_meaning: 'Greek "archon" / "strategos": A Roman provincial municipal judge or city authority possessing legal power to hear civil charges, administer public floggings, cast into prison, and enforce civic peace (such as the magistrates in Philippi who imprisoned Paul and Silas).',
    kjv_context: 'Luke 12:58; Acts 16:20, 22, 35, 38',
    strongs_id: 'G758 (archon) / G4755 (strategos)'
  },

  // =========================================================================
  // 3. HISTORIC OLD & NEW TESTAMENT PLACES & FIGURES
  // =========================================================================
  {
    word: 'Rimmon',
    modern_meaning: '1) An ancient Syrian deity of storm, thunder, and rain worshiped in Damascus (Hadad-Rimmon), where Naaman sought God\'s pardon for having to accompany his infirm master the Syrian king to bow in the house of Rimmon. 2) A town and high rock of refuge for 600 Benjamites in the tribal territory of Benjamin.',
    kjv_context: '2 Kings 5:18; Judges 20:45; Joshua 15:32; Zechariah 14:10',
    strongs_id: 'H7417 (Rimmon)'
  },
  {
    word: 'Rezin',
    modern_meaning: 'Hebrew: "Delight / Firm". The last king of ancient Syria (Aram-Damascus) who ruled in Damascus. He formed a military alliance with Pekah king of northern Israel against King Ahaz of Judah in the Syro-Ephraimite War, prompting Ahaz to seek the intervention of Tiglath-pileser III of Assyria, who captured Damascus and slew Rezin.',
    kjv_context: '2 Kings 15:37; 2 Kings 16:5-9; Isaiah 7:1, 4, 8; Isaiah 8:6; 9:11',
    strongs_id: 'H7526 (Retsin)'
  },
  {
    word: 'Haran',
    modern_meaning: 'Hebrew: "Parched / Crossroads". An ancient major commercial trading city on the Balikh River in upper northwest Mesopotamia (modern Turkey) where Terah settled with Abram and died, and where Abram lived until called by God at age 75 to journey into Canaan.',
    kjv_context: 'Genesis 11:31-32; Genesis 12:4-5; Genesis 27:43; Acts 7:2, 4',
    strongs_id: 'H2771 (Charan) / G5488 (Charran)'
  },
  {
    word: 'Ur',
    modern_meaning: 'Hebrew: "Flame / Light". "Ur of the Chaldees" — a prominent, wealthy ancient Sumerian metropolis near the mouth of the Euphrates River famed for its ziggurat and moon-god worship, out of which God called Abraham by faith to leave his homeland and family.',
    kjv_context: 'Genesis 11:28, 31; Genesis 15:7; Nehemiah 9:7',
    strongs_id: 'H218 (Ur)'
  },
  {
    word: 'Succoth',
    modern_meaning: 'Hebrew: "Booths / Temporary Shelters". 1) A location east of the Jordan River near the Jabbok where Jacob built a house for himself and woven booths for his cattle upon returning from Padan-aram. 2) The very first encampment site of the children of Israel after departing from Rameses in Egypt during the Exodus.',
    kjv_context: 'Genesis 33:17; Exodus 12:37; Exodus 13:20; Joshua 13:27; Judges 8:5',
    strongs_id: 'H5523 (Sukkot)'
  },
  {
    word: 'Mahanaim',
    modern_meaning: 'Hebrew: "Two Camps / Two Hosts". A sacred historic town east of the Jordan River near the Jabbok gorge where Jacob met a host of God\'s angels before reuniting with Esau. Later became a Levitical city of refuge, the capital of Saul\'s son Ish-bosheth, and David\'s royal refuge during Absalom\'s rebellion.',
    kjv_context: 'Genesis 32:2; Joshua 21:38; 2 Samuel 2:8; 2 Samuel 17:24, 27; 1 Kings 2:8',
    strongs_id: 'H4266 (Machanayim)'
  },
  {
    word: 'Zidon',
    modern_meaning: 'Hebrew "Tsidon" / Greek "Sidon" ("Fishery / Hunting"): An illustrious ancient Phoenician coastal metropolis north of Tyre, celebrated for maritime trade, purple dyeing, glassware, and cedar commerce. Condemned by prophets for idolatrous influence; visited by Jesus in the coasts of Tyre and Sidon.',
    kjv_context: 'Genesis 10:15, 19; Joshua 11:8; Judges 1:31; Matthew 11:21-22; Mark 7:24, 31; Acts 27:3',
    strongs_id: 'H6721 (Tsidon) / G4605 (Sidon)'
  },
  {
    word: 'Chorazin',
    modern_meaning: 'A Galilean town located about two miles north of Capernaum overlooking the Sea of Galilee. Along with Bethsaida and Capernaum, it was severely upbraided by Jesus because its inhabitants remained unrepentant despite witnessing many of His mightiest miracles.',
    kjv_context: 'Matthew 11:21; Luke 10:13',
    strongs_id: 'G5523 (Chorazin)'
  },
  {
    word: 'Nain',
    modern_meaning: 'Hebrew/Greek: "Pleasant / Green Pasture". A small village in lower Galilee at the foot of Mount Moreh where Jesus, moved with deep compassion upon encountering a funeral procession, raised a poor widow\'s only son from the dead on his bier.',
    kjv_context: 'Luke 7:11-17',
    strongs_id: 'G3484 (Nain)'
  },
  {
    word: 'Bethphage',
    modern_meaning: 'Aramaic: "House of Unripe Figs". A small village situated on the eastern slope of the Mount of Olives near Bethany along the road to Jerusalem, from which Jesus sent two disciples to fetch the tied donkey and colt for His triumphal Palm Sunday entry.',
    kjv_context: 'Matthew 21:1; Mark 11:1; Luke 19:29',
    strongs_id: 'G967 (Bethphage)'
  },
  {
    word: 'Aceldama',
    modern_meaning: 'Aramaic "Chaqel Dema" ("Field of Blood"): A plot of land in the Hinnom Valley south of Jerusalem purchased by the chief priests with the thirty pieces of silver returned by Judas Iscariot after his betrayal of Christ, designated as a cemetery for burying strangers.',
    kjv_context: 'Acts 1:19; Matthew 27:7-8',
    strongs_id: 'G184 (Akeldama)'
  },
  {
    word: 'Gabbatha',
    modern_meaning: 'Aramaic: "The Pavement / Raised Platform" (Greek "Lithostrotos"): The elevated, ornate tessellated stone mosaic platform outside the Roman Praetorium in Jerusalem where Pontius Pilate sat upon the official judgment seat (bema) when passing formal sentence on Jesus.',
    kjv_context: 'John 19:13',
    strongs_id: 'G1042 (Gabbatha)'
  },
  {
    word: 'Praetorium',
    modern_meaning: 'Latin: The official residence, palace headquarters, and military judgment hall of a Roman provincial governor (procurator) such as Pontius Pilate in Jerusalem (Herod\'s Palace or Antonia Fortress) and Felix/Festus in Caesarea.',
    kjv_context: 'Mark 15:16; Matthew 27:27; John 18:28, 33; John 19:9; Acts 23:35; Philippians 1:13',
    strongs_id: 'G4232 (praitôrion)'
  },
  {
    word: 'Areopagus',
    modern_meaning: 'Greek "Areios Pagos" ("Hill of Ares / Mars\' Hill"): A prominent rocky limestone hill northwest of the Acropolis in Athens, which served as the meeting place of the supreme judicial council of Athens. Here Paul delivered his famous sermon to Greek Epicurean and Stoic philosophers regarding the "UNKNOWN GOD."',
    kjv_context: 'Acts 17:19, 22, 34',
    strongs_id: 'G697 (Areios Pagos)'
  },
  {
    word: "Mars' hill",
    modern_meaning: 'The English translation of "Areopagus" — the rocky hill in Athens where the Athenian council met and where the Apostle Paul proclaimed the Creator God who made the world and all things therein.',
    kjv_context: 'Acts 17:22',
    strongs_id: 'G697 (Areios Pagos)'
  },
  {
    word: 'Mount Horeb',
    modern_meaning: 'Hebrew "Choreb" ("Desolate / Wasteland"): The sacred "Mountain of God" in the Sinai peninsula where Moses encountered the burning bush, struck the rock to bring forth water, and where the prophet Elijah fled from Jezebel and heard the "still small voice" of God in a cave.',
    kjv_context: 'Exodus 3:1; Exodus 17:6; Exodus 33:6; 1 Kings 19:8; Malachi 4:4',
    strongs_id: 'H2722 (Choreb)'
  },
  {
    word: 'Mount Zion',
    modern_meaning: 'Hebrew "Har Tsiyyon": The ancient eastern hill of Jerusalem conquered by King David, where the Ark of the Covenant was brought and where God\'s presence dwelt. In prophetic and New Testament scripture, Mount Zion represents the City of the Living God, the heavenly Jerusalem, and the eternal spiritual kingdom of Christ.',
    kjv_context: '2 Samuel 5:7; Psalm 48:2; Psalm 125:1; Isaiah 2:3; Hebrews 12:22; Revelation 14:1',
    strongs_id: 'H6726 (Tsiyyon) / G4622 (Sion)'
  },
  {
    word: 'valley of Hinnom',
    modern_meaning: 'Hebrew "Ge Hinnom" (Greek "Gehenna"): A deep, narrow gorge south and west of Jerusalem where idolatrous Israelites burned their children as human sacrifices to Molech in Tophet. Defiled by King Josiah, it became Jerusalem\'s burning refuse dump and the vivid archetype of eternal hellfire and final divine judgment.',
    kjv_context: 'Joshua 15:8; 2 Kings 23:10; 2 Chronicles 28:3; Jeremiah 7:31-32; Matthew 5:22, 29; Mark 9:43',
    strongs_id: 'H1516 + H2011 (Ge Hinnom) / G1067 (Geenna)'
  },
  {
    word: "potter's field",
    modern_meaning: 'A clay-dug field in the Hinnom Valley south of Jerusalem bought by the chief priests using Judas Iscariot\'s thirty returned pieces of silver to serve as a public burial ground for destitute travelers and strangers, fulfilling Zechariah\'s prophecy.',
    kjv_context: 'Matthew 27:7, 10; Zechariah 11:12-13',
    strongs_id: 'G68 + G2763 (agros kerameos)'
  },
  {
    word: 'table of shewbread',
    modern_meaning: 'A sacred table crafted of acacia wood and overlaid with pure gold positioned on the north side of the Tabernacle/Temple Holy Place, holding twelve freshly baked loaves of consecrated bread ("bread of the Presence") arranged in two rows of six, renewed every Sabbath to symbolize God\'s perpetual communion and covenant provision for the twelve tribes.',
    kjv_context: 'Exodus 25:23-30; Leviticus 24:5-9; Numbers 4:7; Hebrews 9:2',
    strongs_id: 'H7979 + H3899 (Shulchan Lechem Panim)'
  },
  {
    word: 'golden candlestick',
    modern_meaning: 'Hebrew "Menorah": A pure beaten solid-gold lampstand with a central stem and six curving branches (seven lamps in total) fueled by pure beaten olive oil, kept continually trimmed and burning by the priests to illuminate the Holy Place in the Tabernacle and Temple. In Revelation, seven golden candlesticks represent the seven churches.',
    kjv_context: 'Exodus 25:31-40; Leviticus 24:4; Zechariah 4:2; Revelation 1:12, 20; 2:1',
    strongs_id: 'H4501 (menorah) / G3087 (luchnia)'
  }
];

console.log(`Starting insertion of ${RIVERS_PROPHETS_LEXICON.length} biblical rivers, titles & places...`);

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

const updatedCount = insertMany(RIVERS_PROPHETS_LEXICON);
console.log(`Successfully seeded ${updatedCount} entries.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`GRAND TOTAL DICTIONARY ENTRIES: ${totalCount}`);
console.log(`=======================================================`);
