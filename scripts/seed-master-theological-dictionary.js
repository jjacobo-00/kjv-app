const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to database at:', dbPath);
const db = new Database(dbPath);

const MASTER_DICTIONARY_EXPANSION = [
  // =========================================================================
  // 1. MULTI-WORD BIBLICAL PHRASES & THEOLOGICAL TITLES
  // =========================================================================
  {
    word: 'Son of man',
    modern_meaning: 'Messianic title originating in Daniel 7:13 and Jesus\' favorite self-designation (~80 times in Gospels), affirming His genuine humanity, His role as the suffering servant, and His future return in celestial glory as supreme Judge.',
    kjv_context: 'Daniel 7:13; Matthew 8:20; Matthew 26:64; Mark 10:45',
    strongs_id: 'H1121 + H120 (Ben Adam) / G5207 + G444 (Huios tou anthropou)'
  },
  {
    word: 'Holy Ghost',
    modern_meaning: 'The Third Person of the Triune Godhead (the Holy Spirit / Paraclete), who convicts the world of sin, regenerates believers, indwells the church, and produces supernatural fruit.',
    kjv_context: 'Matthew 28:19; John 14:26; Acts 1:8; 1 Corinthians 6:19',
    strongs_id: 'G40 + G4151 (Hagion Pneuma)'
  },
  {
    word: 'Holy Spirit',
    modern_meaning: 'Hebrew: Ruach HaKodesh / Greek: Pneuma Hagion. The eternal Spirit of God who hovered over the primordial waters, empowered prophets, and indwells all believers.',
    kjv_context: 'Psalm 51:11; Luke 11:13; Ephesians 1:13; Ephesians 4:30',
    strongs_id: 'H7307 + H6944 / G4151 + G40'
  },
  {
    word: 'Angel of the LORD',
    modern_meaning: 'A distinct divine messenger appearing throughout the Old Testament who speaks as Yahweh, accepts worship, and forgives sins (widely recognized as a pre-incarnate Christophany).',
    kjv_context: 'Genesis 16:7; Genesis 22:11; Exodus 3:2; Judges 6:12',
    strongs_id: 'H4397 + H3068 (Malakh Yahweh)'
  },
  {
    word: 'City of David',
    modern_meaning: 'The historic fortified stronghold of Zion captured by David (Jerusalem); also used of Bethlehem, the royal birthplace of King David and Jesus Christ.',
    kjv_context: '2 Samuel 5:7; 1 Kings 8:1; Luke 2:4; Luke 2:11',
    strongs_id: 'H5892 + H1732 / G4172 + G1138'
  },
  {
    word: 'Kingdom of heaven',
    modern_meaning: 'The sovereign rule and realm of God ushered in by Jesus Christ, existing now in the hearts of believers and culminating in the visible millennial and eternal reign of Messiah.',
    kjv_context: 'Matthew 3:2; Matthew 5:3; Matthew 13:24; Matthew 25:1',
    strongs_id: 'G932 + G3772 (Basileia ton ouranon)'
  },
  {
    word: 'Day of the LORD',
    modern_meaning: 'The decisive prophetic era of divine intervention, catastrophic end-times judgment upon ungodly nations, and glorious establishment of Messiah\'s righteous kingdom.',
    kjv_context: 'Isaiah 13:6; Joel 2:1; 1 Thessalonians 5:2; 2 Peter 3:10',
    strongs_id: 'H3117 + H3068 (Yom Yahweh)'
  },
  {
    word: 'horns of the altar',
    modern_meaning: 'Four horn-shaped projections on the corners of the sacrificial and incense altars. Sacrificial blood was applied to them for atonement, and fugitives grabbed them seeking divine mercy and asylum.',
    kjv_context: 'Exodus 27:2; Leviticus 4:7; 1 Kings 1:50; Psalm 118:27',
    strongs_id: 'H7161 + H4196 (Qarnoth HaMizbeach)'
  },
  {
    word: 'tender mercies',
    modern_meaning: 'Hebrew "rachamim" (from the root for womb): God\'s deep, affectionate, compassionate love and motherly/fatherly pity toward His fragile children.',
    kjv_context: 'Psalm 25:6; Psalm 51:1; Psalm 103:4; James 5:11',
    strongs_id: 'H7356 (rachamim)'
  },
  {
    word: 'Book of life',
    modern_meaning: 'The heavenly registry containing the names of all redeemed believers who possess eternal life through the Lamb of God.',
    kjv_context: 'Psalm 69:28; Philippians 4:3; Revelation 3:5; Revelation 20:12; Revelation 21:27',
    strongs_id: 'H5612 + H2416 / G976 + G2222 (Biblion tes zoes)'
  },
  {
    word: 'corner stone',
    modern_meaning: 'The primary, perfectly squared foundational stone at the angle of a building, determining the alignment of all other stones. Prophetic title of Jesus Christ.',
    kjv_context: 'Job 38:6; Isaiah 28:16; 1 Peter 2:6',
    strongs_id: 'H6438 + H68 (Even Pinnah) / G204 + G1137'
  },
  {
    word: 'chief corner stone',
    modern_meaning: 'The supreme foundation stone binding walls together and bearing the structural weight of the building — Jesus Christ, the foundation of the Church.',
    kjv_context: 'Ephesians 2:20; 1 Peter 2:6',
    strongs_id: 'G204 (akrogoniaios)'
  },
  {
    word: 'lake of fire',
    modern_meaning: 'The ultimate place of eternal punishment and retribution for Satan, the antichrist, false prophet, death, hell, and unredeemed humanity.',
    kjv_context: 'Revelation 19:20; Revelation 20:10; Revelation 20:14-15; Revelation 21:8',
    strongs_id: 'G3041 + G4442 (Limne tou puros)'
  },
  {
    word: 'second death',
    modern_meaning: 'Eternal separation from God in the Lake of Fire, following physical death and the final resurrection of the unrighteous.',
    kjv_context: 'Revelation 2:11; Revelation 20:6; Revelation 20:14; Revelation 21:8',
    strongs_id: 'G1208 + G2288 (Thanatos ho deuteros)'
  },
  {
    word: 'breath of life',
    modern_meaning: 'The divine, animating spiritual life breathed by God into Adam\'s nostrils (Hebrew "nishmat chayyim"), imparting physical vitality and an immortal soul.',
    kjv_context: 'Genesis 2:7; Genesis 7:22; Revelation 11:11',
    strongs_id: 'H5397 + H2416 (Nishmath Chayyim)'
  },
  {
    word: 'outer darkness',
    modern_meaning: 'The realm of final banishment and exclusion from the radiant presence and wedding banquet of God, characterized by weeping and gnashing of teeth.',
    kjv_context: 'Matthew 8:12; Matthew 22:13; Matthew 25:30',
    strongs_id: 'G4655 + G1857 (Skotos to exoteron)'
  },
  {
    word: 'morning star',
    modern_meaning: 'The bright star heralding the dawn (Venus); used in Revelation 22:16 as a majestic title of the glorified Jesus Christ bringing in the eternal day.',
    kjv_context: '2 Peter 1:19; Revelation 2:28; Revelation 22:16',
    strongs_id: 'G5459 (phosphoros) / G792 + G4407 (Aster ho proinos)'
  },
  {
    word: 'fruit of the Spirit',
    modern_meaning: 'The ninefold supernatural character traits produced by the indwelling Holy Spirit in believers: love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance.',
    kjv_context: 'Galatians 5:22-23; Ephesians 5:9',
    strongs_id: 'G2590 + G4151 (Karpos tou pneumatos)'
  },
  {
    word: 'crown of life',
    modern_meaning: 'The eternal victor\'s wreath and reward promised by the Lord to those who endure temptation and remain faithful unto death.',
    kjv_context: 'James 1:12; Revelation 2:10',
    strongs_id: 'G4735 + G2222 (Stephanos tes zoes)'
  },
  {
    word: 'crown of righteousness',
    modern_meaning: 'The heavenly reward laid up by the Lord, the righteous Judge, for all who have loved His appearing and finished their course.',
    kjv_context: '2 Timothy 4:8',
    strongs_id: 'G4735 + G1343'
  },
  {
    word: 'New Jerusalem',
    modern_meaning: 'The holy celestial metropolis, the city of God and bride of the Lamb, described with golden streets, pearly gates, and the river of life descending to the new earth.',
    kjv_context: 'Galatians 4:26; Hebrews 12:22; Revelation 3:12; Revelation 21:2',
    strongs_id: 'G2537 + G2419 (He kaine Ierousalem)'
  },
  {
    word: 'fountain of living waters',
    modern_meaning: 'Metaphor describing Yahweh as the inexhaustible wellspring of spiritual life, cleansing, and salvation, contrasted with broken cisterns.',
    kjv_context: 'Jeremiah 2:13; Jeremiah 17:13; John 4:14',
    strongs_id: 'H4726 + H2416 + H4325 (Meqor Mayim Chayyim)'
  },
  {
    word: 'cloud of witnesses',
    modern_meaning: 'The vast heavenly grandstand of Old Testament heroes of faith (Hebrews 11) whose lives testify to God\'s faithfulness and encourage believers in the spiritual race.',
    kjv_context: 'Hebrews 12:1',
    strongs_id: 'G3509 + G3144 (Nephos marturon)'
  },
  {
    word: 'pearl of great price',
    modern_meaning: 'Parable representing the supreme, incomparable worth of the Kingdom of God, for which a merchant joyfully sells all that he has to obtain it.',
    kjv_context: 'Matthew 13:45-46',
    strongs_id: 'G3135 + G4186 (Polutimos margarites)'
  },
  {
    word: 'root of David',
    modern_meaning: 'Messianic title establishing that Jesus Christ is both the origin/creator of David (His root) and David\'s royal descendant (His offspring).',
    kjv_context: 'Isaiah 11:10; Romans 15:12; Revelation 5:5; Revelation 22:16',
    strongs_id: 'H8328 + H1732 / G4491 + G1138 (Rhiza Dabid)'
  },
  {
    word: 'keys of the kingdom',
    modern_meaning: 'The apostolic authority delegated by Christ to open the doors of Gospel entry through preaching, first to the Jews (Acts 2), Samaritans (Acts 8), and Gentiles (Acts 10).',
    kjv_context: 'Matthew 16:19',
    strongs_id: 'G2807 + G932 (Kleis tes basileias)'
  },
  {
    word: 'Urim and Thummim',
    modern_meaning: 'Hebrew: "Lights and Perfections" — sacred lot gems placed inside the High Priest\'s breastplate of judgment used to ascertain God\'s direct will on national matters.',
    kjv_context: 'Exodus 28:30; Leviticus 8:8; Numbers 27:21; 1 Samuel 28:6; Ezra 2:63',
    strongs_id: 'H224 + H8550 (Urim ve-Tummim)'
  },
  {
    word: 'valley of the shadow of death',
    modern_meaning: 'Hebrew "tsalmaveth" (deep darkness): The most perilous, terrifying, and dark trials of mortal life through which the Shepherd safely guides His sheep.',
    kjv_context: 'Psalm 23:4; Job 10:21; Job 38:17',
    strongs_id: 'H1516 + H6757 (Gey Tsalmaveth)'
  },
  {
    word: 'great white throne',
    modern_meaning: 'The final, awe-inspiring cosmic judgment seat where the resurrected unrighteous dead of all ages stand before Christ to be judged according to their works.',
    kjv_context: 'Revelation 20:11-15',
    strongs_id: 'G3173 + G3022 + G2362 (Thronos leukos megas)'
  },
  {
    word: 'rod of iron',
    modern_meaning: 'Symbol of unyielding, absolute sovereign authority and decisive righteousness with which Messiah will rule all nations during His kingdom.',
    kjv_context: 'Psalm 2:9; Revelation 2:27; Revelation 12:5; Revelation 19:15',
    strongs_id: 'H7626 + H1270 / G4464 + G4603 (Rhabdos siderea)'
  },

  // =========================================================================
  // 2. KJV ARCHAIC NARRATIVE & CONVERSATIONAL VOCABULARY
  // =========================================================================
  {
    word: 'straightway',
    modern_meaning: 'Immediately, at once, without delay. The characteristic fast-paced narrative word of the Gospel of Mark.',
    kjv_context: 'Matthew 4:20; Mark 1:18; Acts 9:20',
    strongs_id: 'G2112 (eutheos)'
  },
  {
    word: 'howbeit',
    modern_meaning: 'Nevertheless, however, yet, notwithstanding, all the same.',
    kjv_context: 'Judges 4:17; 1 Kings 11:13; John 16:13',
    strongs_id: 'H389 (ak) / G235 (alla)'
  },
  {
    word: 'thither',
    modern_meaning: 'To that place, toward that destination (opposite of "hither").',
    kjv_context: 'Genesis 19:22; 2 Kings 4:11; Luke 17:37',
    strongs_id: 'H8033 (sham) / G1563 (ekei)'
  },
  {
    word: 'hither',
    modern_meaning: 'To this place, here, toward the speaker.',
    kjv_context: 'Genesis 45:5; John 4:15; Revelation 4:1',
    strongs_id: 'H2008 (hennah) / G1204 (deuro)'
  },
  {
    word: 'whence',
    modern_meaning: 'From what place or source; from where.',
    kjv_context: 'Genesis 16:8; Psalm 121:1; John 3:8',
    strongs_id: 'H370 (me-ayin) / G4159 (pothen)'
  },
  {
    word: 'whither',
    modern_meaning: 'To what place or destination; where to.',
    kjv_context: 'Genesis 16:8; Ruth 1:16; John 8:14',
    strongs_id: 'H575 (an) / G4226 (pou)'
  },
  {
    word: 'betwixt',
    modern_meaning: 'Between (two persons, parties, or choices).',
    kjv_context: 'Genesis 17:11; Philippians 1:23',
    strongs_id: 'H996 (beyn) / G1537'
  },
  {
    word: 'wot',
    modern_meaning: 'Archaic present tense: "Know / I know." Example: "I wot that he whom thou blessest is blessed."',
    kjv_context: 'Genesis 21:26; Numbers 22:6; Romans 11:2',
    strongs_id: 'H3045 (yada) / G1492 (eido)'
  },
  {
    word: 'wotteth',
    modern_meaning: 'Archaic third-person present: "Knows." Example: "My master wotteth not what is with me."',
    kjv_context: 'Genesis 39:8',
    strongs_id: 'H3045 (yada)'
  },
  {
    word: 'wist',
    modern_meaning: 'Archaic past tense of "wit": Knew, realized, or was aware. Example: "Moses wist not that the skin of his face shone."',
    kjv_context: 'Exodus 34:29; Luke 2:49; Acts 12:9',
    strongs_id: 'H3045 (yada) / G1492 (eido)'
  },
  {
    word: 'wont',
    modern_meaning: 'Accustomed, used to, in the habit of doing. Example: "As his custom was / as they were wont to do."',
    kjv_context: 'Matthew 27:15; Mark 10:1; Luke 22:39',
    strongs_id: 'G1486 (eiotha)'
  },
  {
    word: 'anon',
    modern_meaning: 'Immediately, soon, at once. Example: "Anon with joy receiveth it."',
    kjv_context: 'Matthew 13:20; Mark 1:30',
    strongs_id: 'G2112 (eutheos)'
  },
  {
    word: 'privily',
    modern_meaning: 'Secretly, privately, stealthily, out of public view.',
    kjv_context: 'Psalm 11:2; Matthew 1:19; Matthew 2:7; Acts 16:37',
    strongs_id: 'H2934 (taman) / G2931 (lathra)'
  },
  {
    word: 'peradventure',
    modern_meaning: 'Perhaps, by chance, possibly. Example: "Peradventure ten shall be found there."',
    kjv_context: 'Genesis 18:24; Genesis 18:32; Romans 5:7',
    strongs_id: 'H194 (ulay) / G5029 (tacha)'
  },
  {
    word: 'rereward',
    modern_meaning: 'Archaic spelling of "rearguard": The military detachment protecting the rear of an army; God acting as the protective rear defense of His people.',
    kjv_context: 'Numbers 10:25; Joshua 6:9; Isaiah 52:12; Isaiah 58:8',
    strongs_id: 'H622 (asaph)'
  },
  {
    word: 'quicken',
    modern_meaning: 'To make alive, give life to, resurrect, or spiritually revive. "He that raised up Christ from the dead shall also quicken your mortal bodies."',
    kjv_context: 'Psalm 119:25; John 5:21; Romans 8:11; Ephesians 2:1',
    strongs_id: 'H2421 (chayah) / G2227 (zoopoieo)'
  },
  {
    word: 'quick',
    modern_meaning: 'Living, alive (as opposed to dead). "The judge of quick and dead" means the Judge of the living and the dead.',
    kjv_context: 'Numbers 16:30; Acts 10:42; 2 Timothy 4:1; Hebrews 4:12',
    strongs_id: 'H2416 (chay) / G2198 (zao)'
  },
  {
    word: 'succour',
    modern_meaning: 'To bring swift relief, assistance, comfort, and help to someone in distress or temptation.',
    kjv_context: '2 Samuel 8:5; 2 Corinthians 6:2; Hebrews 2:18',
    strongs_id: 'H5826 (azar) / G997 (boetheo)'
  },
  {
    word: 'froward',
    modern_meaning: 'Perverse, willful, contrary, rebellious, or crooked in moral behavior.',
    kjv_context: 'Deuteronomy 32:20; Psalm 18:26; Proverbs 3:32; 1 Peter 2:18',
    strongs_id: 'H6141 (iqqesh) / G4646 (skolios)'
  },
  {
    word: 'ensample',
    modern_meaning: 'An example, model, or pattern of life to be imitated (or avoided as a warning).',
    kjv_context: '1 Corinthians 10:11; Philippians 3:17; 1 Peter 5:3',
    strongs_id: 'G5179 (tupos)'
  },
  {
    word: 'daysman',
    modern_meaning: 'An arbitrator, mediator, or umpire who can lay his hand upon both disputing parties to reconcile them (Job\'s longing for Christ the Mediator).',
    kjv_context: 'Job 9:33',
    strongs_id: 'H3198 (yakach)'
  },
  {
    word: 'goodman',
    modern_meaning: 'The master of the house, head of the family, or homeowner.',
    kjv_context: 'Proverbs 7:19; Matthew 20:11; Matthew 24:43; Luke 12:39',
    strongs_id: 'H376 (ish) / G3617 (oikodespotes)'
  },
  {
    word: 'leasing',
    modern_meaning: 'Archaic term for lying, falsehood, deceit, and falsehoods.',
    kjv_context: 'Psalm 4:2; Psalm 5:6',
    strongs_id: 'H3577 (kazav)'
  },
  {
    word: 'noisome',
    modern_meaning: 'Harmful, noxious, foul, destructive, or poisonous (e.g. "noisome pestilence").',
    kjv_context: 'Psalm 91:3; Ezekiel 14:21; Revelation 16:2',
    strongs_id: 'H1942 (havvah) / G2556 (kakos)'
  },
  {
    word: 'potsherd',
    modern_meaning: 'A broken piece of ceramic pottery or clay earthenware. Job scraped his boils with a potsherd.',
    kjv_context: 'Job 2:8; Psalm 22:15; Isaiah 45:9',
    strongs_id: 'H2789 (cheres)'
  },
  {
    word: 'shambles',
    modern_meaning: 'A public meat market or butcher\'s stall in ancient Greek/Roman cities.',
    kjv_context: '1 Corinthians 10:25',
    strongs_id: 'G3111 (makellon)'
  },
  {
    word: 'sop',
    modern_meaning: 'A small piece or morsel of bread dipped into broth, sauce, or wine at a meal, handed by the host to an honored guest.',
    kjv_context: 'John 13:26-30',
    strongs_id: 'G5596 (psomion)'
  },
  {
    word: 'swaddling clothes',
    modern_meaning: 'Long strips of linen cloth wrapped firmly around newborn babies in antiquity to keep their limbs straight, warm, and secure.',
    kjv_context: 'Luke 2:7; Luke 2:12',
    strongs_id: 'G4683 (sparganoo)'
  },
  {
    word: 'tabret',
    modern_meaning: 'A small hand-drum, tambourine, or timbrel played during joyful celebrations and worship.',
    kjv_context: 'Genesis 31:27; 1 Samuel 10:5; Isaiah 5:12',
    strongs_id: 'H8596 (toph)'
  },
  {
    word: 'trow',
    modern_meaning: 'Archaic verb: To believe, suppose, or think ("I trow not" = "I don\'t think so").',
    kjv_context: 'Luke 17:9',
    strongs_id: 'G1380 (dokeo)'
  },
  {
    word: 'victuals',
    modern_meaning: 'Food supplies, edible provisions, or rations for travelers and armies.',
    kjv_context: 'Genesis 14:11; Joshua 9:14; Matthew 14:15',
    strongs_id: 'H6720 (tsedah) / G1033 (broma)'
  },
  {
    word: 'visage',
    modern_meaning: 'The face, facial expression, form, or outward appearance. Used of Christ\'s marred appearance in His passion.',
    kjv_context: 'Isaiah 52:14; Daniel 3:19',
    strongs_id: 'H4758 (mareh) / H600 (anaph)'
  },
  {
    word: 'wanton',
    modern_meaning: 'Undisciplined, rebellious, arrogant, self-indulgent, or sexually unrestrained.',
    kjv_context: 'Isaiah 3:16; 1 Timothy 5:11; James 5:5',
    strongs_id: 'H7683 (shagag) / G2888 (streniao)'
  },
  {
    word: 'wiles',
    modern_meaning: 'Crafty tricks, cunning stratagems, and deceitful schemes designed to deceive and ensnare (e.g. "wiles of the devil").',
    kjv_context: 'Numbers 25:18; Ephesians 6:11',
    strongs_id: 'H5231 (nekhel) / G3180 (methodeia)'
  },
  {
    word: 'winebibber',
    modern_meaning: 'A heavy drinker or drunkard; a derogatory label falsely thrown at Jesus by the Pharisees.',
    kjv_context: 'Proverbs 23:20; Matthew 11:19; Luke 7:34',
    strongs_id: 'H5433 (saba) / G3630 (oinopotes)'
  },
  {
    word: 'gainsay',
    modern_meaning: 'To speak against, contradict, dispute, deny, or oppose.',
    kjv_context: 'Luke 21:15; Acts 10:29; Romans 10:21; Titus 1:9',
    strongs_id: 'G471 (anteipon) / G483 (antilego)'
  },
  {
    word: 'dispensation',
    modern_meaning: 'The divine administration, management, stewardship, or distinct arrangement of God\'s purpose and grace in human history.',
    kjv_context: '1 Corinthians 9:17; Ephesians 1:10; Ephesians 3:2; Colossians 1:25',
    strongs_id: 'G3622 (oikonomia)'
  },
  {
    word: 'similitude',
    modern_meaning: 'A likeness, figure, visible form, image, or parabolic comparison.',
    kjv_context: 'Numbers 12:8; Romans 5:14; Hebrews 7:15; James 3:9',
    strongs_id: 'H8544 (temunah) / G3667 (homoiotes)'
  },
  {
    word: 'eschew',
    modern_meaning: 'To intentionally shun, flee from, avoid, and turn away from evil.',
    kjv_context: 'Job 1:1; Job 2:3; 1 Peter 3:11',
    strongs_id: 'H5493 (sur) / G1578 (ekklino)'
  },
  {
    word: 'kine',
    modern_meaning: 'Archaic plural of cow: Cattle, dairy cows. Pharaoh dreamed of seven fat and seven lean kine.',
    kjv_context: 'Genesis 41:2; Deuteronomy 7:13; 1 Samuel 6:7; Amos 4:1',
    strongs_id: 'H6510 (parah)'
  },
  {
    word: 'knop',
    modern_meaning: 'An ornamental carved knob, flower bud, or bulb decorating the golden candlestick and temple walls.',
    kjv_context: 'Exodus 25:31; 1 Kings 6:18',
    strongs_id: 'H3730 (kaphtor) / H6497 (peqa)'
  },
  {
    word: 'minish',
    modern_meaning: 'To diminish, decrease, reduce, or lessen in size or number.',
    kjv_context: 'Exodus 5:19; Psalm 107:39',
    strongs_id: 'H1639 (gara)'
  },
  {
    word: 'naught',
    modern_meaning: 'Nothing; worthless, bad, or corrupt ("naughty figs" = rotten, spoiled figs).',
    kjv_context: '2 Kings 2:19; Proverbs 20:14; Jeremiah 24:2',
    strongs_id: 'H7451 (ra) / H369 (ayin)'
  },
  {
    word: 'offscouring',
    modern_meaning: 'Refuse, scum, or filth scraped off; regarded as the lowest dregs of society.',
    kjv_context: 'Lamentations 3:45; 1 Corinthians 4:13',
    strongs_id: 'H5501 (sechi) / G4067 (perikatharma)'
  },
  {
    word: 'peculiar people',
    modern_meaning: 'Hebrew "am segullah" / Greek "laos eis peripoiesin": God\'s special, dearly prized, purchased personal treasure and unique covenant possession.',
    kjv_context: 'Exodus 19:5; Deuteronomy 14:2; Titus 2:14; 1 Peter 2:9',
    strongs_id: 'H5459 (segullah) / G4047 (peripoiesis)'
  },
  {
    word: 'perdition',
    modern_meaning: 'Utter destruction, eternal ruin, damnation, and final loss of the soul (e.g. Judas as "the son of perdition").',
    kjv_context: 'John 17:12; 2 Thessalonians 2:3; Hebrews 10:39; Revelation 17:8',
    strongs_id: 'G684 (apoleia)'
  },
  {
    word: 'potentate',
    modern_meaning: 'A sovereign ruler, monarch, or supreme potent prince. Title of God Almighty in 1 Timothy 6:15: "the blessed and only Potentate, the King of kings, and Lord of lords."',
    kjv_context: '1 Timothy 6:15',
    strongs_id: 'G1413 (dunastes)'
  },
  {
    word: 'raiment',
    modern_meaning: 'Clothing, garments, or apparel. "Having food and raiment let us be therewith content."',
    kjv_context: 'Genesis 28:20; Matthew 6:28; 1 Timothy 6:8; Revelation 3:5',
    strongs_id: 'H899 (beged) / G2440 (himation)'
  },
  {
    word: 'reins',
    modern_meaning: 'The kidneys (Hebrew "kelayoth"), understood in ancient Hebrew thought as the inner seat of deepest emotions, conscience, desires, and affections.',
    kjv_context: 'Job 19:27; Psalm 7:9; Psalm 139:13; Jeremiah 17:10',
    strongs_id: 'H3629 (kilyah)'
  },
  {
    word: 'stiffnecked',
    modern_meaning: 'Stubborn, obstinate, unyielding, and rebellious — like an untamed draft animal stiffening its neck against the farmer\'s yoke.',
    kjv_context: 'Exodus 32:9; Deuteronomy 9:6; 2 Chronicles 30:8; Acts 7:51',
    strongs_id: 'H7186 + H6203 (Qesheh Oref) / G4644 (sklerotrachelos)'
  },
  {
    word: 'stumblingblock',
    modern_meaning: 'An obstacle, hurdle, trap, or offense that trips someone into sin or causes them to reject God\'s truth ("Christ crucified, unto the Jews a stumblingblock").',
    kjv_context: 'Leviticus 19:14; Isaiah 57:14; 1 Corinthians 1:23; Romans 14:13',
    strongs_id: 'H4383 (mikshol) / G4625 (skandalon)'
  },
  {
    word: 'travail',
    modern_meaning: 'Intense painful physical toil, the labor pains of childbearing, or deep agonizing spiritual sorrow and burden.',
    kjv_context: 'Genesis 38:27; Isaiah 53:11; Romans 8:22; Galatians 4:19',
    strongs_id: 'H6045 (amal) / G5604 (odin)'
  },
  {
    word: 'twain',
    modern_meaning: 'Two ("they twain shall be one flesh"; "the veil of the temple was rent in twain from the top to the bottom").',
    kjv_context: 'Matthew 19:5; Matthew 27:51; Ephesians 2:15',
    strongs_id: 'G1417 (duo)'
  },
  {
    word: 'unwittingly',
    modern_meaning: 'Accidentally, unintentionally, without prior knowledge or malicious intent.',
    kjv_context: 'Leviticus 22:14; Joshua 20:3; Joshua 20:5',
    strongs_id: 'H1847 (daath) / H7684 (shegagah)'
  },
  {
    word: 'waxen',
    modern_meaning: 'Grown, become, or increased in state (e.g. "waxen old", "waxen fat", "waxen strong"). Past participle of "wax" (to grow).',
    kjv_context: 'Genesis 18:12; Deuteronomy 32:15; Luke 1:80',
    strongs_id: 'H1431 (gadal) / G2901 (krataioo)'
  }
];

console.log(`Starting insertion of ${MASTER_DICTIONARY_EXPANSION.length} master expansion entries...`);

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

const updatedCount = insertMany(MASTER_DICTIONARY_EXPANSION);
console.log(`Successfully seeded ${updatedCount} master expansion entries.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`TOTAL LEXICON SIZE IN DATABASE: ${totalCount}`);
console.log(`=======================================================`);
