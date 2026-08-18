const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to database at:', dbPath);
const db = new Database(dbPath);

const RICH_DICTIONARY = [
  // =========================================================================
  // 1. BIBLICAL FIGURES & CHARACTERS
  // =========================================================================
  {
    word: 'Mephibosheth',
    modern_meaning: 'Hebrew: "Exterminating shame / Dispeller of shame". The lame son of Jonathan whom King David received into his royal palace in covenant lovingkindness, allowing him to eat at the king\'s table as his own son.',
    kjv_context: '2 Samuel 4:4; 2 Samuel 9:6-13; 2 Samuel 19:24',
    strongs_id: 'H4648 (Mephibosheth)'
  },
  {
    word: 'Ishbosheth',
    modern_meaning: 'Hebrew: "Man of shame" (also Eshbaal). Youngest son of King Saul proclaimed king over the northern tribes by general Abner for two years before his assassination.',
    kjv_context: '2 Samuel 2:8; 2 Samuel 4:5-12',
    strongs_id: 'H378 (Ish-bosheth)'
  },
  {
    word: 'Uriah',
    modern_meaning: 'Hebrew: Uriyah, meaning "The LORD is my light". Devoted Hittite warrior, one of King David\'s 37 mighty men and husband of Bathsheba, slain on the front lines by David\'s treacherous command.',
    kjv_context: '2 Samuel 11:3; 2 Samuel 23:39; Matthew 1:6',
    strongs_id: 'H222 (Uriyah)'
  },
  {
    word: 'Nabal',
    modern_meaning: 'Hebrew: "Fool / Senseless / Churlish". Wealthy Calebite livestock owner of Carmel who insolently refused hospitality to David\'s men, struck dead by God ten days later.',
    kjv_context: '1 Samuel 25:3; 1 Samuel 25:38',
    strongs_id: 'H5037 (Nabal)'
  },
  {
    word: 'Ittai',
    modern_meaning: 'Hebrew: "With me / Timely". Loyal Philistine commander from Gath who pledged lifelong allegiance to King David during Absalom\'s rebellion: "in what place my lord the king shall be, whether in death or life, even there also will thy servant be."',
    kjv_context: '2 Samuel 15:19-22; 2 Samuel 18:2',
    strongs_id: 'H863 (Ittay)'
  },
  {
    word: 'Ahithophel',
    modern_meaning: 'Hebrew: "Brother of folly". David\'s revered chief counsellor whose advice was regarded "as if a man had enquired at the oracle of God", who defected to Absalom and later hanged himself when his counsel was rejected.',
    kjv_context: '2 Samuel 15:12; 2 Samuel 16:23; 2 Samuel 17:23; Psalm 41:9',
    strongs_id: 'H302 (Achithophel)'
  },
  {
    word: 'Hushai',
    modern_meaning: 'Hebrew: "Quick / Hastening". Loyal Archite friend and counsellor of David who infiltrated Absalom\'s court as a double agent to frustrate Ahithophel\'s strategic advice.',
    kjv_context: '2 Samuel 15:32; 2 Samuel 17:7-14',
    strongs_id: 'H2365 (Chushay)'
  },
  {
    word: 'Ziba',
    modern_meaning: 'Hebrew: "Statue / Plantation". Deceitful servant of the house of Saul who revealed Mephibosheth to David, later falsely slandering Mephibosheth to claim his lands.',
    kjv_context: '2 Samuel 9:2; 2 Samuel 16:1-4; 2 Samuel 19:29',
    strongs_id: 'H6717 (Tsiba)'
  },
  {
    word: 'Barzillai',
    modern_meaning: 'Hebrew: "Man of iron". Wealthy 80-year-old Gileadite elder of Rogelim who supplied food, beds, and provisions to David and his army during Absalom\'s rebellion.',
    kjv_context: '2 Samuel 17:27; 2 Samuel 19:31-39; 1 Kings 2:7',
    strongs_id: 'H1271 (Barzillay)'
  },
  {
    word: 'Adonijah',
    modern_meaning: 'Hebrew: "My Lord is Yahweh". David\'s handsome fourth son who attempted to usurp the throne before Solomon was crowned at Gihon spring.',
    kjv_context: '2 Samuel 3:4; 1 Kings 1:5; 1 Kings 2:24',
    strongs_id: 'H138 (Adoniyah)'
  },
  {
    word: 'Abiathar',
    modern_meaning: 'Hebrew: "Father of abundance". High Priest, son of Ahimelech, who alone escaped Doeg\'s massacre at Nob with the ephod to join David in the wilderness, later deposed by Solomon.',
    kjv_context: '1 Samuel 22:20; 1 Samuel 23:9; 1 Kings 2:27',
    strongs_id: 'H54 (Evyathar)'
  },
  {
    word: 'Manoah',
    modern_meaning: 'Hebrew: "Rest / Quiet". Danite of Zorah and father of Samson who prayed for guidance from the Angel of the LORD concerning raising his Nazarite son.',
    kjv_context: 'Judges 13:2-22',
    strongs_id: 'H4495 (Manoach)'
  },
  {
    word: 'Ichabod',
    modern_meaning: 'Hebrew: "The glory is departed / Where is the glory?". Grandson of Eli born as his mother died upon hearing that the Ark of God was captured by the Philistines.',
    kjv_context: '1 Samuel 4:21; 1 Samuel 14:3',
    strongs_id: 'H350 (I-khavod)'
  },
  {
    word: 'Kish',
    modern_meaning: 'Hebrew: "Bow / Power / Snare". Wealthy Benjamite landowner from Gibeah and father of King Saul.',
    kjv_context: '1 Samuel 9:1; 1 Samuel 14:51; Acts 13:21',
    strongs_id: 'H7027 (Qish) / G2797 (Kis)'
  },
  {
    word: 'Asahel',
    modern_meaning: 'Hebrew: "God has made". Swift-footed nephew of David (brother of Joab and Abishai), "light of foot as a wild roe," slain by Abner in self-defense.',
    kjv_context: '2 Samuel 2:18-23; 2 Samuel 23:24',
    strongs_id: 'H6214 (Asahel)'
  },
  {
    word: 'Gedaliah',
    modern_meaning: 'Hebrew: "Yahweh is great". Godly Jewish governor of Judah appointed by Nebuchadnezzar at Mizpah after Jerusalem\'s fall, assassinated by Ishmael.',
    kjv_context: '2 Kings 25:22-25; Jeremiah 40:5-16',
    strongs_id: 'H1436 (Gedalyahu)'
  },
  {
    word: 'Sanballat',
    modern_meaning: 'Horonite governor of Samaria who bitterly mocked, conspired against, and threatened Nehemiah during the rebuilding of Jerusalem\'s walls.',
    kjv_context: 'Nehemiah 2:10; Nehemiah 4:1; Nehemiah 6:1',
    strongs_id: 'H5571 (Sanballat)'
  },
  {
    word: 'Tobiah',
    modern_meaning: 'Hebrew / Ammonite: "Yahweh is good". Ammonite official and ally of Sanballat who opposed Nehemiah and unlawfully occupied a storeroom in the Temple.',
    kjv_context: 'Nehemiah 2:19; Nehemiah 4:3; Nehemiah 13:4-8',
    strongs_id: 'H2900 (Toviyah)'
  },
  {
    word: 'Geshem',
    modern_meaning: 'Arabian tribal chieftain who allied with Sanballat and Tobiah in plotting against Nehemiah and falsely accusing the Jews of rebellion.',
    kjv_context: 'Nehemiah 2:19; Nehemiah 6:1-6',
    strongs_id: 'H1654 (Geshem)'
  },
  {
    word: 'Vashti',
    modern_meaning: 'Persian: "Beautiful / Best". Queen of Persia who refused King Ahasuerus\' drunken summons to display her beauty before his nobles, resulting in her royal deposition.',
    kjv_context: 'Esther 1:9-19; Esther 2:1',
    strongs_id: 'H2060 (Vashti)'
  },
  {
    word: 'Zeresh',
    modern_meaning: 'Persian: "Gold / Wealthy". Wife of Haman who advised him to erect a 50-cubit gallows for Mordecai, later foretelling Haman\'s certain downfall.',
    kjv_context: 'Esther 5:14; Esther 6:13',
    strongs_id: 'H2238 (Zeresh)'
  },
  {
    word: 'Bigthan',
    modern_meaning: 'Persian chamberlain / palace eunuch who plotted to assassinate King Ahasuerus, exposed by Mordecai and hanged.',
    kjv_context: 'Esther 2:21; Esther 6:2',
    strongs_id: 'H904 (Bigthan)'
  },
  {
    word: 'Teresh',
    modern_meaning: 'Persian royal doorkeeper who conspired with Bigthan to lay hands on King Ahasuerus.',
    kjv_context: 'Esther 2:21; Esther 6:2',
    strongs_id: 'H8657 (Teresh)'
  },
  {
    word: 'Hegai',
    modern_meaning: 'Persian palace eunuch and keeper of the women who showed special favor and provided purified beauty treatments to Esther.',
    kjv_context: 'Esther 2:3; Esther 2:8; Esther 2:15',
    strongs_id: 'H1896 (Hegay)'
  },
  {
    word: 'Eliphaz',
    modern_meaning: 'Hebrew: "God is his strength". Temanite elder and the foremost of Job\'s three friends, who argued that suffering is always the direct penalty for personal sin.',
    kjv_context: 'Job 2:11; Job 4:1; Job 42:7',
    strongs_id: 'H464 (Eliphaz)'
  },
  {
    word: 'Bildad',
    modern_meaning: 'Shuhite companion of Job who defended traditional ancestral wisdom, asserting that Job\'s children died for their sins and urging legalistic repentance.',
    kjv_context: 'Job 2:11; Job 8:1; Job 18:1; Job 42:9',
    strongs_id: 'H1085 (Bildad)'
  },
  {
    word: 'Zophar',
    modern_meaning: 'Naamathite companion of Job who dogmatically condemned Job as a boastful hypocrite deserving even greater punishment from God.',
    kjv_context: 'Job 2:11; Job 11:1; Job 20:1; Job 42:9',
    strongs_id: 'H6691 (Ttsophar)'
  },
  {
    word: 'Elihu',
    modern_meaning: 'Hebrew: "He is my God". Young Buzite who waited respectfully for Job\'s older friends to finish speaking before proclaiming God\'s sovereignty and redemptive purpose in suffering.',
    kjv_context: 'Job 32:2; Job 34:1; Job 36:1',
    strongs_id: 'H453 (Elihu)'
  },
  {
    word: 'Pashur',
    modern_meaning: 'Chief governor in the house of the LORD who struck the prophet Jeremiah and put him in the stocks at the high gate of Benjamin.',
    kjv_context: 'Jeremiah 20:1-6; Jeremiah 38:1',
    strongs_id: 'H6583 (Pashchur)'
  },
  {
    word: 'Hananiah',
    modern_meaning: 'Hebrew: "Yahweh has shown grace". False prophet who broke Jeremiah\'s wooden yoke and prophesied peace within two years, dying within the year as God judged his lies.',
    kjv_context: 'Jeremiah 28:1-17',
    strongs_id: 'H2608 (Chananyah)'
  },
  {
    word: 'Micaiah',
    modern_meaning: 'Hebrew: "Who is like Yahweh?". Courageous prophet imprisoned by Ahab for refusing to compromise, prophesying Ahab\'s death at Ramoth-gilead.',
    kjv_context: '1 Kings 22:8-28; 2 Chronicles 18:7-27',
    strongs_id: 'H4321 (Mikayehu)'
  },
  {
    word: 'Benhadad',
    modern_meaning: 'Syrian dynastic name: "Son of Hadad (storm god)". Kings of Damascus who repeatedly besieged Samaria and fought the kings of Israel (Ahab, Joram).',
    kjv_context: '1 Kings 15:18; 1 Kings 20:1; 2 Kings 6:24; 2 Kings 8:7',
    strongs_id: 'H1130 (Ben-Hadad)'
  },
  {
    word: 'Hazael',
    modern_meaning: 'Hebrew: "God has seen". Syrian officer who smothered sick King Benhadad with a wet cloth, usurped the throne, and cruelly ravaged Israel as Elisha wept in foreknowledge.',
    kjv_context: '1 Kings 19:15; 2 Kings 8:12-15; Amos 1:4',
    strongs_id: 'H2371 (Chazael)'
  },
  {
    word: 'Naaman',
    modern_meaning: 'Hebrew: "Pleasantness". Valiant Syrian army general struck with leprosy, miraculously cleansed when he obeyed Elisha and dipped seven times in the Jordan River.',
    kjv_context: '2 Kings 5:1-19; Luke 4:27',
    strongs_id: 'H5283 (Naaman) / G3497 (Naiman)'
  },
  {
    word: 'Gehazi',
    modern_meaning: 'Hebrew: "Valley of vision". Servant of Elisha whose covetous greed drove him to pursue Naaman for silver and garments, struck with perpetual leprosy.',
    kjv_context: '2 Kings 4:12; 2 Kings 5:20-27; 2 Kings 8:4',
    strongs_id: 'H1518 (Gechazi)'
  },
  {
    word: 'Rabshakeh',
    modern_meaning: 'Assyrian title: Chief cupbearer / Royal field marshal sent by Sennacherib to intimidate Jerusalem, speaking fluent Hebrew to undermine the people\'s trust in Yahweh.',
    kjv_context: '2 Kings 18:17-37; Isaiah 36:2-22',
    strongs_id: 'H7262 (Ravshaqeh)'
  },
  {
    word: 'Tirhakah',
    modern_meaning: 'Egyptian / Ethiopian Pharaoh (Taharqa) of the 25th Dynasty who marched out to wage war against Sennacherib of Assyria, relieving pressure on Jerusalem.',
    kjv_context: '2 Kings 19:9; Isaiah 37:9',
    strongs_id: 'H8640 (Tirhaqah)'
  },
  {
    word: 'Elisabeth',
    modern_meaning: 'Greek / Hebrew: Elisheba ("God is my oath"). Righteous wife of Zechariah the priest, from Aaron\'s daughters, who in her old age conceived and bore John the Baptist.',
    kjv_context: 'Luke 1:5; Luke 1:24; Luke 1:41-45',
    strongs_id: 'G1651 (Elisabet)'
  },
  {
    word: 'Salome',
    modern_meaning: 'Greek: "Peaceful". Wife of Zebedee and mother of the apostles James and John, who ministered to Jesus and was among the first at the empty tomb.',
    kjv_context: 'Mark 15:40; Mark 16:1; Matthew 27:56',
    strongs_id: 'G4539 (Salome)'
  },
  {
    word: 'Joanna',
    modern_meaning: 'Greek / Hebrew: "Yahweh is gracious". Wife of Chuza, Herod Antipas\' household steward, who supported Jesus\' ministry financially and witnessed the empty tomb.',
    kjv_context: 'Luke 8:3; Luke 24:10',
    strongs_id: 'G2489 (Ioanna)'
  },
  {
    word: 'Susanna',
    modern_meaning: 'Greek / Hebrew: Shoshannah ("Lily / Rose"). Devout Galilean disciple who ministered to Jesus and His apostles of her private means.',
    kjv_context: 'Luke 8:3',
    strongs_id: 'G4677 (Sousanna)'
  },
  {
    word: 'Cleopas',
    modern_meaning: 'Greek: "Renowned father". One of the two disciples on the Emmaus road whose eyes were opened to recognize the resurrected Lord as He broke bread.',
    kjv_context: 'Luke 24:18',
    strongs_id: 'G2810 (Kleopas)'
  },
  {
    word: 'Jairus',
    modern_meaning: 'Greek / Hebrew: Yair ("He enlightens / radiates"). Ruler of the Capernaum synagogue whose 12-year-old daughter was raised from the dead by Jesus.',
    kjv_context: 'Mark 5:22; Luke 8:41',
    strongs_id: 'G2383 (Iaeiros)'
  },
  {
    word: 'Agabus',
    modern_meaning: 'Christian prophet from Jerusalem in the book of Acts who foretold the worldwide famine under Claudius and bound his hands with Paul\'s girdle to prophesy his arrest.',
    kjv_context: 'Acts 11:28; Acts 21:10-11',
    strongs_id: 'G13 (Agabos)'
  },
  {
    word: 'Crispus',
    modern_meaning: 'Latin: "Curled". Chief ruler of the Jewish synagogue in Corinth who believed on the Lord with all his house and was personally baptized by Paul.',
    kjv_context: 'Acts 18:8; 1 Corinthians 1:14',
    strongs_id: 'G2921 (Krispos)'
  },
  {
    word: 'Sosthenes',
    modern_meaning: 'Greek: "Safe in strength". Chief ruler of the synagogue at Corinth beaten before Gallio\'s judgment seat, later co-worker with Paul and co-sender of 1 Corinthians.',
    kjv_context: 'Acts 18:17; 1 Corinthians 1:1',
    strongs_id: 'G4988 (Sosthenes)'
  },
  {
    word: 'Gallio',
    modern_meaning: 'Lucius Junius Gallio, Roman proconsul of Achaia (brother of philosopher Seneca) who dismissed Jewish charges against Paul as matters of religious debate.',
    kjv_context: 'Acts 18:12-17',
    strongs_id: 'G1058 (Gallion)'
  },
  {
    word: 'Bernice',
    modern_meaning: 'Greek: "Bringer of victory". Eldest daughter of Herod Agrippa I and sister of King Herod Agrippa II who heard Paul\'s defense at Caesarea.',
    kjv_context: 'Acts 25:13; Acts 25:23; Acts 26:30',
    strongs_id: 'G959 (Bernike)'
  },
  {
    word: 'Drusilla',
    modern_meaning: 'Third daughter of Herod Agrippa I and Jewish wife of Roman governor Antonius Felix before whom Paul reasoned of righteousness, temperance, and judgment.',
    kjv_context: 'Acts 24:24',
    strongs_id: 'G1409 (Drousille)'
  },
  {
    word: 'Publius',
    modern_meaning: 'Latin: "Public / Common". The chief Roman magistrate and landowner of Malta (Melita) who hospitably lodged shipwrecked Paul for three days.',
    kjv_context: 'Acts 28:7-8',
    strongs_id: 'G4196 (Poplios)'
  },
  {
    word: 'Epaphras',
    modern_meaning: 'Faithful minister and missionary who founded the church at Colosse, commended by Paul as "our dear fellowservant" and prayer warrior.',
    kjv_context: 'Colossians 1:7; Colossians 4:12; Philemon 1:23',
    strongs_id: 'G1889 (Epaphras)'
  },
  {
    word: 'Epaphroditus',
    modern_meaning: 'Greek: "Handsome / Charming / Dedicated to Aphrodite". Philippian delegate who brought financial aid to imprisoned Paul in Rome and nearly died of sickness in ministry.',
    kjv_context: 'Philippians 2:25-30; Philippians 4:18',
    strongs_id: 'G1891 (Epaphroditos)'
  },
  {
    word: 'Tychicus',
    modern_meaning: 'Greek: "Fortunate / Chance". Trusted Asian companion of Paul who delivered the Epistles to the Ephesians, Colossians, and Titus.',
    kjv_context: 'Acts 20:4; Ephesians 6:21; Colossians 4:7; 2 Timothy 4:12',
    strongs_id: 'G5190 (Tuchikos)'
  },
  {
    word: 'Trophimus',
    modern_meaning: 'Greek: "Nourishing / Foster-child". Ephesian Gentile Christian who accompanied Paul to Jerusalem, later left sick at Miletus.',
    kjv_context: 'Acts 20:4; Acts 21:29; 2 Timothy 4:20',
    strongs_id: 'G5161 (Trophimos)'
  },
  {
    word: 'Erastus',
    modern_meaning: 'Greek: "Beloved". City treasurer / chamberlain of Corinth and Christian co-laborer with Paul in Ephesus and Macedonia.',
    kjv_context: 'Acts 19:22; Romans 16:23; 2 Timothy 4:20',
    strongs_id: 'G2037 (Erastos)'
  },
  {
    word: 'Gaius',
    modern_meaning: 'Prominent early Christian name in Acts, Romans, Corinthians, and 3 John: Gaius of Corinth (Paul\'s host), Gaius of Derbe, and Gaius the beloved recipient of 3 John.',
    kjv_context: 'Acts 19:29; Romans 16:23; 1 Corinthians 1:14; 3 John 1:1',
    strongs_id: 'G1050 (Gaios)'
  },
  {
    word: 'Aristarchus',
    modern_meaning: 'Greek: "Best ruler". Macedonian Christian of Thessalonica who was dragged into the Ephesian amphitheater and shared Paul\'s imprisonment in Rome.',
    kjv_context: 'Acts 19:29; Acts 27:2; Colossians 4:10; Philemon 1:24',
    strongs_id: 'G708 (Aristarchos)'
  },
  {
    word: 'Demas',
    modern_meaning: 'Former co-worker of Paul who abandoned him during his final Roman imprisonment, "having loved this present world."',
    kjv_context: 'Colossians 4:14; Philemon 1:24; 2 Timothy 4:10',
    strongs_id: 'G1214 (Demas)'
  },
  {
    word: 'Diotrephes',
    modern_meaning: 'Greek: "Nourished by Zeus". Proud, dictatorial church leader rebuked by the Apostle John for loving the preeminence, rejecting apostolic letters, and excommunicating brethren.',
    kjv_context: '3 John 1:9-10',
    strongs_id: 'G1361 (Diotrephes)'
  },
  {
    word: 'Aholiab',
    modern_meaning: 'Hebrew: "Father\'s tent". Master engraver and weaver from the tribe of Dan appointed alongside Bezalel to craft the Tabernacle.',
    kjv_context: 'Exodus 31:6; Exodus 35:34; Exodus 38:23',
    strongs_id: 'H171 (Oholiab)'
  },

  // =========================================================================
  // 2. SACRED GEOGRAPHY, CITIES & WATERS
  // =========================================================================
  {
    word: 'Moriah',
    modern_meaning: 'Hebrew: "Seen of Yahweh / Chosen of the LORD". Sacred mountain ridge where Abraham offered Isaac and where Solomon built the First Temple in Jerusalem.',
    kjv_context: 'Genesis 22:2; 2 Chronicles 3:1',
    strongs_id: 'H4179 (Moriyyah)'
  },
  {
    word: 'Ai',
    modern_meaning: 'Hebrew: "Heap of ruins". Royal Canaanite hill fortress east of Bethel where Israel suffered defeat due to Achan\'s hidden sin before conquering it by ambush.',
    kjv_context: 'Genesis 12:8; Joshua 7:2; Joshua 8:28',
    strongs_id: 'H5857 (Ay)'
  },
  {
    word: 'Mizpah',
    modern_meaning: 'Hebrew: "Watchtower". National assembly place of Israel in Benjamin where Samuel led national repentance, prayed for victory over Philistines, and anointed Saul.',
    kjv_context: 'Genesis 31:49; Judges 20:1; 1 Samuel 7:5; 1 Samuel 10:17',
    strongs_id: 'H4709 (Mitspah)'
  },
  {
    word: 'Nob',
    modern_meaning: 'Hebrew: "High place". City of priests in Benjamin where David ate the shewbread and received Goliath\'s sword, later destroyed by Doeg the Edomite.',
    kjv_context: '1 Samuel 21:1; 1 Samuel 22:19; Isaiah 10:32',
    strongs_id: 'H5011 (Nov)'
  },
  {
    word: 'Anathoth',
    modern_meaning: 'Levitical priest city in the territory of Benjamin, birthplace and hometown of the prophet Jeremiah.',
    kjv_context: 'Joshua 21:18; Jeremiah 1:1; Jeremiah 32:7',
    strongs_id: 'H6068 (Anathoth)'
  },
  {
    word: 'Engedi',
    modern_meaning: 'Hebrew: "Spring of the young goat". Lush desert oasis and canyon on the western shore of the Dead Sea with freshwater waterfalls and caves where David hid from King Saul.',
    kjv_context: 'Joshua 15:62; 1 Samuel 23:29; 1 Samuel 24:1; Song of Solomon 1:14',
    strongs_id: 'H5872 (En-Gedi)'
  },
  {
    word: 'Jezreel',
    modern_meaning: 'Hebrew: "God will sow". Fertile northern valley and royal winter residence of King Ahab and Jezebel, site of Naboth\'s vineyard and Jehu\'s purge.',
    kjv_context: 'Joshua 19:18; 1 Kings 21:1; 2 Kings 9:10; Hosea 1:4',
    strongs_id: 'H3157 (Yizreel)'
  },
  {
    word: 'Megiddo',
    modern_meaning: 'Hebrew: "Place of crowds / Fortified hill". Strategic fortress overlooking the Valley of Jezreel, site of famous ancient battles, giving its name to Armageddon (Har Megiddo).',
    kjv_context: 'Joshua 12:21; Judges 5:19; 2 Kings 23:29; Revelation 16:16',
    strongs_id: 'H4023 (Megiddo)'
  },
  {
    word: 'Beth-shan',
    modern_meaning: 'Hebrew: "House of security". Ancient Canaanite city at the junction of the Jezreel and Jordan valleys where Philistines fastened the bodies of Saul and his sons to the wall.',
    kjv_context: 'Joshua 17:11; 1 Samuel 31:10; 1 Kings 4:12',
    strongs_id: 'H1052 (Beyth Shean)'
  },
  {
    word: 'Tirzah',
    modern_meaning: 'Hebrew: "Pleasantness / Delight". Beautiful northern hill city that served as the capital of the Northern Kingdom of Israel from Jeroboam to Omri before Samaria was built.',
    kjv_context: '1 Kings 14:17; 1 Kings 16:8; Song of Solomon 6:4',
    strongs_id: 'H8656 (Tirtsah)'
  },
  {
    word: 'Kadesh-barnea',
    modern_meaning: 'Desert oasis sanctuary on the southern border of Canaan where Israel camped 38 years after the ten spies brought back an unbelieving report.',
    kjv_context: 'Numbers 13:26; Numbers 32:8; Deuteronomy 1:19',
    strongs_id: 'H6947 (Qadesh Barnea)'
  },
  {
    word: 'Mount Hor',
    modern_meaning: 'Mountain on the border of Edom where Aaron the High Priest was stripped of his priestly vestments, died, and was buried.',
    kjv_context: 'Numbers 20:22-28; Numbers 33:38',
    strongs_id: 'H2023 (Hor)'
  },
  {
    word: 'Nebo',
    modern_meaning: 'Hebrew / Babylonian: Peak in the Abarim range east of the Jordan in Moab (Mount Nebo / Pisgah) from which Moses viewed the Promised Land and died.',
    kjv_context: 'Numbers 32:3; Deuteronomy 34:1; Isaiah 15:2',
    strongs_id: 'H5015 (Nevo)'
  },
  {
    word: 'Pisgah',
    modern_meaning: 'Hebrew: "Cleft / Summit". Prominent ridge of Mount Nebo overlooking the Jordan Valley and Jericho where Moses looked out over the whole land before his death.',
    kjv_context: 'Numbers 21:20; Deuteronomy 3:27; Deuteronomy 34:1',
    strongs_id: 'H6449 (Pisgah)'
  },
  {
    word: 'Gerizim',
    modern_meaning: 'Mountain in Samaria south of Shechem from which the six tribes proclaimed the blessings of the Covenant, later site of the Samaritan temple.',
    kjv_context: 'Deuteronomy 11:29; Deuteronomy 27:12; John 4:20',
    strongs_id: 'H1630 (Gerizim) / G1059'
  },
  {
    word: 'Ebal',
    modern_meaning: 'Barren, rocky mountain north of Shechem opposite Gerizim from which the curses of the Law were pronounced upon covenant-breakers.',
    kjv_context: 'Deuteronomy 11:29; Deuteronomy 27:13; Joshua 8:30',
    strongs_id: 'H5858 (Eval)'
  },
  {
    word: 'Gilboa',
    modern_meaning: 'Hebrew: "Swelling fountain". Ridge overlooking the Jezreel Valley where King Saul and Jonathan were defeated and killed by Philistines.',
    kjv_context: '1 Samuel 28:4; 1 Samuel 31:1; 2 Samuel 1:21',
    strongs_id: 'H1533 (Gilboa)'
  },
  {
    word: 'Tabor',
    modern_meaning: 'Hebrew: "Mound / Height". Distinctive dome mountain rising 1,800 feet in Lower Galilee where Deborah and Barak gathered 10,000 troops, traditional site of the Transfiguration.',
    kjv_context: 'Joshua 19:22; Judges 4:6; Psalm 89:12; Jeremiah 46:18',
    strongs_id: 'H8396 (Tavor)'
  },
  {
    word: 'Kidron',
    modern_meaning: 'Hebrew: "Dark / Turbid stream". Deep canyon brook east of Jerusalem separating the Temple Mount from the Mount of Olives, crossed by David fleeing Absalom and Jesus entering Gethsemane.',
    kjv_context: '2 Samuel 15:23; 1 Kings 15:13; 2 Kings 23:4; John 18:1',
    strongs_id: 'H6939 (Qidron) / G2748 (Kedron)'
  },
  {
    word: 'Cherith',
    modern_meaning: 'Hebrew: "Cut / Gorge". Secluded ravine east of the Jordan where Elijah hid during the three-and-a-half-year drought and was fed bread and flesh by ravens.',
    kjv_context: '1 Kings 17:3-5',
    strongs_id: 'H3747 (Kerith)'
  },
  {
    word: 'Kishon',
    modern_meaning: 'Winding perennial river flowing through the Jezreel plain into the Mediterranean near Mount Carmel where Sisera\'s chariots bogged down and where Elijah slew Baal\'s prophets.',
    kjv_context: 'Judges 4:7; Judges 5:21; 1 Kings 18:40',
    strongs_id: 'H7028 (Qishon)'
  },
  {
    word: 'Jabbok',
    modern_meaning: 'Hebrew: "Pouring out". Tributary river of the Jordan in Gilead where Jacob wrestled through the night with the Angel of God and was renamed Israel.',
    kjv_context: 'Genesis 32:22; Numbers 21:24; Deuteronomy 2:37',
    strongs_id: 'H2999 (Yabboq)'
  },
  {
    word: 'Arnon',
    modern_meaning: 'Hebrew: "Roaring stream". Deep, rugged canyon gorge and river forming the ancient boundary between Moab and the Amorites (later Reuben).',
    kjv_context: 'Numbers 21:13; Deuteronomy 2:24; Isaiah 16:2',
    strongs_id: 'H769 (Arnon)'
  },
  {
    word: 'Chinnereth',
    modern_meaning: 'Hebrew: "Harp-shaped" (from kinnor). The Old Testament name for the Sea of Galilee, named for its harp-like shape.',
    kjv_context: 'Numbers 34:11; Joshua 12:3; Joshua 19:35',
    strongs_id: 'H3672 (Kinnereth)'
  },
  {
    word: 'Gennesaret',
    modern_meaning: 'Fertile crescent plain on the northwest shore of the Sea of Galilee, and another name for the Lake of Galilee where Jesus landed and healed all who touched His garment.',
    kjv_context: 'Matthew 14:34; Mark 6:53; Luke 5:1',
    strongs_id: 'G1082 (Gennesaret)'
  },
  {
    word: 'Tiberias',
    modern_meaning: 'Roman city built on the western shore of the Sea of Galilee by Herod Antipas in honor of Emperor Tiberius, giving its name to the Sea of Tiberias.',
    kjv_context: 'John 6:1; John 6:23; John 21:1',
    strongs_id: 'G5085 (Tiberias)'
  },
  {
    word: 'Salt Sea',
    modern_meaning: 'The biblical name for the Dead Sea (also Sea of the Plain / East Sea), a landlocked, mineral-saturated body of water at the southern end of the Jordan Valley.',
    kjv_context: 'Genesis 14:3; Numbers 34:12; Joshua 3:16',
    strongs_id: 'H4417 + H3220 (Yam HaMelach)'
  },
  {
    word: 'Sihor',
    modern_meaning: 'Hebrew: "Black / Turbid water". The eastern branch of the River Nile / Shihor in Egypt, or the river of Egypt.',
    kjv_context: 'Joshua 13:3; 1 Chronicles 13:5; Isaiah 23:3; Jeremiah 2:18',
    strongs_id: 'H7883 (Shichor)'
  },
  {
    word: 'Chebar',
    modern_meaning: 'Hebrew: "Grand / Lengthy". A major canal / river in Babylonia where Jewish exiles dwelt and where the prophet Ezekiel saw his glorious vision of the cherubim and throne of God.',
    kjv_context: 'Ezekiel 1:1; Ezekiel 1:3; Ezekiel 10:15',
    strongs_id: 'H3529 (Kebar)'
  },
  {
    word: 'Ashdod',
    modern_meaning: 'Fortified Philistine coastal city where the Ark of the Covenant was placed in the temple of Dagon (causing Dagon\'s statue to fall face down), known in the NT as Azotus.',
    kjv_context: 'Joshua 11:22; 1 Samuel 5:1; Acts 8:40',
    strongs_id: 'H795 (Ashdod) / G108 (Azotos)'
  },
  {
    word: 'Ashkelon',
    modern_meaning: 'Philistine seaport city south of Ashdod where Samson slew thirty Philistines for their garments.',
    kjv_context: 'Judges 1:18; Judges 14:19; 1 Samuel 6:17',
    strongs_id: 'H831 (Ashqelon)'
  },
  {
    word: 'Ekron',
    modern_meaning: 'Northernmost city of the five Philistine lordships, famous for the shrine of Baal-zebub ("lord of flies").',
    kjv_context: 'Joshua 13:3; 1 Samuel 5:10; 2 Kings 1:2',
    strongs_id: 'H6138 (Eqron)'
  },
  {
    word: 'Gath',
    modern_meaning: 'Philistine fortress city, hometown of the giant Goliath and where David feigned madness before King Achish.',
    kjv_context: '1 Samuel 17:4; 1 Samuel 21:10; 2 Samuel 1:20',
    strongs_id: 'H1661 (Gath)'
  },
  {
    word: 'Shushan',
    modern_meaning: 'Hebrew / Persian: Susa ("Lily"). Ancient imperial palace capital of the Persian Empire where Nehemiah served as cupbearer and Queen Esther saved the Jewish people.',
    kjv_context: 'Nehemiah 1:1; Esther 1:2; Daniel 8:2',
    strongs_id: 'H7800 (Shushan)'
  },
  {
    word: 'Zarephath',
    modern_meaning: 'Hebrew: "Smelting workshop" (Greek: Sarepta). Phoenician coastal village between Tyre and Sidon where Elijah stayed with a poor widow whose barrel of meal and cruse of oil never failed.',
    kjv_context: '1 Kings 17:9-10; Luke 4:26',
    strongs_id: 'H6886 (Ttsarephath) / G4558 (Sarepta)'
  },
  {
    word: 'Troas',
    modern_meaning: 'Major Aegean seaport in northwest Asia Minor near ancient Troy where Paul received the Macedonian vision ("Come over into Macedonia, and help us") and raised Eutychus from the dead.',
    kjv_context: 'Acts 16:8-11; Acts 20:5-12; 2 Timothy 4:13',
    strongs_id: 'G5174 (Troas)'
  },
  {
    word: 'Iconium',
    modern_meaning: 'Key commercial city of Lycaonia in central Asia Minor where Paul and Barnabas preached boldly in the synagogue and fled an assassination plot.',
    kjv_context: 'Acts 13:51; Acts 14:1; 2 Timothy 3:11',
    strongs_id: 'G2430 (Ikonion)'
  },
  {
    word: 'Lystra',
    modern_meaning: 'City of Lycaonia where Paul healed a crippled man, where locals hailed Paul and Barnabas as Mercury and Jupiter, and where Paul was stoned and left for dead; hometown of Timothy.',
    kjv_context: 'Acts 14:6-19; Acts 16:1; 2 Timothy 3:11',
    strongs_id: 'G3082 (Lustra)'
  },
  {
    word: 'Derbe',
    modern_meaning: 'City of southeastern Lycaonia where Paul and Barnabas preached the Gospel, made many disciples, and returned strengthening churches.',
    kjv_context: 'Acts 14:6; Acts 14:20; Acts 16:1',
    strongs_id: 'G1191 (Derbe)'
  },
  {
    word: 'Perga',
    modern_meaning: 'Capital city of Pamphylia on the Cestrus River where John Mark departed from Paul and Barnabas to return to Jerusalem.',
    kjv_context: 'Acts 13:13; Acts 14:25',
    strongs_id: 'G4011 (Perge)'
  },
  {
    word: 'Paphos',
    modern_meaning: 'Capital of Cyprus on the western coast where Roman proconsul Sergius Paulus was converted after Paul struck the sorcerer Elymas (Bar-jesus) blind.',
    kjv_context: 'Acts 13:6-13',
    strongs_id: 'G3974 (Paphos)'
  },
  {
    word: 'Salamis',
    modern_meaning: 'Seaport city on the east coast of Cyprus where Paul and Barnabas began their first missionary journey preaching in the Jewish synagogues.',
    kjv_context: 'Acts 13:5',
    strongs_id: 'G4529 (Salamis)'
  },
  {
    word: 'Neapolis',
    modern_meaning: 'Greek: "New city". Seaport of Philippi in Macedonia where Paul first set foot on European soil after sailing from Troas.',
    kjv_context: 'Acts 16:11',
    strongs_id: 'G3496 (Neapolis)'
  },
  {
    word: 'Cenchrea',
    modern_meaning: 'The eastern port of Corinth on the Saronic Gulf where Paul had his hair shorn under a vow, and home of deaconess Phoebe.',
    kjv_context: 'Acts 18:18; Romans 16:1',
    strongs_id: 'G2747 (Kegchreai)'
  },
  {
    word: 'Smyrna',
    modern_meaning: 'Wealthy Aegean commercial city, home to one of the seven churches of Revelation — the persecuted church promised the "crown of life."',
    kjv_context: 'Revelation 1:11; Revelation 2:8',
    strongs_id: 'G4667 (Smurna)'
  },
  {
    word: 'Pergamos',
    modern_meaning: 'Magnificent center of emperor worship in Mysia, home of the church in Revelation "where Satan\'s seat is," rebuked for holding the doctrine of Balaam.',
    kjv_context: 'Revelation 1:11; Revelation 2:12',
    strongs_id: 'G4010 (Pergamos)'
  },
  {
    word: 'Thyatira',
    modern_meaning: 'Macedonian trade guild city famed for purple dyed cloth (Lydia\'s home), church in Revelation rebuked for tolerating the false prophetess Jezebel.',
    kjv_context: 'Acts 16:14; Revelation 1:11; Revelation 2:18',
    strongs_id: 'G2363 (Thuateira)'
  },
  {
    word: 'Sardis',
    modern_meaning: 'Ancient wealthy capital of Lydia in Asia Minor, church in Revelation that had "a name that thou livest, and art dead."',
    kjv_context: 'Revelation 1:11; Revelation 3:1',
    strongs_id: 'G4554 (Sardeis)'
  },
  {
    word: 'Philadelphia',
    modern_meaning: 'Greek: "Brotherly love". City in Lydia, home of the faithful church in Revelation to whom Christ set an "open door, and no man can shut it."',
    kjv_context: 'Revelation 1:11; Revelation 3:7',
    strongs_id: 'G5359 (Philadelpheia)'
  },
  {
    word: 'Laodicea',
    modern_meaning: 'Wealthy banking and medical center in the Lycus Valley famed for black wool and eye salve, the "lukewarm" church in Revelation vomited out of Christ\'s mouth.',
    kjv_context: 'Colossians 2:1; Colossians 4:15; Revelation 1:11; Revelation 3:14',
    strongs_id: 'G2993 (Laodikeia)'
  },
  {
    word: 'Colosse',
    modern_meaning: 'Phrygian city on the Lycus River near Laodicea, home of the church founded by Epaphras and recipient of Paul\'s Epistle to the Colossians.',
    kjv_context: 'Colossians 1:2',
    strongs_id: 'G2857 (Kolossai)'
  },
  {
    word: 'Miletus',
    modern_meaning: 'Ancient Ionian seaport south of Ephesus where Paul delivered his emotional farewell address to the Ephesian elders in Acts 20.',
    kjv_context: 'Acts 20:15-38; 2 Timothy 4:20',
    strongs_id: 'G3399 (Miletos)'
  },
  {
    word: 'Melita',
    modern_meaning: 'Modern island of Malta south of Sicily where Paul was shipwrecked, bit by a deadly viper without harm, and healed the father of Publius.',
    kjv_context: 'Acts 28:1',
    strongs_id: 'G3194 (Melite)'
  },
  {
    word: 'Syracuse',
    modern_meaning: 'Prominent Greek seaport capital of Sicily where Paul\'s ship from Malta stayed three days on his final voyage to Rome.',
    kjv_context: 'Acts 28:12',
    strongs_id: 'G4946 (Surakousai)'
  },
  {
    word: 'Puteoli',
    modern_meaning: 'Leading Roman seaport in the Bay of Naples (modern Pozzuoli) where Paul disembarked in Italy and stayed seven days with Christian brethren.',
    kjv_context: 'Acts 28:13',
    strongs_id: 'G4223 (Potioloi)'
  },
  {
    word: 'Appii Forum',
    modern_meaning: 'Market town and postal station 43 miles south of Rome on the Appian Way where Roman Christians walked out to meet and encourage Paul.',
    kjv_context: 'Acts 28:15',
    strongs_id: 'G675 (Appiou phoron)'
  },
  {
    word: 'Three Taverns',
    modern_meaning: 'Waystation and inn 33 miles south of Rome on the Appian Way where a second group of believers met Paul, causing him to thank God and take courage.',
    kjv_context: 'Acts 28:15',
    strongs_id: 'G5149 (Treis tabernai)'
  },

  // =========================================================================
  // 3. SACRED ARTEFACTS, IMPLEMENTS & TEMPLE ARCHITECTURE
  // =========================================================================
  {
    word: 'Nehushtan',
    modern_meaning: 'Hebrew: "A piece of brass / worthless copper thing". The contemptuous name King Hezekiah gave to Moses\' brazen serpent when he smashed it because Israel burned incense to it as an idol.',
    kjv_context: '2 Kings 18:4; Numbers 21:9',
    strongs_id: 'H5180 (Nechushtan)'
  },
  {
    word: 'Red Heifer',
    modern_meaning: 'A rare, perfectly red cow without blemish or ever bearing a yoke, sacrificed outside the camp; its ashes were mixed with water to make the Water of Separation for purification from defilement of death.',
    kjv_context: 'Numbers 19:2-10; Hebrews 9:13',
    strongs_id: 'H6510 + H122 (Parah Adummah)'
  },
  {
    word: 'Water of Separation',
    modern_meaning: 'Purification water containing the ashes of the Red Heifer, cedar wood, hyssop, and scarlet wool, sprinkled on individuals defiled by contact with a dead corpse.',
    kjv_context: 'Numbers 19:9; Numbers 19:21; Numbers 31:23',
    strongs_id: 'H4325 + H5079 (Mey Niddah)'
  },
  {
    word: 'Alabaster box',
    modern_meaning: 'A sealed vessel of fine translucent white gypsum/calcite containing extremely costly ointment (pure spikenard), broken open to pour perfume upon Jesus.',
    kjv_context: 'Matthew 26:7; Mark 14:3; Luke 7:37',
    strongs_id: 'G211 (alabastron)'
  },
  {
    word: 'Solomon\'s porch',
    modern_meaning: 'The magnificent covered eastern colonnade and portico of Herod\'s Temple overlooking the Kidron Valley where Jesus walked and the early church gathered for prayer.',
    kjv_context: 'John 10:23; Acts 3:11; Acts 5:12',
    strongs_id: 'G4764 (stoa)'
  },
  {
    word: 'Beautiful gate',
    modern_meaning: 'The ornate, massive Corinthian bronze temple gate (Nicanor Gate) where Peter and John commanded the lifelong lame beggar to walk in the name of Jesus Christ.',
    kjv_context: 'Acts 3:2; Acts 3:10',
    strongs_id: 'G5611 + G4439 (Thura horaia)'
  },
  {
    word: 'Weaver\'s beam',
    modern_meaning: 'The heavy wooden roller/shaft of an ancient weaving loom to which the giant Goliath\'s massive spear shaft was compared.',
    kjv_context: '1 Samuel 17:7; 2 Samuel 21:19; 1 Chronicles 20:5',
    strongs_id: 'H4500 (manor)'
  },
  {
    word: 'Upper millstone',
    modern_meaning: 'The top rotating stone ("the rider") of a hand mill used to crush grain; a woman of Thebez dropped an upper millstone on Abimelech\'s skull.',
    kjv_context: 'Deuteronomy 24:6; Judges 9:53; 2 Samuel 11:21',
    strongs_id: 'H7383 (rekev)'
  },
  {
    word: 'Nether millstone',
    modern_meaning: 'The stationary, heavy bottom stone on which grain was crushed; used in Job 41:24 to describe the hardened, impenetrable heart of Leviathan.',
    kjv_context: 'Deuteronomy 24:6; Job 41:24',
    strongs_id: 'H8482 + H7347 (Tachtith Rechayim)'
  },
  {
    word: 'Distaff',
    modern_meaning: 'A cleft staff or rod holding unspun wool or flax fibers from which thread is drawn during hand-spinning (Proverbs 31:19 virtuous woman).',
    kjv_context: 'Proverbs 31:19',
    strongs_id: 'H3601 (kishor)'
  },
  {
    word: 'Spindle',
    modern_meaning: 'A weighted handheld twirling pin used to twist spun fibers into yarn and wind the thread onto a bobbin.',
    kjv_context: 'Proverbs 31:19',
    strongs_id: 'H6418 (pelek)'
  },
  {
    word: 'Golden plate',
    modern_meaning: 'A plate of pure gold engraved like a seal with "HOLINESS TO THE LORD," tied with blue lace to the forefront of the High Priest\'s mitre / turban.',
    kjv_context: 'Exodus 28:36; Exodus 39:30; Leviticus 8:9',
    strongs_id: 'H6731 (tsits)'
  },
  {
    word: 'Holy of holies',
    modern_meaning: 'Hebrew: "Qodesh HaQodashim" (Most Holy Place). The innermost chamber of the Tabernacle and Temple behind the veil, containing the Ark of the Covenant, entered only once a year on Yom Kippur.',
    kjv_context: 'Exodus 26:34; 1 Kings 6:16; Hebrews 9:3',
    strongs_id: 'H6944 + H6944 / G40 + G40 (Hagia Hagion)'
  },
  {
    word: 'Outer court',
    modern_meaning: 'The open enclosure surrounding the Tabernacle / Temple where the brazen altar of sacrifice and laver stood, accessible to Israelite worshippers.',
    kjv_context: 'Exodus 27:9; Ezekiel 40:17; Revelation 11:2',
    strongs_id: 'H2691 (chatser) / G833 (aule)'
  },
  {
    word: 'Inner court',
    modern_meaning: 'The elevated enclosure of the Temple designated specifically for priests to minister before the altar and enter the sanctuary.',
    kjv_context: '1 Kings 6:36; Ezekiel 40:27',
    strongs_id: 'H2691 + H6442'
  },
  {
    word: 'Winefat',
    modern_meaning: 'KJV spelling of "wine vat" — the lower collection basin hollowed into stone beneath the winepress where squeezed grape juice flowed.',
    kjv_context: 'Isaiah 63:2; Mark 12:1',
    strongs_id: 'H3342 (yeqev) / G5276 (hupolênion)'
  }
];

console.log(`Starting insertion of ${RICH_DICTIONARY.length} master rich entries...`);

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

const updatedCount = insertMany(RICH_DICTIONARY);
console.log(`Successfully seeded ${updatedCount} entries into dictionary.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`NEW TOTAL DICTIONARY ENTRIES IN DATABASE: ${totalCount}`);
console.log(`=======================================================`);
