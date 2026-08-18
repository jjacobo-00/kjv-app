const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to SQLite Database at:', dbPath);
const db = new Database(dbPath);

const NAMES_AND_PLACES_LEXICON = [
  // =========================================================================
  // 1. PATRIARCHS, MATRIARCHS & EARLY GENESIS FIGURES
  // =========================================================================
  {
    word: 'Adam',
    modern_meaning: 'Hebrew: "Man" or "Red earth / Ground". The first man created by God in His own image, placed in Eden, and the federal head of humanity.',
    kjv_context: 'Genesis 2:7',
    strongs_id: 'H120 / H121 (Adam)'
  },
  {
    word: 'Eve',
    modern_meaning: 'Hebrew: Havvah, meaning "Living" or "Mother of all living". The first woman, fashioned from Adam\'s rib to be his companion.',
    kjv_context: 'Genesis 3:20',
    strongs_id: 'H2332 (Chavvah)'
  },
  {
    word: 'Cain',
    modern_meaning: 'Hebrew: Qayin, meaning "Acquired / Possession" or "Smith". Firstborn son of Adam and Eve who offered an unacceptable sacrifice and slew his brother Abel.',
    kjv_context: 'Genesis 4:1',
    strongs_id: 'H7014 (Qayin)'
  },
  {
    word: 'Abel',
    modern_meaning: 'Hebrew: Hevel, meaning "Breath / Vapor" or "Vanity". The righteous second son of Adam who offered a pleasing blood sacrifice of his flock in faith.',
    kjv_context: 'Genesis 4:2; Hebrews 11:4',
    strongs_id: 'H1893 (Hebel)'
  },
  {
    word: 'Seth',
    modern_meaning: 'Hebrew: Sheth, meaning "Appointed / Compensation". The third named son of Adam and Eve, granted in place of Abel, through whose lineage righteous worship continued.',
    kjv_context: 'Genesis 4:25',
    strongs_id: 'H8352 (Sheth)'
  },
  {
    word: 'Enoch',
    modern_meaning: 'Hebrew: Chanoch, meaning "Dedicated / Trained / Teacher". Son of Jared who walked faithfully with God for 300 years and was translated without tasting death.',
    kjv_context: 'Genesis 5:24; Hebrews 11:5',
    strongs_id: 'H2585 (Chanokh)'
  },
  {
    word: 'Methuselah',
    modern_meaning: 'Hebrew: Metushelach, meaning "Man of the dart" or "When he dies it shall be sent". The longest-living man recorded in Scripture (969 years), who died the year of the Great Flood.',
    kjv_context: 'Genesis 5:27',
    strongs_id: 'H4968 (Methushelach)'
  },
  {
    word: 'Noah',
    modern_meaning: 'Hebrew: Noach, meaning "Rest" or "Comfort / Consolation". The righteous patriarch who built the Ark according to divine pattern and preserved humanity and animals through the Flood.',
    kjv_context: 'Genesis 5:29; Genesis 6:8',
    strongs_id: 'H5146 (Noach)'
  },
  {
    word: 'Shem',
    modern_meaning: 'Hebrew: Shem, meaning "Name / Renown". Eldest son of Noah through whom the Abrahamic and Messianic lineage descended (Semitic peoples).',
    kjv_context: 'Genesis 9:26',
    strongs_id: 'H8035 (Shem)'
  },
  {
    word: 'Ham',
    modern_meaning: 'Hebrew: Cham, meaning "Hot / Warm" or "Passionate". Son of Noah whose descendants populated Canaan, Egypt, and parts of Africa.',
    kjv_context: 'Genesis 9:18',
    strongs_id: 'H2526 (Cham)'
  },
  {
    word: 'Japheth',
    modern_meaning: 'Hebrew: Yepheth, meaning "May He enlarge / Fair". Son of Noah whose descendants spread throughout Europe and maritime territories.',
    kjv_context: 'Genesis 9:27',
    strongs_id: 'H3315 (Yepheth)'
  },
  {
    word: 'Nimrod',
    modern_meaning: 'Hebrew: Nimrod, meaning "Rebellion / Valiant". A mighty hunter and conqueror before the LORD who founded Babel and Nineveh.',
    kjv_context: 'Genesis 10:8-9',
    strongs_id: 'H5248 (Nimrod)'
  },
  {
    word: 'Melchizedek',
    modern_meaning: 'Hebrew: Malki-Tzedeq, meaning "King of Righteousness". King of Salem (Jerusalem) and Priest of the Most High God who blessed Abraham with bread and wine, a type of Christ.',
    kjv_context: 'Genesis 14:18; Hebrews 7:1-3',
    strongs_id: 'H4442 / G3198 (Malki-Tsedeq)'
  },
  {
    word: 'Abraham',
    modern_meaning: 'Hebrew: Avraham, meaning "Father of a multitude". Patriarch of Israel called by God from Ur, with whom God cut the unconditional covenant of faith and seed.',
    kjv_context: 'Genesis 17:5; Romans 4:3',
    strongs_id: 'H85 (Avraham)'
  },
  {
    word: 'Abram',
    modern_meaning: 'Hebrew: Avram, meaning "Exalted father". The original name of the patriarch Abraham before God enlarged his covenant name.',
    kjv_context: 'Genesis 11:27; Genesis 17:5',
    strongs_id: 'H87 (Avram)'
  },
  {
    word: 'Sarah',
    modern_meaning: 'Hebrew: Sarah, meaning "Princess / Noblewoman". Wife of Abraham and mother of Isaac who conceived in her old age according to God\'s promise.',
    kjv_context: 'Genesis 17:15; Hebrews 11:11',
    strongs_id: 'H8283 (Sarah)'
  },
  {
    word: 'Sarai',
    modern_meaning: 'Hebrew: Saray, meaning "My princess / Contentious". The original name of Sarah before God bestowed His covenant promise upon her.',
    kjv_context: 'Genesis 11:29',
    strongs_id: 'H8297 (Saray)'
  },
  {
    word: 'Hagar',
    modern_meaning: 'Hebrew: Hagar, meaning "Flight" or "Stranger". Egyptian handmaid of Sarah who bore Ishmael and encountered the Angel of the LORD at the well Lahai-roi.',
    kjv_context: 'Genesis 16:1',
    strongs_id: 'H1904 (Hagar)'
  },
  {
    word: 'Ishmael',
    modern_meaning: 'Hebrew: Yishmael, meaning "God will hear". Son of Abraham by Hagar, blessed by God with twelve princes as rulers of Arabian nations.',
    kjv_context: 'Genesis 16:11',
    strongs_id: 'H3458 (Yishmael)'
  },
  {
    word: 'Isaac',
    modern_meaning: 'Hebrew: Yitzchaq, meaning "Laughter / He laughs". The son of promise born to Abraham and Sarah in their old age, and father of Jacob and Esau.',
    kjv_context: 'Genesis 21:3; Genesis 22:9',
    strongs_id: 'H3327 (Yitschaq)'
  },
  {
    word: 'Rebekah',
    modern_meaning: 'Hebrew: Rivqah, meaning "Captivating / Ensnarer / Noose". Wife of Isaac, mother of Jacob and Esau, chosen by God at the well in Mesopotamia.',
    kjv_context: 'Genesis 24:15; Romans 9:10',
    strongs_id: 'H7259 (Rivqah)'
  },
  {
    word: 'Jacob',
    modern_meaning: 'Hebrew: Ya\'aqov, meaning "Supplanter / Heel-catcher". Son of Isaac and Rebekah who wrestled with the Angel of God, received the birthright, and fathered the 12 tribes of Israel.',
    kjv_context: 'Genesis 25:26; Genesis 32:28',
    strongs_id: 'H3290 (Yaaqob)'
  },
  {
    word: 'Esau',
    modern_meaning: 'Hebrew: Esav, meaning "Hairy / Rough". Twin brother of Jacob and ancestor of the Edomites, who sold his birthright for a bowl of red pottage.',
    kjv_context: 'Genesis 25:25; Hebrews 12:16',
    strongs_id: 'H6215 (Esav)'
  },
  {
    word: 'Israel',
    modern_meaning: 'Hebrew: Yisra\'el, meaning "Prince with God / Prevails with God" or "He strives with God". The covenant name given by God to Jacob after wrestling at Peniel, and the name of the covenant nation.',
    kjv_context: 'Genesis 32:28; Exodus 19:5-6',
    strongs_id: 'H3478 (Yisrael)'
  },
  {
    word: 'Leah',
    modern_meaning: 'Hebrew: Le\'ah, meaning "Weary / Delicate". Eldest daughter of Laban and first wife of Jacob who bore Reuben, Simeon, Levi, Judah, Issachar, Zebulun, and Dinah.',
    kjv_context: 'Genesis 29:16',
    strongs_id: 'H3812 (Leah)'
  },
  {
    word: 'Rachel',
    modern_meaning: 'Hebrew: Rachel, meaning "Ewe / Female lamb". Beloved second wife of Jacob, mother of Joseph and Benjamin, who died giving birth near Bethlehem.',
    kjv_context: 'Genesis 29:18; Jeremiah 31:15',
    strongs_id: 'H7354 (Rachel)'
  },
  {
    word: 'Reuben',
    modern_meaning: 'Hebrew: Re\'uven, meaning "Behold, a son!". Firstborn son of Jacob and Leah, whose birthright preeminence was forfeited due to instability.',
    kjv_context: 'Genesis 29:32; Genesis 49:3',
    strongs_id: 'H7205 (Reuben)'
  },
  {
    word: 'Simeon',
    modern_meaning: 'Hebrew: Shim\'on, meaning "Hearing / God has heard". Second son of Jacob and Leah.',
    kjv_context: 'Genesis 29:33',
    strongs_id: 'H8095 (Shimon)'
  },
  {
    word: 'Levi',
    modern_meaning: 'Hebrew: Lewi, meaning "Joined / Attached". Third son of Jacob and Leah, whose descendants were consecrated as priests and ministers of the sanctuary.',
    kjv_context: 'Genesis 29:34; Numbers 3:12',
    strongs_id: 'H3878 (Lewi)'
  },
  {
    word: 'Judah',
    modern_meaning: 'Hebrew: Yehudah, meaning "Praise / The LORD be praised". Fourth son of Jacob and Leah, progenitor of the royal tribe of David and the Messiah (Lion of the tribe of Judah).',
    kjv_context: 'Genesis 29:35; Genesis 49:10; Revelation 5:5',
    strongs_id: 'H3063 (Yehudah)'
  },
  {
    word: 'Joseph',
    modern_meaning: 'Hebrew: Yoseph, meaning "May He add / Increaser". Eleventh son of Jacob, sold into Egypt as a slave, who rose to Grand Vizier and saved the ancient world from famine.',
    kjv_context: 'Genesis 30:24; Genesis 50:20',
    strongs_id: 'H3130 (Yoseph)'
  },
  {
    word: 'Benjamin',
    modern_meaning: 'Hebrew: Binyamin, meaning "Son of the right hand". Youngest son of Jacob and Rachel, beloved brother of Joseph and father of the royal tribe of Saul and Paul.',
    kjv_context: 'Genesis 35:18',
    strongs_id: 'H1144 (Binyamin)'
  },
  {
    word: 'Ephraim',
    modern_meaning: 'Hebrew: Ephrayim, meaning "Fruitful / Double fruitfulness". Second son of Joseph who received the firstborn blessing from grandfather Jacob.',
    kjv_context: 'Genesis 41:52; Genesis 48:19',
    strongs_id: 'H669 (Ephrayim)'
  },
  {
    word: 'Manasseh',
    modern_meaning: 'Hebrew: Menashsheh, meaning "Causing to forget". Firstborn son of Joseph, and later the name of a king of Judah who repented in captivity.',
    kjv_context: 'Genesis 41:51; 2 Chronicles 33:12-13',
    strongs_id: 'H4519 (Menashsheh)'
  },
  {
    word: 'Potiphar',
    modern_meaning: 'Egyptian: Meaning "Belonging to the sun". Captain of Pharaoh\'s guard who bought Joseph as a domestic slave.',
    kjv_context: 'Genesis 37:36',
    strongs_id: 'H6318 (Potiphar)'
  },

  // =========================================================================
  // 2. EXODUS, WILDERNESS, JUDGES & EARLY KINGDOM
  // =========================================================================
  {
    word: 'Moses',
    modern_meaning: 'Hebrew: Mosheh, meaning "Drawn out / Rescued from water". Prophet, lawgiver, and mediator who delivered Israel from Egyptian bondage and received the Torah at Mount Sinai.',
    kjv_context: 'Exodus 2:10; Deuteronomy 34:10',
    strongs_id: 'H4872 (Mosheh)'
  },
  {
    word: 'Aaron',
    modern_meaning: 'Hebrew: Aharon, meaning "Light-bringer / Exalted mountain". Elder brother of Moses and the first anointed High Priest of Israel.',
    kjv_context: 'Exodus 4:14; Exodus 28:1',
    strongs_id: 'H175 (Aharon)'
  },
  {
    word: 'Miriam',
    modern_meaning: 'Hebrew: Miryam, meaning "Rebellion / Bitterness" or "Beloved". Prophetess sister of Moses and Aaron who led the women of Israel in praise at the Red Sea.',
    kjv_context: 'Exodus 15:20',
    strongs_id: 'H4813 (Miryam)'
  },
  {
    word: 'Joshua',
    modern_meaning: 'Hebrew: Yehoshua, meaning "The LORD is Salvation". Successor to Moses who led the conquest of Canaan and allocated tribal inheritances.',
    kjv_context: 'Exodus 17:9; Joshua 1:1-2',
    strongs_id: 'H3091 (Yehoshua)'
  },
  {
    word: 'Caleb',
    modern_meaning: 'Hebrew: Kalev, meaning "Wholehearted / Dog (faithful companion)". Spy from the tribe of Judah who trusted God\'s promise and conquered Hebron at age 85.',
    kjv_context: 'Numbers 13:30; Joshua 14:14',
    strongs_id: 'H3612 (Kaleb)'
  },
  {
    word: 'Rahab',
    modern_meaning: 'Hebrew: Rachav, meaning "Spacious / Wide". Woman of Jericho who hid the Hebrew spies by faith, spared by the scarlet cord, and included in the Messianic genealogy.',
    kjv_context: 'Joshua 2:1; Hebrews 11:31; Matthew 1:5',
    strongs_id: 'H7343 / G4460 (Rachab)'
  },
  {
    word: 'Deborah',
    modern_meaning: 'Hebrew: Devorah, meaning "Bee". Prophetess and fourth Judge of Israel who guided Barak to victory over Sisera.',
    kjv_context: 'Judges 4:4',
    strongs_id: 'H1683 (Deborah)'
  },
  {
    word: 'Gideon',
    modern_meaning: 'Hebrew: Gid\'on, meaning "Feller / Mighty hewer". Judge of Israel who defeated the massive Midianite host with just 300 men, trumpets, pitchers, and lamps.',
    kjv_context: 'Judges 6:11; Judges 7:20',
    strongs_id: 'H1439 (Gideon)'
  },
  {
    word: 'Samson',
    modern_meaning: 'Hebrew: Shimshon, meaning "Sun-like / Brilliant / Strong". Nazarite Judge endowed with supernatural physical strength by the Holy Spirit.',
    kjv_context: 'Judges 13:24; Judges 16:30',
    strongs_id: 'H8123 (Shimshon)'
  },
  {
    word: 'Delilah',
    modern_meaning: 'Hebrew: Delilah, meaning "Delicate / Languishing / Pining". Philistine woman who seduced Samson into revealing the secret of his Nazarite vow.',
    kjv_context: 'Judges 16:4',
    strongs_id: 'H1807 (Delilah)'
  },
  {
    word: 'Ruth',
    modern_meaning: 'Hebrew: Rut, meaning "Friend / Companion" or "Beauty". Moabite widow whose devoted covenant faith ("Thy God my God") led her to marry Boaz, becoming great-grandmother to King David.',
    kjv_context: 'Ruth 1:16; Ruth 4:17',
    strongs_id: 'H7327 (Ruth)'
  },
  {
    word: 'Boaz',
    modern_meaning: 'Hebrew: Bo\'az, meaning "In Him is Strength / Quickness". Righteous kinsman-redeemer of Bethlehem who married Ruth.',
    kjv_context: 'Ruth 2:1; Ruth 4:10',
    strongs_id: 'H1162 (Boaz)'
  },
  {
    word: 'Samuel',
    modern_meaning: 'Hebrew: Shemu\'el, meaning "Heard of God / Asked of God". Prophet, priest, and last Judge of Israel who anointed both Saul and David as kings.',
    kjv_context: '1 Samuel 1:20; 1 Samuel 3:19',
    strongs_id: 'H8050 (Shemuel)'
  },
  {
    word: 'Saul',
    modern_meaning: 'Hebrew: Sha\'ul, meaning "Asked for / Inquired of". The tall first king of Israel from the tribe of Benjamin, whose reign ended in disobedience.',
    kjv_context: '1 Samuel 9:2; 1 Samuel 15:22-23',
    strongs_id: 'H7586 (Shaul)'
  },
  {
    word: 'Jonathan',
    modern_meaning: 'Hebrew: Yonatan, meaning "The LORD has given". Eldest son of King Saul, whose noble covenant friendship with David exemplifies selfless sacrificial love.',
    kjv_context: '1 Samuel 18:1; 1 Samuel 20:17',
    strongs_id: 'H3083 (Yehonatan)'
  },
  {
    word: 'David',
    modern_meaning: 'Hebrew: Dawid, meaning "Beloved". Shepherd boy, sweet psalmist, giant-slayer, and the greatest king of Israel—a man after God\'s own heart.',
    kjv_context: '1 Samuel 16:13; 2 Samuel 7:12-16; Acts 13:22',
    strongs_id: 'H1732 (Dawid)'
  },
  {
    word: 'Goliath',
    modern_meaning: 'Hebrew: Golyat, meaning "Splendor / Exile" or "Colossal". Giant champion of Gath slain by the young shepherd David with a sling and a stone.',
    kjv_context: '1 Samuel 17:4; 1 Samuel 17:49',
    strongs_id: 'H1555 (Golyath)'
  },
  {
    word: 'Abigail',
    modern_meaning: 'Hebrew: Avigayil, meaning "Father of joy" or "Cause of delight". Wise and beautiful woman who averted David\'s wrath against Nabal and later became David\'s wife.',
    kjv_context: '1 Samuel 25:3; 1 Samuel 25:32',
    strongs_id: 'H26 (Abigayil)'
  },
  {
    word: 'Bathsheba',
    modern_meaning: 'Hebrew: Bat-Sheva, meaning "Daughter of the oath" or "Daughter of abundance". Wife of Uriah the Hittite, later wife of David and mother of Solomon.',
    kjv_context: '2 Samuel 11:3; 1 Kings 1:11',
    strongs_id: 'H1339 (Bathsheba)'
  },
  {
    word: 'Absalom',
    modern_meaning: 'Hebrew: Avshalom, meaning "Father of peace". Handsome and rebellious son of David who led an insurrection against his father.',
    kjv_context: '2 Samuel 15:1; 2 Samuel 18:33',
    strongs_id: 'H53 (Abshalom)'
  },
  {
    word: 'Solomon',
    modern_meaning: 'Hebrew: Shelomoh, meaning "Peaceable / Peaceful". Son of David and Bathsheba, third king of united Israel, renowned for unparalleled wisdom and building the First Temple in Jerusalem.',
    kjv_context: '1 Kings 3:12; 1 Kings 6:1; Proverbs 1:1',
    strongs_id: 'H8010 (Shelomoh)'
  },

  // =========================================================================
  // 3. KINGS, PROPHETS & HISTORICAL LEADERS
  // =========================================================================
  {
    word: 'Rehoboam',
    modern_meaning: 'Hebrew: Rechav\'am, meaning "Enlarger of the people". Son of Solomon whose harsh taxation triggered the division of Israel into Northern and Southern kingdoms.',
    kjv_context: '1 Kings 12:1',
    strongs_id: 'H7346 (Rechavam)'
  },
  {
    word: 'Jeroboam',
    modern_meaning: 'Hebrew: Yarov\'am, meaning "The people will contend". First king of the Northern Kingdom (10 tribes) who set up golden calves in Dan and Bethel.',
    kjv_context: '1 Kings 12:28',
    strongs_id: 'H3379 (Yarovam)'
  },
  {
    word: 'Elijah',
    modern_meaning: 'Hebrew: Eliyahu, meaning "My God is the LORD / Yahweh is God". Mighty prophet of Tishbe who called down fire on Mount Carmel and was carried to heaven in a fiery chariot.',
    kjv_context: '1 Kings 17:1; 1 Kings 18:38; 2 Kings 2:11',
    strongs_id: 'H452 (Eliyahu)'
  },
  {
    word: 'Elisha',
    modern_meaning: 'Hebrew: Elisha, meaning "God is Salvation". Successor to Elijah who received a double portion of his spirit and performed numerous miracles.',
    kjv_context: '1 Kings 19:16; 2 Kings 2:9',
    strongs_id: 'H477 (Elisha)'
  },
  {
    word: 'Ahab',
    modern_meaning: 'Hebrew: Ach\'av, meaning "Father\'s brother". Wicked king of Israel who married Jezebel and promoted Baal worship.',
    kjv_context: '1 Kings 16:30',
    strongs_id: 'H256 (Achav)'
  },
  {
    word: 'Jezebel',
    modern_meaning: 'Hebrew: Izevel, meaning "Unchaste / Where is the prince?". Phoenician princess, wife of Ahab, who slew the prophets of the LORD and promoted idolatry.',
    kjv_context: '1 Kings 18:4; 2 Kings 9:30',
    strongs_id: 'H348 (Izevel)'
  },
  {
    word: 'Hezekiah',
    modern_meaning: 'Hebrew: Chizqiyahu, meaning "The LORD has strengthened". Righteous king of Judah who destroyed idols, reopened the Temple, and witnessed the destruction of Sennacherib\'s army.',
    kjv_context: '2 Kings 18:5; Isaiah 37:36',
    strongs_id: 'H2396 (Chizqiyahu)'
  },
  {
    word: 'Josiah',
    modern_meaning: 'Hebrew: Yoshiyahu, meaning "Healed of the LORD" or "Supported of God". Godly boy-king of Judah who rediscovered the Book of the Law and led a national spiritual revival.',
    kjv_context: '2 Kings 22:1; 2 Kings 23:25',
    strongs_id: 'H2977 (Yoshiyahu)'
  },
  {
    word: 'Isaiah',
    modern_meaning: 'Hebrew: Yesha\'yahu, meaning "Salvation of the LORD". Major prophet of Judah known as the \'Evangelical Prophet\' for his vivid Messianic prophecies (Isaiah 53).',
    kjv_context: 'Isaiah 1:1; Isaiah 53:5; Isaiah 9:6',
    strongs_id: 'H3470 (Yeshayahu)'
  },
  {
    word: 'Jeremiah',
    modern_meaning: 'Hebrew: Yirmeyahu, meaning "Exalted of the LORD" or "The LORD will launch". The \'Weeping Prophet\' who warned Judah of the Babylonian exile and prophesied the New Covenant.',
    kjv_context: 'Jeremiah 1:5; Jeremiah 31:31',
    strongs_id: 'H3414 (Yirmeyahu)'
  },
  {
    word: 'Ezekiel',
    modern_meaning: 'Hebrew: Yechezqel, meaning "God strengthens". Priest and prophet among the Jewish captives by the river Chebar in Babylon, who saw visions of God\'s glory and the Valley of Dry Bones.',
    kjv_context: 'Ezekiel 1:3; Ezekiel 37:1',
    strongs_id: 'H2317 (Yechezqel)'
  },
  {
    word: 'Daniel',
    modern_meaning: 'Hebrew: Daniyel, meaning "God is my Judge". Righteous Jewish statesman and prophet in the Babylonian and Persian empires who survived the lions\' den.',
    kjv_context: 'Daniel 1:6; Daniel 6:22',
    strongs_id: 'H1840 (Daniyel)'
  },
  {
    word: 'Nebuchadnezzar',
    modern_meaning: 'Babylonian: Nabu-kudurri-usur, meaning "Nabu protect my boundary". Powerful emperor of Babylon who destroyed Jerusalem and exiled Judah.',
    kjv_context: '2 Kings 24:1; Daniel 4:34-37',
    strongs_id: 'H5019 (Nebukadnezzar)'
  },
  {
    word: 'Cyrus',
    modern_meaning: 'Persian: Koresh, meaning "Sun / Possessor". King of Persia named by Isaiah 150 years before his birth, who issued the decree allowing Jews to return and rebuild the Temple.',
    kjv_context: 'Isaiah 44:28; Ezra 1:1',
    strongs_id: 'H3566 (Koresh)'
  },
  {
    word: 'Jonah',
    modern_meaning: 'Hebrew: Yonah, meaning "Dove". Reluctant prophet swallowed by a great fish when fleeing to Tarshish, whose preaching brought repentance to Nineveh.',
    kjv_context: 'Jonah 1:1; Matthew 12:40',
    strongs_id: 'H3124 (Yonah)'
  },
  {
    word: 'Zechariah',
    modern_meaning: 'Hebrew: Zekaryah, meaning "The LORD remembers". Post-exilic prophet who foretold Christ\'s entry on a donkey and His betrayal for 30 pieces of silver.',
    kjv_context: 'Zechariah 1:1; Zechariah 9:9; Zechariah 11:12',
    strongs_id: 'H2148 (Zekaryah)'
  },
  {
    word: 'Malachi',
    modern_meaning: 'Hebrew: Mal\'akhi, meaning "My Messenger". The final prophet of the Old Testament canon who prophesied the rising of the Sun of Righteousness.',
    kjv_context: 'Malachi 1:1; Malachi 4:2',
    strongs_id: 'H4396 (Malakhi)'
  },
  {
    word: 'Ezra',
    modern_meaning: 'Hebrew: Ezra, meaning "Helper / Aid". Scribe and priest who led the second wave of exiles back to Jerusalem and re-established biblical worship.',
    kjv_context: 'Ezra 7:6; Ezra 7:10',
    strongs_id: 'H5830 (Ezra)'
  },
  {
    word: 'Nehemiah',
    modern_meaning: 'Hebrew: Nechemyah, meaning "The LORD comforts". Cupbearer to Artaxerxes who rebuilt the broken walls of Jerusalem in 52 days amidst fierce opposition.',
    kjv_context: 'Nehemiah 1:1; Nehemiah 6:15',
    strongs_id: 'H5166 (Nechemyah)'
  },
  {
    word: 'Esther',
    modern_meaning: 'Persian: "Star", Hebrew: Hadassah ("Myrtle"). Jewish orphan who became Queen of Persia and risked her life ("If I perish, I perish") to deliver her people from genocide.',
    kjv_context: 'Esther 2:7; Esther 4:14-16',
    strongs_id: 'H635 (Ester)'
  },
  {
    word: 'Mordecai',
    modern_meaning: 'Persian / Babylonian: Meaning "Dedicated to Mars" or "Little man". Devout cousin and foster father of Queen Esther who refused to bow to Haman.',
    kjv_context: 'Esther 2:5; Esther 10:3',
    strongs_id: 'H4782 (Mordekay)'
  },
  {
    word: 'Job',
    modern_meaning: 'Hebrew: Iyyov, meaning "Persecuted / Hated" or "Penitent". Patriarch of Uz celebrated for enduring catastrophic loss and suffering without cursing God.',
    kjv_context: 'Job 1:1; Job 19:25; James 5:11',
    strongs_id: 'H347 (Iyyob)'
  },

  // =========================================================================
  // 4. NEW TESTAMENT - JESUS, APOSTLES & EARLY CHURCH
  // =========================================================================
  {
    word: 'Jesus',
    modern_meaning: 'Greek: Iesous, from Hebrew Yehoshua / Yeshua, meaning "The LORD is Salvation / The Savior". The only begotten Son of God, Messiah, and Redeemer of the world.',
    kjv_context: 'Matthew 1:21; Philippians 2:9-11',
    strongs_id: 'G2424 (Iesous)'
  },
  {
    word: 'Christ',
    modern_meaning: 'Greek: Christos, translating Hebrew Mashiach (Messiah), meaning "The Anointed One". The divine Title of Jesus as the prophet, priest, and king prophesied in Scripture.',
    kjv_context: 'Matthew 16:16; Acts 2:36',
    strongs_id: 'G5547 (Christos)'
  },
  {
    word: 'Emmanuel',
    modern_meaning: 'Hebrew / Greek: Emmanu-El, meaning "God with us". Prophetic name of the incarnate Messiah born of the virgin.',
    kjv_context: 'Isaiah 7:14; Matthew 1:23',
    strongs_id: 'G1694 / H6005 (Immanuel)'
  },
  {
    word: 'Mary',
    modern_meaning: 'Greek: Maria / Mariam, from Hebrew Miryam, meaning "Beloved / Exalted". Virgin mother of Jesus Christ, highly favored of the Lord.',
    kjv_context: 'Luke 1:28; Luke 1:46-55',
    strongs_id: 'G3137 (Maria)'
  },
  {
    word: 'Peter',
    modern_meaning: 'Greek: Petros, meaning "A Rock / Stone / Pebble". Aramaic: Cephas. Fisherman of Bethsaida who became the leading apostle among the Twelve.',
    kjv_context: 'Matthew 16:18; John 1:42; Acts 2:14',
    strongs_id: 'G4074 (Petros)'
  },
  {
    word: 'Cephas',
    modern_meaning: 'Aramaic: Kepha, meaning "Stone / Rock". The name given to Simon Peter by the Lord Jesus Christ.',
    kjv_context: 'John 1:42; 1 Corinthians 1:12',
    strongs_id: 'G2786 (Kephas)'
  },
  {
    word: 'Andrew',
    modern_meaning: 'Greek: Andreas, meaning "Manly / Courageous". Brother of Simon Peter who first brought Peter to Jesus after hearing John the Baptist.',
    kjv_context: 'John 1:40-41',
    strongs_id: 'G421 (Andreas)'
  },
  {
    word: 'James',
    modern_meaning: 'Greek: Iakobos, from Hebrew Ya\'akov (Jacob). One of the sons of Zebedee (Boanerges, Son of Thunder), and the first apostle martyred for Christ.',
    kjv_context: 'Matthew 4:21; Acts 12:2',
    strongs_id: 'G2385 (Iakobos)'
  },
  {
    word: 'John',
    modern_meaning: 'Greek: Ioannes, from Hebrew Yochanan, meaning "The LORD is gracious". The \'Beloved Disciple\', author of the Fourth Gospel, three Epistles, and the Book of Revelation.',
    kjv_context: 'John 13:23; John 21:24; Revelation 1:1',
    strongs_id: 'G2491 (Ioannes)'
  },
  {
    word: 'Philip',
    modern_meaning: 'Greek: Philippos, meaning "Lover of horses". Apostle from Bethsaida who brought Nathanael to Jesus; also the name of the deacon-evangelist in Acts.',
    kjv_context: 'John 1:43-45; Acts 8:26',
    strongs_id: 'G5376 (Philippos)'
  },
  {
    word: 'Bartholomew',
    modern_meaning: 'Aramaic / Greek: Bar-Talmay, meaning "Son of Talmai (furrowed)". One of the Twelve Apostles, widely identified as Nathanael of Cana ("an Israelite indeed, in whom is no guile").',
    kjv_context: 'Matthew 10:3; John 1:47',
    strongs_id: 'G918 (Bartholomaios)'
  },
  {
    word: 'Thomas',
    modern_meaning: 'Aramaic: Teoma, meaning "Twin" (Greek: Didymus). Apostle who declared "My Lord and my God!" upon beholding the risen Christ\'s wounds.',
    kjv_context: 'John 11:16; John 20:28',
    strongs_id: 'G2381 (Thomas)'
  },
  {
    word: 'Matthew',
    modern_meaning: 'Greek: Maththaios, from Hebrew Mattityahu, meaning "Gift of the LORD". Tax collector of Capernaum (Levi) who left all to follow Christ and wrote the First Gospel.',
    kjv_context: 'Matthew 9:9; Matthew 10:3',
    strongs_id: 'G3156 (Maththaios)'
  },
  {
    word: 'Paul',
    modern_meaning: 'Latin: Paulus, meaning "Little / Small". Formerly Saul of Tarsus, zealous Pharisee converted on the Damascus Road to become the Apostle to the Gentiles and writer of 13 Epistles.',
    kjv_context: 'Acts 9:3-6; Acts 13:9; Romans 1:1',
    strongs_id: 'G3972 (Paulos)'
  },
  {
    word: 'Barnabas',
    modern_meaning: 'Aramaic: Bar-Naba, meaning "Son of Encouragement / Consolation". Levite of Cyprus (Joses) who sold land for the Jerusalem church and accompanied Paul on his first missionary journey.',
    kjv_context: 'Acts 4:36; Acts 13:2',
    strongs_id: 'G921 (Barnabas)'
  },
  {
    word: 'Silas',
    modern_meaning: 'Latin / Greek: Silvanus, meaning "Of the forest / Wooded". Leading Christian prophet who accompanied Paul on his second missionary journey and sang praises in the Philippian jail.',
    kjv_context: 'Acts 15:22; Acts 16:25',
    strongs_id: 'G4609 (Silas)'
  },
  {
    word: 'Timothy',
    modern_meaning: 'Greek: Timotheos, meaning "Honoring God / Valued of God". Devout disciple from Lystra, spiritual son and missionary co-worker of the Apostle Paul.',
    kjv_context: 'Acts 16:1; 1 Timothy 1:2',
    strongs_id: 'G5095 (Timotheos)'
  },
  {
    word: 'Titus',
    modern_meaning: 'Greek / Latin: Titus, meaning "Honorable / Pleasing". Gentile convert and trusted partner of Paul who helped organize churches in Crete.',
    kjv_context: '2 Corinthians 8:23; Titus 1:4',
    strongs_id: 'G5103 (Titos)'
  },
  {
    word: 'Luke',
    modern_meaning: 'Greek: Loukas, meaning "Luminous / Light-giver". The \'beloved physician\', faithful companion of Paul, and author of the Gospel of Luke and the Book of Acts.',
    kjv_context: 'Colossians 4:14; 2 Timothy 4:11',
    strongs_id: 'G3065 (Loukas)'
  },
  {
    word: 'Stephen',
    modern_meaning: 'Greek: Stephanos, meaning "Crown / Victor\'s Wreath". Man full of faith and the Holy Ghost, one of the seven deacons, and the first Christian martyr.',
    kjv_context: 'Acts 6:5; Acts 7:59-60',
    strongs_id: 'G4735 (Stephanos)'
  },
  {
    word: 'Nicodemus',
    modern_meaning: 'Greek: Nikodemos, meaning "Conqueror for the people". Pharisee and ruler of the Jews who visited Jesus by night ("Ye must be born again") and helped bury Him.',
    kjv_context: 'John 3:1-3; John 19:39',
    strongs_id: 'G3530 (Nikodemos)'
  },
  {
    word: 'Lazarus',
    modern_meaning: 'Greek: Lazaros, from Hebrew El\'azar, meaning "God has helped". Brother of Mary and Martha whom Jesus raised from the dead after four days in the tomb.',
    kjv_context: 'John 11:43-44',
    strongs_id: 'G2976 (Lazaros)'
  },
  {
    word: 'Martha',
    modern_meaning: 'Aramaic: Marta, meaning "Lady / Mistress of the house". Sister of Lazarus and Mary who served the Lord with energetic hospitality.',
    kjv_context: 'Luke 10:38; John 11:21-27',
    strongs_id: 'G3136 (Martha)'
  },
  {
    word: 'Mary Magdalene',
    modern_meaning: 'Meaning: Mary from the town of Magdala. Devoted follower of Jesus from whom seven demons were cast out, who was the first witness to the Resurrected Lord.',
    kjv_context: 'Luke 8:2; John 20:16-18',
    strongs_id: 'G3137 + G3094'
  },
  {
    word: 'Cornelius',
    modern_meaning: 'Latin: Meaning "Horn". Roman centurion in Caesarea, a devout God-fearing Gentile whose household received the Gospel through Peter\'s ministry.',
    kjv_context: 'Acts 10:1-2; Acts 10:44',
    strongs_id: 'G2883 (Kornelios)'
  },
  {
    word: 'Apollos',
    modern_meaning: 'Greek: Apollos, meaning "Destroyer / Dedicated to Apollo". Eloquent Jewish preacher from Alexandria who was mighty in the Scriptures.',
    kjv_context: 'Acts 18:24; 1 Corinthians 3:6',
    strongs_id: 'G625 (Apollos)'
  },
  {
    word: 'Pontius Pilate',
    modern_meaning: 'Roman procurator / governor of Judea who presided over the trial of Jesus and sentenced Him to crucifixion while declaring Him innocent.',
    kjv_context: 'Matthew 27:2; John 19:15-16',
    strongs_id: 'G4194 + G4091'
  },
  {
    word: 'Gamaliel',
    modern_meaning: 'Hebrew: Gamliel, meaning "Reward of God". Eminent Pharisee and doctor of the law in Jerusalem under whom the Apostle Paul was trained.',
    kjv_context: 'Acts 5:34; Acts 22:3',
    strongs_id: 'G1059 (Gamaliel)'
  },

  // =========================================================================
  // 5. SACRED BIBLICAL GEOGRAPHY & PLACES
  // =========================================================================
  {
    word: 'Eden',
    modern_meaning: 'Hebrew: Eden, meaning "Delight / Pleasure". The pristine garden planted by God where Adam and Eve dwelt before the Fall.',
    kjv_context: 'Genesis 2:8',
    strongs_id: 'H5731 (Eden)'
  },
  {
    word: 'Ararat',
    modern_meaning: 'Hebrew: Ararat, meaning "The curse reversed / High holy ground". Mountain range in ancient Armenia where Noah\'s Ark rested after the waters receded.',
    kjv_context: 'Genesis 8:4',
    strongs_id: 'H780 (Ararat)'
  },
  {
    word: 'Babel',
    modern_meaning: 'Hebrew: Babel, meaning "Confusion" (Akkadian: "Gate of God"). Mesopotamian city where mankind attempted to build a tower to heaven, resulting in God confounding their languages.',
    kjv_context: 'Genesis 11:9',
    strongs_id: 'H894 (Babel)'
  },
  {
    word: 'Babylon',
    modern_meaning: 'Greek form of Babel. The opulent imperial capital of the Neo-Babylonian Empire on the Euphrates River, symbolic in prophecy of worldly rebellion and idolatry.',
    kjv_context: '2 Kings 24:1; Revelation 17:5',
    strongs_id: 'G897 / H894 (Babulon)'
  },
  {
    word: 'Canaan',
    modern_meaning: 'Hebrew: Kena\'an, meaning "Lowland / Merchant / Subdued". The land promised by God to Abraham and his descendants, situated between the Mediterranean and the Jordan.',
    kjv_context: 'Genesis 12:5; Exodus 3:8',
    strongs_id: 'H3667 (Kenaan)'
  },
  {
    word: 'Egypt',
    modern_meaning: 'Hebrew: Mitzrayim, meaning "Double straits / Two distresses". Ancient North African kingdom on the Nile, realm of Pharaohs, where Israel was enslaved 400 years.',
    kjv_context: 'Genesis 41:54; Exodus 1:1',
    strongs_id: 'H4714 (Mitsrayim)'
  },
  {
    word: 'Sinai',
    modern_meaning: 'Hebrew: Sinay, meaning "Thorny / Bush of the LORD" (also Mount Horeb). The sacred mountain in the desert peninsula where God delivered the Ten Commandments to Moses.',
    kjv_context: 'Exodus 19:18; Galatians 4:24',
    strongs_id: 'H5514 (Sinay)'
  },
  {
    word: 'Jordan',
    modern_meaning: 'Hebrew: Yarden, meaning "The Descender". The chief river of the Holy Land flowing from Mount Hermon through the Sea of Galilee into the Dead Sea, where Jesus was baptized.',
    kjv_context: 'Joshua 3:15-17; Matthew 3:13',
    strongs_id: 'H3383 (Yarden)'
  },
  {
    word: 'Jericho',
    modern_meaning: 'Hebrew: Yericho, meaning "City of Palms / Fragrant place / Moon city". Ancient fortified oasis city whose walls fell flat after Israel marched around them in faith.',
    kjv_context: 'Joshua 6:20; Luke 19:1',
    strongs_id: 'H3405 (Yericho)'
  },
  {
    word: 'Bethel',
    modern_meaning: 'Hebrew: Beyt-El, meaning "House of God". Ancient sacred site where Jacob dreamed of a ladder ascending to heaven.',
    kjv_context: 'Genesis 28:19; Genesis 35:1',
    strongs_id: 'H1008 (Beyth-El)'
  },
  {
    word: 'Hebron',
    modern_meaning: 'Hebrew: Chevron, meaning "Alliance / Fellowship". Ancient hill city in Judah where Abraham purchased the Cave of Machpelah, and where David was crowned king.',
    kjv_context: 'Genesis 23:19; 2 Samuel 2:1-4',
    strongs_id: 'H2275 (Chevron)'
  },
  {
    word: 'Shiloh',
    modern_meaning: 'Hebrew: Shiloh, meaning "Tranquility / Peace-bringer / Place of rest". Major sanctuary of Israel during the Judges where the Tabernacle and Ark stood for over three centuries.',
    kjv_context: 'Joshua 18:1; 1 Samuel 1:3',
    strongs_id: 'H7887 (Shiloh)'
  },
  {
    word: 'Jerusalem',
    modern_meaning: 'Hebrew: Yerushalayim, meaning "Foundation of Peace / City of Peace" (also Salem, Zion). The holy capital of Israel, site of Mount Moriah, Solomon\'s Temple, and Christ\'s crucifixion and resurrection.',
    kjv_context: '2 Samuel 5:7; Psalm 122:6; Luke 24:52',
    strongs_id: 'H3389 / G2419 (Yerushalaim)'
  },
  {
    word: 'Zion',
    modern_meaning: 'Hebrew: Tsiyyon, meaning "Fortress / Raised monument / Sunny mountain". The stronghold hill of David in Jerusalem, representing the earthly and heavenly city of God.',
    kjv_context: 'Psalm 2:6; Psalm 132:13; Hebrews 12:22',
    strongs_id: 'H6726 (Tsiyyon)'
  },
  {
    word: 'Bethlehem',
    modern_meaning: 'Hebrew: Beyt-Lechem, meaning "House of Bread" (ancient Ephrath). The birthplace of King David and the prophesied birthplace of Jesus Christ.',
    kjv_context: 'Micah 5:2; Matthew 2:1; Luke 2:4',
    strongs_id: 'H1035 / G965 (Beyth Lechem)'
  },
  {
    word: 'Nazareth',
    modern_meaning: 'Hebrew / Greek: Nazaret, meaning "Branch / Sprout / Watch-tower". Galilean hill village where Jesus was raised and worked as a carpenter.',
    kjv_context: 'Matthew 2:23; Luke 4:16',
    strongs_id: 'G3478 (Nazaret)'
  },
  {
    word: 'Capernaum',
    modern_meaning: 'Hebrew: Kefar-Nachum, meaning "Village of Comfort / Village of Nahum". Fishing hub on the northwest shore of the Sea of Galilee, headquarters of Jesus\' Galilean ministry.',
    kjv_context: 'Matthew 4:13; Mark 2:1',
    strongs_id: 'G2584 (Kapernaoum)'
  },
  {
    word: 'Galilee',
    modern_meaning: 'Hebrew: Galil, meaning "Circuit / District / Ring". The fertile northern region of Israel where Jesus performed the majority of His miracles and called His disciples.',
    kjv_context: 'Isaiah 9:1; Matthew 4:15',
    strongs_id: 'H1551 / G1056 (Galil)'
  },
  {
    word: 'Samaria',
    modern_meaning: 'Hebrew: Shomron, meaning "Watch-mountain / Guard-post". Capital of the Northern Kingdom of Israel, and the central region between Judea and Galilee.',
    kjv_context: '1 Kings 16:24; John 4:4',
    strongs_id: 'H8111 / G4540 (Shomeron)'
  },
  {
    word: 'Gethsemane',
    modern_meaning: 'Aramaic / Greek: Gat-Shemanim, meaning "Oil Press". Olive orchard at the base of the Mount of Olives where Jesus prayed in agony before His arrest.',
    kjv_context: 'Matthew 26:36; Luke 22:44',
    strongs_id: 'G1068 (Gethsemane)'
  },
  {
    word: 'Golgotha',
    modern_meaning: 'Aramaic: Gulgolta, meaning "Place of a skull" (Latin: Calvaria / Calvary). The rocky knoll outside Jerusalem\'s Damascus Gate where Jesus was crucified.',
    kjv_context: 'Matthew 27:33; John 19:17',
    strongs_id: 'G1115 (Golgotha)'
  },
  {
    word: 'Calvary',
    modern_meaning: 'Latin: Calvaria, from the Greek Kranion, meaning "Skull". The site where Jesus was crucified for the sins of the world.',
    kjv_context: 'Luke 23:33',
    strongs_id: 'G2898 (Kranion)'
  },
  {
    word: 'Damascus',
    modern_meaning: 'Hebrew: Dammeseq, meaning "Silent weaver" or "Well-watered place". Ancient Syrian city where Saul of Tarsus was led blind after his vision of the risen Christ.',
    kjv_context: 'Genesis 15:2; Acts 9:3',
    strongs_id: 'H1834 / G1154 (Dammeseq)'
  },
  {
    word: 'Antioch',
    modern_meaning: 'Syrian metropolis on the Orontes River where believers were first called \'Christians\', and the launching base of Paul\'s missionary journeys.',
    kjv_context: 'Acts 11:26; Acts 13:1',
    strongs_id: 'G490 (Antiocheia)'
  },
  {
    word: 'Ephesus',
    modern_meaning: 'Prominent commercial and religious capital of Roman Asia, home of the Temple of Artemis and a pivotal church planted by Paul.',
    kjv_context: 'Acts 19:1; Ephesians 1:1; Revelation 2:1',
    strongs_id: 'G2181 (Ephesos)'
  },
  {
    word: 'Patmos',
    modern_meaning: 'Rocky Aegean island where the Apostle John was exiled for the word of God and received the apocalyptic visions of Revelation.',
    kjv_context: 'Revelation 1:9',
    strongs_id: 'G3963 (Patmos)'
  },

  // =========================================================================
  // 6. DIVINE TITLES & NAMES OF GOD
  // =========================================================================
  {
    word: 'Jehovah',
    modern_meaning: 'Hebrew: YHVH / Yahweh, meaning "The Self-Existent One / Eternal I AM". The sacred, unchangeable covenant Name of the God of Israel.',
    kjv_context: 'Exodus 6:3; Psalm 83:18; Isaiah 12:2',
    strongs_id: 'H3068 (Yehovah)'
  },
  {
    word: 'Elohim',
    modern_meaning: 'Hebrew: Elohim, meaning "Supreme God / Creator / Mighty Sovereign". Plural of majesty expressing the infinite fullness and power of the Triune God.',
    kjv_context: 'Genesis 1:1',
    strongs_id: 'H430 (Elohim)'
  },
  {
    word: 'Adonai',
    modern_meaning: 'Hebrew: Adonai, meaning "Lord / Master / Sovereign Ruler". Acknowledges God\'s absolute lordship and stewardship over creation.',
    kjv_context: 'Genesis 15:2; Psalm 8:1',
    strongs_id: 'H136 (Adonay)'
  },
  {
    word: 'El Shaddai',
    modern_meaning: 'Hebrew: El Shadday, meaning "God Almighty / The All-Sufficient One". The title revealing God as able to supply all needs and fulfill all promises against all human impossibility.',
    kjv_context: 'Genesis 17:1; Exodus 6:3',
    strongs_id: 'H410 + H7706 (El Shadday)'
  },
  {
    word: 'Jehovah-jireh',
    modern_meaning: 'Hebrew: Yahweh-Yir\'eh, meaning "The LORD will provide" or "In the Mount of the LORD it shall be seen". The name Abraham gave to Mount Moriah after God provided the ram.',
    kjv_context: 'Genesis 22:14',
    strongs_id: 'H3070 (Yehovah-Yireh)'
  },
  {
    word: 'Jehovah-nissi',
    modern_meaning: 'Hebrew: Yahweh-Nissi, meaning "The LORD is my Banner". The altar name Moses built after the defeat of the Amalekites.',
    kjv_context: 'Exodus 17:15',
    strongs_id: 'H3071 (Yehovah-Nissi)'
  },
  {
    word: 'Jehovah-shalom',
    modern_meaning: 'Hebrew: Yahweh-Shalom, meaning "The LORD is Peace". The altar name Gideon built in Ophrah when the Angel of the LORD spoke peace to his soul.',
    kjv_context: 'Judges 6:24',
    strongs_id: 'H3073 (Yehovah-Shalom)'
  },
  {
    word: 'Jehovah-tsidkenu',
    modern_meaning: 'Hebrew: Yahweh-Tsidqenu, meaning "The LORD our Righteousness". Messianic title foretelling Christ as the righteous Branch who justifies His people.',
    kjv_context: 'Jeremiah 23:6; Jeremiah 33:16',
    strongs_id: 'H3072 (Yehovah-Tsidqenu)'
  },
  {
    word: 'Alpha and Omega',
    modern_meaning: 'Greek: Alpha (first letter) and Omega (last letter). Title of God and the glorified Christ signifying the Beginning and the Ending, the Eternal Sovereign over all history.',
    kjv_context: 'Revelation 1:8; Revelation 22:13',
    strongs_id: 'G1 + G5598'
  },
  {
    word: 'Prince of Peace',
    modern_meaning: 'Hebrew: Sar-Shalom. Prophetic Messianic title declaring Christ as the author and dispenser of spiritual peace with God and harmony among nations.',
    kjv_context: 'Isaiah 9:6',
    strongs_id: 'H8269 + H7965'
  },
  {
    word: 'Lion of the tribe of Juda',
    modern_meaning: 'Messianic title depicting Jesus Christ as the victorious King descending from the royal tribe of Judah who prevailed to open the seven seals of God.',
    kjv_context: 'Revelation 5:5',
    strongs_id: 'G3023 + G5443'
  },
  {
    word: 'Lamb of God',
    modern_meaning: 'Greek: Amnos tou Theou. Title of Jesus Christ as the spotless, innocent Passover sacrifice whose shed blood takes away the sin of the world.',
    kjv_context: 'John 1:29; Revelation 5:6',
    strongs_id: 'G286 + G2316'
  },
  {
    word: 'Ancient of days',
    modern_meaning: 'Aramaic: Attiq Yomin. Majestic vision title of God Almighty as the eternal, white-robed Judge sitting on the throne of fiery flames.',
    kjv_context: 'Daniel 7:9; Daniel 7:13',
    strongs_id: 'H6268 + H3118'
  },
  {
    word: 'Gabriel',
    modern_meaning: 'Hebrew: Gavri\'el, meaning "Man of God / God is my Strength". The archangel messenger sent by God to Daniel, Zechariah, and the virgin Mary.',
    kjv_context: 'Daniel 8:16; Luke 1:19; Luke 1:26',
    strongs_id: 'H1403 / G1043 (Gabriel)'
  },
  {
    word: 'Michael',
    modern_meaning: 'Hebrew: Mikha\'el, meaning "Who is like God?". The great archangel and protector of Israel who contends with the dragon in spiritual warfare.',
    kjv_context: 'Daniel 10:13; Jude 1:9; Revelation 12:7',
    strongs_id: 'H4317 / G3394 (Mikael)'
  }
];

console.log(`Starting to seed ${NAMES_AND_PLACES_LEXICON.length} Biblical Names and Places...`);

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

const updatedCount = insertMany(NAMES_AND_PLACES_LEXICON);
console.log(`Successfully inserted / updated ${updatedCount} Biblical names and places.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`Total Lexicon Entries in Database: ${totalCount}`);
console.log(`=======================================================`);
