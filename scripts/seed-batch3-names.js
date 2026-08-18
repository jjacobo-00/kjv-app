const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

const BATCH_3_NAMES = [
  { word: 'Lamech', modern_meaning: 'Hebrew: Lemekh, meaning "Powerful / Despairing". Father of Noah who prophesied of the comfort Noah would bring.', kjv_context: 'Genesis 5:28-29', strongs_id: 'H3929 (Lemekh)' },
  { word: 'Terah', modern_meaning: 'Hebrew: Terach, meaning "Delay / Wanderer / Wild goat". Father of Abraham who journeyed from Ur to Haran.', kjv_context: 'Genesis 11:26-32', strongs_id: 'H8646 (Terach)' },
  { word: 'Keturah', modern_meaning: 'Hebrew: Qeturah, meaning "Incense / Fragrance". Second wife of Abraham after Sarah\'s death, who bore Zimran, Jokshan, Medan, Midian, Ishbak, and Shuah.', kjv_context: 'Genesis 25:1', strongs_id: 'H6989 (Qeturah)' },
  { word: 'Dinah', modern_meaning: 'Hebrew: Dinah, meaning "Judged / Vindicated". Daughter of Jacob and Leah.', kjv_context: 'Genesis 30:21; Genesis 34:1', strongs_id: 'H1783 (Dinah)' },
  { word: 'Tamar', modern_meaning: 'Hebrew: Tamar, meaning "Palm tree / Graceful". Daughter-in-law of Judah and mother of Pharez and Zarah in the Messianic genealogy.', kjv_context: 'Genesis 38:6; Matthew 1:3', strongs_id: 'H8559 (Tamar)' },
  { word: 'Pharez', modern_meaning: 'Hebrew: Peretz, meaning "Breach / Breaking forth". Son of Judah and Tamar, ancestral head of the royal line of David.', kjv_context: 'Genesis 38:29; Ruth 4:18', strongs_id: 'H6557 (Perets)' },
  { word: 'Eleazar', modern_meaning: 'Hebrew: El\'azar, meaning "God has helped". Third son of Aaron who succeeded him as High Priest upon Mount Hor.', kjv_context: 'Exodus 6:23; Numbers 20:26-28', strongs_id: 'H499 (Elazar)' },
  { word: 'Ithamar', modern_meaning: 'Hebrew: Itamar, meaning "Island of palms". Youngest son of Aaron, superintendent of the Tabernacle\'s construction and Levites.', kjv_context: 'Exodus 28:1; Exodus 38:21', strongs_id: 'H385 (Ithamar)' },
  { word: 'Nadab', modern_meaning: 'Hebrew: Nadav, meaning "Generous / Willing". Eldest son of Aaron who offered strange fire before the LORD and perished.', kjv_context: 'Leviticus 10:1-2', strongs_id: 'H5070 (Nadav)' },
  { word: 'Abihu', modern_meaning: 'Hebrew: Avihu, meaning "He is my Father". Second son of Aaron who offered unauthorized fire before the sanctuary and was consumed.', kjv_context: 'Leviticus 10:1-2', strongs_id: 'H30 (Abihu)' },
  { word: 'Korah', modern_meaning: 'Hebrew: Qorach, meaning "Baldness / Ice". Levite cousin of Moses who led a rebellion against Moses and Aaron, swallowed up when the earth opened.', kjv_context: 'Numbers 16:1; Jude 1:11', strongs_id: 'H7141 (Qorach)' },
  { word: 'Sihon', modern_meaning: 'Hebrew: Sichon, meaning "Tempestuous / Warrior". Amorite king of Heshbon who refused Israel peaceful passage and was defeated.', kjv_context: 'Numbers 21:21; Psalm 136:19', strongs_id: 'H5511 (Sichon)' },
  { word: 'Og', modern_meaning: 'Hebrew: Og, meaning "Giant / Furrowed". Giant Amorite king of Bashan whose iron bedstead was nine cubits long, defeated by Moses at Edrei.', kjv_context: 'Numbers 21:33; Deuteronomy 3:11', strongs_id: 'H5747 (Og)' },
  { word: 'Sisera', modern_meaning: 'Canaanite general of king Jabin\'s army with 900 iron chariots, defeated at the river Kishon and slain by Jael.', kjv_context: 'Judges 4:2; Judges 5:20', strongs_id: 'H5516 (Sisera)' },
  { word: 'Abimelech', modern_meaning: 'Hebrew: Avimelekh, meaning "My father is king". Rebellious son of Gideon who slew his 70 brothers to make himself king of Shechem.', kjv_context: 'Judges 9:1; Judges 9:53', strongs_id: 'H40 (Abimelekh)' },
  { word: 'Abner', modern_meaning: 'Hebrew: Avner, meaning "Father of light". Cousin of King Saul and commander-in-chief of Israel\'s military forces.', kjv_context: '1 Samuel 14:50; 2 Samuel 3:27', strongs_id: 'H74 (Abner)' },
  { word: 'Abishai', modern_meaning: 'Hebrew: Avishay, meaning "Father of a gift". Valiant nephew of David and brother of Joab who slew 300 Philistines in single combat.', kjv_context: '1 Samuel 26:6; 2 Samuel 23:18', strongs_id: 'H52 (Abishay)' },
  { word: 'Hiram', modern_meaning: 'Phoenician: Meaning "Noble / Exalted brother". King of Tyre who supplied cedar timber, gold, and craftsmen for David and Solomon\'s Temple.', kjv_context: '2 Samuel 5:11; 1 Kings 5:1', strongs_id: 'H2438 (Chiram)' },
  { word: 'Queen of Sheba', modern_meaning: 'Arabian / Ethiopian monarch who traveled to Jerusalem with camels bearing spices, gold, and precious stones to test Solomon\'s wisdom.', kjv_context: '1 Kings 10:1; Matthew 12:42', strongs_id: 'H4436 + H7614' },
  { word: 'Athaliah', modern_meaning: 'Hebrew: Atalyahu, meaning "Afflicted / Crowned of the LORD". Idolatrous daughter of Ahab and Jezebel who usurped the throne of Judah and attempted to destroy the royal seed.', kjv_context: '2 Kings 11:1-3', strongs_id: 'H6271 (Athalyahu)' },
  { word: 'Joash', modern_meaning: 'Hebrew: Yo\'ash, meaning "The LORD has bestowed". Boy-king hidden in the Temple by Jehoiada, who repaired the house of the LORD.', kjv_context: '2 Kings 11:2; 2 Kings 12:1', strongs_id: 'H3101 (Yoash)' },
  { word: 'Jehoiada', modern_meaning: 'Hebrew: Yehoyada, meaning "The LORD knows". Godly High Priest who hid young Joash, overthrew Athaliah, and restored temple worship.', kjv_context: '2 Kings 11:4; 2 Chronicles 24:15-16', strongs_id: 'H3077 (Yehoyada)' },
  { word: 'Sennacherib', modern_meaning: 'Assyrian: Sin-ahhe-eriba, meaning "Sin (moon god) has replaced brothers". Assyrian emperor who invaded Judah, whose army of 185,000 was slain by the Angel of the LORD in one night.', kjv_context: '2 Kings 18:13; 2 Kings 19:35', strongs_id: 'H5576 (Sancherib)' },
  { word: 'Belshazzar', modern_meaning: 'Babylonian: Bel-sar-usur, meaning "Bel protect the king". Co-regent of Babylon who held a blasphemous feast using sacred temple vessels and saw the handwriting on the wall (Mene, Mene, Tekel, Upharsin).', kjv_context: 'Daniel 5:1; Daniel 5:30', strongs_id: 'H1113 / H1112 (Belshatstsar)' },
  { word: 'Darius', modern_meaning: 'Persian: Daryawush, meaning "He who holds firm the good". Persian king who cast Daniel into the lions\' den and subsequently proclaimed the God of Daniel throughout the empire.', kjv_context: 'Daniel 6:1; Daniel 6:26', strongs_id: 'H1868 (Daryawesh)' },
  { word: 'Artaxerxes', modern_meaning: 'Persian: Artakhshathra, meaning "Great warrior / King of justice". Persian monarch who commissioned Ezra the scribe and Nehemiah to rebuild Jerusalem.', kjv_context: 'Ezra 7:1; Nehemiah 2:1', strongs_id: 'H783 (Artachshashta)' },
  { word: 'Ahasuerus', modern_meaning: 'Persian: Khshayarsha (Greek: Xerxes). Emperor of Persia ruling from India to Ethiopia (127 provinces) who took Esther as Queen.', kjv_context: 'Esther 1:1; Esther 2:17', strongs_id: 'H325 (Achashverosh)' },
  { word: 'Haman', modern_meaning: 'Persian: Meaning "Magnificent / Celebrated". Agagite prime minister of Persia who plotted the extermination of the Jewish people and was hanged on the gallows he built for Mordecai.', kjv_context: 'Esther 3:1; Esther 7:10', strongs_id: 'H2001 (Haman)' },
  { word: 'Shadrach', modern_meaning: 'Babylonian name given to Hananiah ("The LORD is gracious"), meaning "Command of the moon god", who survived Nebuchadnezzar\'s fiery furnace.', kjv_context: 'Daniel 1:7; Daniel 3:16-25', strongs_id: 'H7714 (Shadrach)' },
  { word: 'Meshach', modern_meaning: 'Babylonian name given to Mishael ("Who is like God?"), meaning "Guest of the king", delivered from the seven-times-heated furnace by the Son of God.', kjv_context: 'Daniel 1:7; Daniel 3:25', strongs_id: 'H4335 (Meshach)' },
  { word: 'Abednego', modern_meaning: 'Babylonian name given to Azariah ("The LORD has helped"), meaning "Servant of Nego (shining light)", preserved unharmed in the fiery furnace.', kjv_context: 'Daniel 1:7; Daniel 3:25', strongs_id: 'H5664 (Abed-Nego)' },
  { word: 'Baruch', modern_meaning: 'Hebrew: Barukh, meaning "Blessed". Devout scribe, disciple, and companion of the prophet Jeremiah who penned the prophetic scroll.', kjv_context: 'Jeremiah 36:4; Jeremiah 45:1', strongs_id: 'H1263 (Barukh)' },
  { word: 'Anna', modern_meaning: 'Greek / Hebrew: Channah, meaning "Grace / Favor". 84-year-old prophetess of the tribe of Asher who departed not from the Temple with fastings and prayers, recognizing infant Jesus as the Redeemer.', kjv_context: 'Luke 2:36-38', strongs_id: 'G451 (Anna)' },
  { word: 'Mark', modern_meaning: 'Latin: Marcus (also John Mark). Nephew of Barnabas, co-worker of Paul and Peter, and author of the Second Gospel.', kjv_context: 'Acts 12:12; 2 Timothy 4:11; 1 Peter 5:13', strongs_id: 'G3138 (Markos)' },
  { word: 'Matthias', modern_meaning: 'Greek: Maththias, meaning "Gift of the LORD". Disciple chosen by prayer and lot to replace Judas Iscariot as one of the Twelve Apostles.', kjv_context: 'Acts 1:26', strongs_id: 'G3159 (Matthias)' },
  { word: 'Joseph of Arimathaea', modern_meaning: 'Wealthy member of the Sanhedrin and secret disciple who boldly begged Pilate for the body of Jesus and buried Him in his own new rock-hewn tomb.', kjv_context: 'Matthew 27:57-60; John 19:38', strongs_id: 'G2501 + G707' },
  { word: 'Caiaphas', modern_meaning: 'Jewish High Priest who presided over the illegal Sanhedrin trial of Jesus and prophesied that one man should die for the people.', kjv_context: 'Matthew 26:3; John 11:49-50', strongs_id: 'G2533 (Kaiaphas)' },
  { word: 'Annas', modern_meaning: 'Influential former High Priest and father-in-law of Caiaphas who initially interrogated Jesus after His arrest in Gethsemane.', kjv_context: 'Luke 3:2; John 18:13', strongs_id: 'G452 (Annas)' },
  { word: 'Herod', modern_meaning: 'Dynastic title of Idumean rulers of Judea under Rome, including Herod the Great (slayer of the Bethlehem infants) and Herod Antipas (who beheaded John the Baptist).', kjv_context: 'Matthew 2:1; Luke 23:7-11', strongs_id: 'G2264 (Herodes)' },
  { word: 'Caesar Augustus', modern_meaning: 'The first Emperor of Rome (Octavian) who ordered the worldwide tax census that brought Joseph and Mary to Bethlehem for Christ\'s birth.', kjv_context: 'Luke 2:1', strongs_id: 'G2541 + G828' },
  { word: 'Felix', modern_meaning: 'Roman governor of Judea before whom Paul reasoned of righteousness, temperance, and judgment to come, causing Felix to tremble.', kjv_context: 'Acts 23:24; Acts 24:25', strongs_id: 'G5344 (Phelix)' },
  { word: 'Festus', modern_meaning: 'Porcius Festus, Roman successor to Felix before whom Paul declared "I appeal unto Caesar!"', kjv_context: 'Acts 24:27; Acts 25:11', strongs_id: 'G5347 (Phestos)' },
  { word: 'Red Sea', modern_meaning: 'Hebrew: Yam Suph, meaning "Sea of Reeds". The body of water miraculously parted by God through Moses\' rod to deliver Israel from Pharaoh\'s chariots.', kjv_context: 'Exodus 14:21; Hebrews 11:29', strongs_id: 'H3220 + H5488' },
  { word: 'Cana', modern_meaning: 'Galilean village where Jesus performed His first public miracle, turning water into wine at a wedding feast.', kjv_context: 'John 2:1; John 2:11', strongs_id: 'G2580 (Kana)' },
  { word: 'Bethany', modern_meaning: 'Aramaic: Beyt-Anya, meaning "House of figs / House of affliction". Village on the eastern slope of the Mount of Olives, home of Lazarus, Mary, and Martha.', kjv_context: 'John 11:1; Matthew 21:17', strongs_id: 'G963 (Bethania)' },
  { word: 'Bethsaida', modern_meaning: 'Aramaic: Beyt-Tsayda, meaning "House of fish / Fisherman\'s town". City on the north shore of the Sea of Galilee, home of Peter, Andrew, and Philip.', kjv_context: 'Mark 6:45; John 1:44', strongs_id: 'G966 (Bethsaida)' },
  { word: 'Philippi', modern_meaning: 'Roman military colony in Macedonia where Paul and Silas were imprisoned, an earthquake opened the prison doors, and the Philippian jailer was saved.', kjv_context: 'Acts 16:12; Philippians 1:1', strongs_id: 'G5375 (Philippoi)' },
  { word: 'Corinth', modern_meaning: 'Cosmopolitan Greek commercial hub on the isthmus connecting Peloponnese, where Paul ministered 18 months and wrote major epistles.', kjv_context: 'Acts 18:1; 1 Corinthians 1:2', strongs_id: 'G2882 (Korinthos)' },
  { word: 'Rome', modern_meaning: 'The imperial capital of the Roman Empire where Paul was imprisoned in his own hired house preaching the Kingdom of God, and where he was ultimately martyred.', kjv_context: 'Acts 28:16; Romans 1:7; 2 Timothy 4:6', strongs_id: 'G4516 (Rhome)' }
];

const insert = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id
`);

for (const entry of BATCH_3_NAMES) {
  insert.run(entry);
}

const total = db.prepare('SELECT count(*) as c FROM dictionary').get().c;
console.log('Batch 3 seeded! New Total Dictionary Count:', total);
