const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to database at:', dbPath);
const db = new Database(dbPath);

const CONTEXTUAL_ENTRIES = [
  // =========================================================================
  // 1. CONTEXTUAL BIBLICAL IDIOMS & PROPHETIC METAPHORS
  // =========================================================================
  {
    word: 'gird up the loins',
    modern_meaning: 'Ancient Near Eastern practice of gathering the flowing lower folds of a long tunic and securing them into a leather belt to run, work, or battle unhindered. Biblically: a call to mental readiness, resolute courage, and spiritual vigilance ("gird up the loins of your mind, be sober" - 1 Peter 1:13; Job 38:3).',
    kjv_context: '1 Peter 1:13; Job 38:3; Job 40:7; 2 Kings 4:29; 2 Kings 9:1',
    strongs_id: 'H2296 (chagar) + H2504 (chalats) / G328 (anazonnumi)'
  },
  {
    word: 'gird up your loins',
    modern_meaning: 'Biblical idiom commanding full spiritual readiness, focus, and resolute preparation for divine service or trials ("gird up your loins, and arise, and speak unto them" - Jeremiah 1:17; 1 Peter 1:13).',
    kjv_context: 'Jeremiah 1:17; 1 Peter 1:13; Luke 12:35',
    strongs_id: 'H2296 (chagar) / G328 (anazonnumi)'
  },
  {
    word: 'apple of the eye',
    modern_meaning: 'Hebrew "ishon" ("little man of the eye" / the pupil): The most delicate, vulnerable, and reflexively guarded part of the human eye; used as a tender metaphor for God\'s intimate, fiercely protective love and care for His people: "He kept him as the apple of his eye" (Deuteronomy 32:10; Psalm 17:8; Proverbs 7:2; Zechariah 2:8).',
    kjv_context: 'Deuteronomy 32:10; Psalm 17:8; Proverbs 7:2; Zechariah 2:8; Lamentations 2:18',
    strongs_id: 'H380 (ishon) + H5869 (ayin)'
  },
  {
    word: 'apple of his eye',
    modern_meaning: 'The pupil of the eye — metaphor for that which is cherished above all else and guarded with supreme tenderness and vigilance by God (Deuteronomy 32:10; Zechariah 2:8: "he that toucheth you toucheth the apple of his eye").',
    kjv_context: 'Deuteronomy 32:10; Zechariah 2:8',
    strongs_id: 'H380 (ishon) + H5869 (ayin)'
  },
  {
    word: 'strain at a gnat',
    modern_meaning: '"Ye blind guides, which strain at a gnat, and swallow a camel" (Matthew 23:24). The Pharisaic custom of filtering drinking wine through fine muslin to avoid swallowing a minute unclean insect (Leviticus 11:20), while metaphorically gulping down a massive unclean camel. Jesus\' vivid proverb exposing religious hypocrisy that obsesses over trivial rules while trampling justice, mercy, and faith.',
    kjv_context: 'Matthew 23:24',
    strongs_id: 'G1368 (diulizo) + G2971 (konops)'
  },
  {
    word: 'blind guides',
    modern_meaning: 'Jesus\' severe rebuke of spiritual hypocrites and legalistic religious leaders who claimed moral authority to lead the spiritually blind, yet were themselves spiritually blind and led their followers into ruin: "if the blind lead the blind, both shall fall into the ditch" (Matthew 15:14; Matthew 23:16, 24).',
    kjv_context: 'Matthew 23:16, 24; Matthew 15:14',
    strongs_id: 'G5185 (tuphlos) + G3595 (hodegos)'
  },
  {
    word: 'heap coals of fire',
    modern_meaning: '"If thine enemy hunger, feed him; if he thirst, give him drink: for in so doing thou shalt heap coals of fire on his head" (Proverbs 25:21-22; Romans 12:20). An ancient Egyptian and Semitic custom of carrying a pan of burning coals on one\'s head as a public token of deep repentance; overcoming malice by responding with radical, unexpected kindness that burns through an enemy\'s hostility and induces heartfelt conviction and reconciliation.',
    kjv_context: 'Proverbs 25:22; Romans 12:20',
    strongs_id: 'H1513 (gechalim) / G440 (anthrax)'
  },
  {
    word: 'signs of the times',
    modern_meaning: 'The discernible historical, spiritual, moral, and prophetic events and indicators that signal the unfolding of God\'s divine timetable and the approaching of the Messianic kingdom (Matthew 16:3).',
    kjv_context: 'Matthew 16:3',
    strongs_id: 'G4592 (semeion) + G2540 (kairos)'
  },
  {
    word: 'beauty for ashes',
    modern_meaning: '"To appoint unto them that mourn in Zion, to give unto them beauty for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness" (Isaiah 61:3). Prophetic promise of the Messiah replacing the dust and ashes of grief and repentance with the festive, royal garland/crown of divine redemption and triumphant joy.',
    kjv_context: 'Isaiah 61:3',
    strongs_id: 'H6287 (peer) + H665 (epher)'
  },
  {
    word: 'garment of praise',
    modern_meaning: 'A spiritual mantle and posture of celebratory, grateful worship that displaces depression, heaviness of heart, and spiritual sorrow through the joy of the LORD (Isaiah 61:3).',
    kjv_context: 'Isaiah 61:3',
    strongs_id: 'H4636 (maateh) + H8416 (tehillah)'
  },
  {
    word: 'oil of gladness',
    modern_meaning: 'Perfumed, fragrant olive oil poured upon the heads of honored guests at joyful banquets; used as a metaphor for divine favor, exaltation, and the supreme joyous anointing of the Holy Spirit upon the Messiah and His saints (Psalm 45:7; Isaiah 61:3; Hebrews 1:9).',
    kjv_context: 'Psalm 45:7; Isaiah 61:3; Hebrews 1:9',
    strongs_id: 'H8081 (shemen) + H8342 (sason) / G1637 (elaion) + G20 (agalliasis)'
  },
  {
    word: 'shadow of turning',
    modern_meaning: '"Every good gift and every perfect gift is from above, and cometh down from the Father of lights, with whom is no variableness, neither shadow of turning" (James 1:17). An astronomical metaphor: unlike celestial bodies (sun, moon, stars) whose positions and shadows constantly shift, God\'s perfect nature, righteous character, and generous love never change.',
    kjv_context: 'James 1:17',
    strongs_id: 'G644 (aposkiasma) + G5157 (trope)'
  },
  {
    word: 'author and finisher of our faith',
    modern_meaning: 'Greek "archegos" (pioneer, originator, trailblazer) and "teleiotes" (completer, perfecter, finisher): Jesus Christ, who initiates saving faith in the believer\'s heart, sustains it through every trial, and will bring it to glorious consummation and perfection (Hebrews 12:2).',
    kjv_context: 'Hebrews 12:2',
    strongs_id: 'G747 (archegos) + G5051 (teleiotes)'
  },
  {
    word: 'weeping and gnashing of teeth',
    modern_meaning: 'A recurring solemn biblical idiom expressing the profound remorse, inconsolable sorrow, bitter regret, and furious torment of those excluded from the kingdom of God at the final judgment (Matthew 8:12; 13:42, 50; 22:13; 24:51; 25:30; Luke 13:28).',
    kjv_context: 'Matthew 8:12; Matthew 13:42; Matthew 22:13; Luke 13:28',
    strongs_id: 'G2805 (klauthmos) + G1030 (brugmos)'
  },
  {
    word: 'rock of offence',
    modern_meaning: 'Greek "petra skandalou" / Hebrew "tsur mikshol": A stone or rock over which travelers stumble and fall; to believers in Christ, He is the precious, chosen foundation Cornerstone, but to those who disobey God\'s Word, He is an offensive stumbling stone (Isaiah 8:14; Romans 9:33; 1 Peter 2:8).',
    kjv_context: 'Isaiah 8:14; Romans 9:33; 1 Peter 2:8',
    strongs_id: 'H6697 (tsur) + H4383 (mikshol) / G4073 (petra) + G4625 (skandalon)'
  },
  {
    word: 'cup of trembling',
    modern_meaning: 'Hebrew "kos tarelah": The goblet of divine wrath and judgment that induces dizziness, staggering, and horror in rebellious nations (Isaiah 51:17, 22; Zechariah 12:2).',
    kjv_context: 'Isaiah 51:17, 22; Zechariah 12:2',
    strongs_id: 'H3563 (kos) + H8653 (tarelah)'
  },
  {
    word: 'cup of the Lord',
    modern_meaning: '1) The blessed cup of communion and thanksgiving in the Lord\'s Supper representing the New Covenant in Christ\'s blood (1 Corinthians 10:21; 11:27). 2) The cup of atoning suffering and judgment that Christ willingly drank for humanity in Gethsemane ("the cup which my Father hath given me, shall I not drink it?" - John 18:11; Matthew 26:39).',
    kjv_context: '1 Corinthians 10:21; 1 Corinthians 11:27; John 18:11; Matthew 26:39',
    strongs_id: 'G4221 (poterion) + G2962 (Kurios)'
  },
  {
    word: 'whole armour of God',
    modern_meaning: 'Greek "panoplia": The complete, full battle suit of spiritual armor provided by God for the believer (the girdle of truth, breastplate of righteousness, shoes of the gospel of peace, shield of faith, helmet of salvation, and sword of the Spirit) to stand firm against demonic spiritual warfare (Ephesians 6:11, 13).',
    kjv_context: 'Ephesians 6:11, 13',
    strongs_id: 'G3833 (panoplia)'
  },
  {
    word: 'hem of his garment',
    modern_meaning: 'The sacred tassel or fringe (Hebrew "tzitzit") commanded in Numbers 15:38 to be worn on the four corners of a Jewish cloak with a cord of blue, symbolizing remembrance of God\'s commandments. The suffering woman with an issue of blood touched the hem of Jesus\' garment with desperate faith and was instantly healed (Matthew 9:20; Matthew 14:36).',
    kjv_context: 'Matthew 9:20; Matthew 14:36; Numbers 15:38',
    strongs_id: 'G2899 (kraspedon) / H6734 (tsitsit)'
  },
  {
    word: 'borders of their garments',
    modern_meaning: 'The tassels or fringes (tzitzit) on the corners of Jewish garments (Numbers 15:38). Jesus rebuked the Pharisees for hypocritically enlarging the borders of their garments to display false piety to men (Matthew 23:5).',
    kjv_context: 'Matthew 23:5; Numbers 15:38',
    strongs_id: 'G2899 (kraspedon)'
  },
  {
    word: 'two mites',
    modern_meaning: 'Greek "duo lepta" (mites): The smallest, thinnest bronze/copper coins in circulation in first-century Judea (each worth about 1/128th of a silver denarius or 1/64th of a Roman penny). The poor widow cast two mites into the temple treasury, giving all her livelihood, commended by Jesus as having given more than all the wealthy (Mark 12:42; Luke 21:2).',
    kjv_context: 'Mark 12:42; Luke 21:2',
    strongs_id: 'G3016 (lepton)'
  },
  {
    word: 'tribute money',
    modern_meaning: '1) The annual half-shekel temple tax collected from every Jewish male for the upkeep of the Tabernacle and Temple (Matthew 17:24). 2) The Roman imperial poll tax (census) demanded by Caesar, paid with a silver denarius bearing Caesar\'s image and superscription (Matthew 22:19).',
    kjv_context: 'Matthew 17:24; Matthew 22:19',
    strongs_id: 'G1323 (didrachmon) / G3546 (nomisma)'
  },
  {
    word: 'shekel of the sanctuary',
    modern_meaning: 'The official, authoritative standard sacred weight of pure silver (approx. 11.4 grams or 20 gerahs) kept in the custody of the Tabernacle and Temple, against which all redemption fees, offerings, poll taxes, and holy valuations were weighed (Exodus 30:13; Leviticus 27:25; Numbers 3:47).',
    kjv_context: 'Exodus 30:13; Leviticus 5:15; Leviticus 27:25; Numbers 3:47; Numbers 7:13',
    strongs_id: 'H8255 (sheqel) + H6944 (qodesh)'
  },
  {
    word: 'pieces of silver',
    modern_meaning: 'Silver coins or weighed silver ingots (shekels or drachmas) used in commerce. Judas Iscariot betrayed Jesus for thirty pieces of silver (the legal restitution price of a slain bondservant in Exodus 21:32; Matthew 26:15; Zechariah 11:12).',
    kjv_context: 'Genesis 37:28; Exodus 21:32; Zechariah 11:12; Matthew 26:15; Matthew 27:3',
    strongs_id: 'H3701 (keseph) / G694 (argurion)'
  },
  {
    word: 'everlasting covenant',
    modern_meaning: 'Hebrew "berith olam": God\'s eternal, unbreakable covenant of redemptive grace established with Noah, Abraham, and David, sealed eternally in the shed blood and resurrection of Jesus Christ (Genesis 9:16; Genesis 17:7; 2 Samuel 23:5; Hebrews 13:20).',
    kjv_context: 'Genesis 9:16; Genesis 17:7, 13, 19; 2 Samuel 23:5; Isaiah 55:3; Hebrews 13:20',
    strongs_id: 'H1285 (berith) + H5769 (olam) / G1242 (diatheke) + G166 (aionios)'
  },
  {
    word: 'remission of sins',
    modern_meaning: 'Greek "aphesis hamartion": The full cancellation, legal pardon, forgiveness, and removal of the guilt and penalty of sins through the atoning sacrifice and shed blood of Jesus Christ (Matthew 26:28; Luke 24:47; Acts 2:38; Hebrews 9:22).',
    kjv_context: 'Matthew 26:28; Mark 1:4; Luke 24:47; Acts 2:38; Hebrews 9:22; Hebrews 10:18',
    strongs_id: 'G859 (aphesis) + G266 (hamartia)'
  },
  {
    word: 'new creature',
    modern_meaning: 'Greek "kaine ktisis" ("a new creation"): A person who has experienced spiritual rebirth through faith in Christ; the old nature and guilt of sin have passed away, and all things are made brand new by the Holy Spirit (2 Corinthians 5:17; Galatians 6:15).',
    kjv_context: '2 Corinthians 5:17; Galatians 6:15',
    strongs_id: 'G2537 (kainos) + G2937 (ktisis)'
  },
  {
    word: 'city of refuge',
    modern_meaning: 'One of six designated Levitical sanctuary cities (Kedesh, Shechem, Hebron, Bezer, Ramoth-gilead, Golan) established by God where an unintentional manslayer could flee for protection against the avenger of blood until tried before the congregation and the death of the High Priest (Numbers 35:6-34; Joshua 20:2-9).',
    kjv_context: 'Numbers 35:6, 11-15; Joshua 20:2-9; Joshua 21:13, 21, 27, 32, 38',
    strongs_id: 'H5892 (ir) + H4733 (miqlat)'
  },
  {
    word: 'cities of refuge',
    modern_meaning: 'Plural of city of refuge: The six sanctuary cities appointed throughout Canaan for protecting accidental manslayers from blood retribution.',
    kjv_context: 'Numbers 35:6; Joshua 20:2; Joshua 21:13; 1 Chronicles 6:57',
    strongs_id: 'H5892 (ir) + H4733 (miqlat)'
  },
  {
    word: 'sweet savour',
    modern_meaning: 'Hebrew "reach nichoach": A soothing, tranquil, pleasing aroma ascending to heaven; a vivid biblical anthropomorphism denoting God\'s joyful, gracious acceptance of an atoning sacrifice, fulfilled completely in Christ who "gave himself for us an offering and a sacrifice to God for a sweetsmelling savour" (Genesis 8:21; Leviticus 1:9; Ephesians 5:2).',
    kjv_context: 'Genesis 8:21; Exodus 29:18; Leviticus 1:9, 13; Numbers 15:3; Ephesians 5:2',
    strongs_id: 'H7381 (reach) + H5207 (nichoach) / G3744 (osme) + G2175 (euodia)'
  },
  {
    word: 'freewill offering',
    modern_meaning: 'A voluntary sacrifice or contribution brought to the sanctuary out of spontaneous love, devotion, and gratitude toward God, above and beyond any compulsory tithe or vows (Leviticus 22:18; Numbers 29:39; Ezra 3:5).',
    kjv_context: 'Leviticus 22:18, 23; Leviticus 23:38; Numbers 29:39; Ezra 3:5; Psalm 119:108',
    strongs_id: 'H5071 (nedabah)'
  },
  {
    word: 'cor',
    modern_meaning: 'Hebrew "kor" / Greek "koros": The largest ancient Hebrew dry and liquid measure of capacity, equal to 10 ephahs or 1 homer (approx. 220 liters / 58 gallons / 6 bushels). In the parable of the unjust steward: "an hundred measures [cors] of wheat" (1 Kings 4:22; Luke 16:7).',
    kjv_context: '1 Kings 4:22; 1 Kings 5:11; 2 Chronicles 2:10; Luke 16:7',
    strongs_id: 'H3734 (kor) / G2884 (koros)'
  },
  {
    word: 'feast of tabernacles',
    modern_meaning: 'Hebrew "Chag Ha-Sukkot" ("Feast of Booths / Ingathering"): The joyful seven-day autumn harvest festival (15th of Tishri) where Israelites lived in temporary brushwood booths (sukkot) to commemorate God\'s sheltering presence during the 40-year wilderness journey (Leviticus 23:34; John 7:2).',
    kjv_context: 'Leviticus 23:34; Deuteronomy 16:13, 16; Zechariah 14:16; John 7:2',
    strongs_id: 'H2282 (chag) + H5521 (sukkah) / G4634 (skenopegia)'
  },
  {
    word: 'feast of weeks',
    modern_meaning: 'Hebrew "Chag Shavuot" (Pentecost / Feast of Harvest): The festival celebrated 50 days (seven weeks) after Passover/Firstfruits celebrating the wheat harvest and the giving of the Mosaic Law at Mount Sinai; on this feast the Holy Spirit descended with fire on the Apostles (Exodus 34:22; Deuteronomy 16:10; Acts 2:1).',
    kjv_context: 'Exodus 34:22; Deuteronomy 16:10, 16; 2 Chronicles 8:13; Acts 2:1',
    strongs_id: 'H2282 (chag) + H7620 (shavua)'
  },
  {
    word: 'day of atonement',
    modern_meaning: 'Hebrew "Yom Kippur" (10th of Tishri): The solemn, holiest day of the Hebrew year when the High Priest entered the Holy of Holies with blood to make atonement for the sins of the nation, and the scapegoat was sent away into the wilderness bearing their iniquities (Leviticus 16:29-34; Leviticus 23:27; Hebrews 9:7).',
    kjv_context: 'Leviticus 23:27, 28; Leviticus 25:9; Hebrews 9:7',
    strongs_id: 'H3117 (yom) + H3725 (kippur)'
  },

  // =========================================================================
  // 2. ARCHAIC CONJUNCTIONS & CONNECTORS
  // =========================================================================
  {
    word: 'thence',
    modern_meaning: 'Archaic English: From that place; out of that location; from that source or time.',
    kjv_context: 'Genesis 2:10; Genesis 11:8; Matthew 4:21; Matthew 9:9; Mark 6:1',
    strongs_id: 'H8033 (sham) / G1564 (ekeithen)'
  },
  {
    word: 'whereunto',
    modern_meaning: 'Archaic English: Unto which; to what purpose or thing; for what end ("Whereunto shall I liken the kingdom of God?" - Luke 13:18).',
    kjv_context: 'Luke 13:18; 1 Timothy 1:4; 1 Timothy 4:10; 1 Peter 3:21',
    strongs_id: 'G5101 (tis) / G1519 (eis)'
  },
  {
    word: 'thereunto',
    modern_meaning: 'Archaic English: Unto that; for that purpose; to that thing or end.',
    kjv_context: 'Exodus 25:26; Leviticus 5:16; Ephesians 6:18; 1 Peter 3:9',
    strongs_id: 'G1519 (eis) + G846 (autos)'
  },
  {
    word: 'hereunto',
    modern_meaning: 'Archaic English: Unto this; for this purpose; to this end ("For even hereunto were ye called: because Christ also suffered for us" - 1 Peter 2:21).',
    kjv_context: '1 Peter 2:21',
    strongs_id: 'G1519 (eis) + G5124 (touto)'
  },
  {
    word: 'inasmuch',
    modern_meaning: 'Archaic English: Seeing that; to the extent that; in view of the fact that ("Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me" - Matthew 25:40).',
    kjv_context: 'Matthew 25:40, 45; Romans 11:13; Philippians 1:7; Hebrews 3:3',
    strongs_id: 'G1909 (epi) + G3745 (hosos)'
  },
  {
    word: 'nigh at hand',
    modern_meaning: 'Archaic English: Very close in physical distance or approaching soon in time ("the kingdom of God is nigh at hand" - Luke 21:31; Revelation 1:3).',
    kjv_context: 'Luke 21:31; John 19:42; Philippians 4:5; Revelation 1:3',
    strongs_id: 'G1451 (eggus)'
  },

  // =========================================================================
  // 3. UPGRADED & ENRICHED DESCRIPTIONS FOR EXISTING ENTRIES
  // =========================================================================
  {
    word: 'sod',
    modern_meaning: 'Past tense of "seethe": Boiled, stewed, or cooked in liquid. "And Jacob sod pottage: and Esau came from the field, and he was faint" (Genesis 25:29).',
    kjv_context: 'Genesis 25:29; 2 Chronicles 35:13',
    strongs_id: 'H2102 (zud)'
  },
  {
    word: 'matrix',
    modern_meaning: 'The mother\'s womb. "All that openeth the matrix is mine" (Exodus 34:19) — the law that consecrated the firstborn male human or beast as holy unto the LORD.',
    kjv_context: 'Exodus 13:12, 15; Exodus 34:19; Numbers 3:12; Numbers 18:15',
    strongs_id: 'H7358 (rechem)'
  },
  {
    word: 'fall asleep',
    modern_meaning: 'A comforting New Testament Christian euphemism for the physical death of believers in Christ, highlighting that for the Christian, death is temporary, restful, and looks forward to the glorious bodily resurrection at Christ\'s return (1 Corinthians 15:6, 20; 1 Thessalonians 4:14).',
    kjv_context: 'Acts 7:60; 1 Corinthians 15:6, 18, 20; 1 Thessalonians 4:14',
    strongs_id: 'G2837 (koimao)'
  },
  {
    word: 'collops',
    modern_meaning: 'Thick, bulging folds or slices of flesh and fat on the flanks and waist, used metaphorically in Scripture for haughty luxury, sensual greed, and self-indulgent complacency: "maketh collops of fat on his flanks" (Job 15:27).',
    kjv_context: 'Job 15:27',
    strongs_id: 'H6371 (pimmah)'
  },
  {
    word: 'helve',
    modern_meaning: 'The wooden shaft or handle of an axe. "When a man goeth into the wood...and his hand fetcheth a stroke with the axe to cut down the tree, and the head slippeth from the helve" (Deuteronomy 19:5).',
    kjv_context: 'Deuteronomy 19:5',
    strongs_id: 'H6086 (ets)'
  },
  {
    word: 'fleshpot',
    modern_meaning: 'A large cooking cauldron of meat. Murmuring Israelites cried in the wilderness: "when we sat by the flesh pots, and when we did eat bread to the full" (Exodus 16:3) — symbolizing nostalgic craving for worldly indulgence over God\'s spiritual provision.',
    kjv_context: 'Exodus 16:3',
    strongs_id: 'H5518 (sir) + H1320 (basar)'
  },
  {
    word: 'turtle',
    modern_meaning: 'Archaic KJV English for the turtledove (bird), a migratory dove noted for its gentle, mournful cooing ("the voice of the turtle is heard in our land" - Song of Solomon 2:12), used in sacrificial offerings by the poor (Leviticus 5:7; Luke 2:24).',
    kjv_context: 'Song of Solomon 2:12; Leviticus 1:14; Leviticus 5:7; Luke 2:24',
    strongs_id: 'H8449 (tor) / G5167 (trugon)'
  },
  {
    word: 'gave up the ghost',
    modern_meaning: 'Expired; breathed out one\'s final breath and yielded the human spirit into the hands of God in physical death. Used of Abraham, Isaac, Jacob, and of Jesus Christ on the cross ("he bowed his head, and gave up the ghost" - John 19:30; Luke 23:46).',
    kjv_context: 'Genesis 25:8; Genesis 35:29; Genesis 49:33; Luke 23:46; John 19:30',
    strongs_id: 'H1478 (gava) / G1606 (ekpneo) / G3860 (paradidomi to pneuma)'
  },
  {
    word: 'bewrayeth',
    modern_meaning: 'Archaic English for "betrays, discloses, or reveals". Peter\'s northern Galilean regional accent exposed him outside the High Priest\'s court: "thy speech bewrayeth thee" (Matthew 26:73; Proverbs 27:16).',
    kjv_context: 'Matthew 26:73; Proverbs 27:16; Proverbs 29:24; Isaiah 16:3',
    strongs_id: 'H5046 (nagad) / G1213 (delos)'
  }
];

console.log(`Starting insertion/update of ${CONTEXTUAL_ENTRIES.length} contextual entries and upgrades...`);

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

const updatedCount = insertMany(CONTEXTUAL_ENTRIES);
console.log(`Successfully seeded/updated ${updatedCount} entries.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`GRAND TOTAL DICTIONARY ENTRIES: ${totalCount}`);
console.log(`=======================================================`);
