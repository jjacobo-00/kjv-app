const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to:', dbPath);
const db = new Database(dbPath);

// =============================================================================
// COMPREHENSIVE CONTEXTUAL KJV VOCABULARY
// =============================================================================
const VOCAB = [

  // =========================================================================
  // USER REQUESTED WORDS (Genesis context)
  // =========================================================================
  {
    word: 'mistress',
    modern_meaning: 'A female head of household or a woman in authority over servants. In the KJV, used of Sarah as Hagar\'s mistress.',
    kjv_context: 'Genesis 16:4; 2 Kings 5:3; Proverbs 30:23',
    strongs_id: 'H1404 (gebereth)'
  },
  {
    word: 'talents of silver',
    modern_meaning: 'A talent was the largest unit of weight and money in the ancient world, approximately 75 pounds (34 kg). A talent of silver was worth about 6,000 denarii — roughly 20 years\' wages for a common laborer.',
    kjv_context: '2 Kings 5:5; Matthew 18:24; Matthew 25:15',
    strongs_id: 'H3603 (kikkar) / G5007 (talanton)'
  },
  {
    word: 'midst',
    modern_meaning: 'The middle, center, or interior of something. "In the midst of" means "in the middle of" or "surrounded by".',
    kjv_context: 'Genesis 1:6; Genesis 2:9; Exodus 14:22',
    strongs_id: 'H8432 (tavek) / G3319 (mesos)'
  },
  {
    word: 'dry land',
    modern_meaning: 'The solid ground or earth, as distinct from the waters. God called the dry land "Earth" on the third day of creation.',
    kjv_context: 'Genesis 1:9-10; Exodus 14:21; Jonah 1:13',
    strongs_id: 'H3004 (yabbashah)'
  },
  {
    word: 'abundantly',
    modern_meaning: 'In great quantity; plentifully; teeming. God commanded the waters to "bring forth abundantly" — to swarm with living creatures.',
    kjv_context: 'Genesis 1:20; Genesis 8:17; John 10:10',
    strongs_id: 'H8317 (sharats)'
  },
  {
    word: 'beast',
    modern_meaning: 'Any large four-footed animal, wild or domestic. In the KJV it broadly covers wild animals, livestock, and symbolically represents kingdoms and powers in prophecy.',
    kjv_context: 'Genesis 1:24; Daniel 7:3; Revelation 13:1',
    strongs_id: 'H2416 (chay) / G2342 (therion)'
  },
  {
    word: 'mist',
    modern_meaning: 'A fine water vapor or fog rising from the ground. Before God sent rain, a mist went up from the earth to water the whole face of the ground.',
    kjv_context: 'Genesis 2:6; Acts 13:11; 2 Peter 2:17',
    strongs_id: 'H108 (ed)'
  },
  {
    word: 'tree of life',
    modern_meaning: 'A literal tree in the Garden of Eden whose fruit conferred immortality, and a symbol in Revelation of eternal life in the restored paradise of God.',
    kjv_context: 'Genesis 2:9; Genesis 3:22; Proverbs 3:18; Revelation 22:2',
    strongs_id: 'H6086 + H2416'
  },
  {
    word: 'four heads',
    modern_meaning: 'Four branches or streams. The river flowing out of Eden divided into four "heads" (headwaters or tributaries): Pison, Gihon, Hiddekel (Tigris), and Euphrates.',
    kjv_context: 'Genesis 2:10',
    strongs_id: 'H7218 (rosh)'
  },
  {
    word: 'onyx',
    modern_meaning: 'A precious banded gemstone, often black-and-white striped. Found in the land of Havilah and used on the High Priest\'s ephod shoulder-stones engraved with the names of Israel\'s twelve tribes.',
    kjv_context: 'Genesis 2:12; Exodus 28:9; Job 28:16',
    strongs_id: 'H7718 (shoham)'
  },
  {
    word: 'compasseth',
    modern_meaning: 'Archaic verb: "Surrounds, encircles, goes around." Third-person singular of "compass."',
    kjv_context: 'Genesis 2:11; Psalm 26:6; 2 Kings 6:15',
    strongs_id: 'H5437 (savav)'
  },
  {
    word: 'garden of Eden',
    modern_meaning: 'The pristine paradise planted by God eastward in Eden, containing every pleasant tree and the Tree of Life, where God placed Adam to dress and keep it.',
    kjv_context: 'Genesis 2:8; Genesis 2:15; Ezekiel 28:13; Joel 2:3',
    strongs_id: 'H1588 (gan) + H5731 (Eden)'
  },
  {
    word: 'help meet',
    modern_meaning: 'A helper suitable, corresponding, or complementary to him. Not inferior but a counterpart — one who is his perfect match, equal in nature yet distinct in role.',
    kjv_context: 'Genesis 2:18; Genesis 2:20',
    strongs_id: 'H5828 (ezer) + H5048 (neged)'
  },
  {
    word: 'cattle',
    modern_meaning: 'Domesticated livestock including cows, oxen, sheep, goats, and donkeys. In the KJV, "cattle" is a broad term for all tamed beasts distinct from wild animals.',
    kjv_context: 'Genesis 1:24; Genesis 30:32; Psalm 50:10',
    strongs_id: 'H929 (behemah) / H4735 (miqneh)'
  },
  {
    word: 'deep sleep',
    modern_meaning: 'Hebrew "tardemah": A divinely induced, heavy, supernatural slumber — a trance-like unconsciousness sent by God. Different from ordinary sleep.',
    kjv_context: 'Genesis 2:21; Genesis 15:12; 1 Samuel 26:12; Job 4:13',
    strongs_id: 'H8639 (tardemah)'
  },
  {
    word: 'rib',
    modern_meaning: 'One of the curved bones forming the chest cage. God took one of Adam\'s ribs (Hebrew "tsela" can also mean "side") and built the woman from it.',
    kjv_context: 'Genesis 2:21-22',
    strongs_id: 'H6763 (tsela)'
  },
  {
    word: 'fig leaves',
    modern_meaning: 'The large leaves of the fig tree, sewn together by Adam and Eve as makeshift coverings after they realized their nakedness — symbolizing inadequate human attempts to cover sin.',
    kjv_context: 'Genesis 3:7',
    strongs_id: 'H8384 (teenah) + H5929 (aleh)'
  },
  {
    word: 'cool',
    modern_meaning: 'The breeze or wind of the day. "The cool of the day" refers to the evening breeze — the time when God walked in the Garden seeking fellowship with Adam.',
    kjv_context: 'Genesis 3:8',
    strongs_id: 'H7307 (ruach)'
  },
  {
    word: 'bruise',
    modern_meaning: 'To crush, strike, or wound severely. In Genesis 3:15, the Messianic "seed of the woman" will crush (bruise) the serpent\'s head, while the serpent would strike (bruise) His heel — the first gospel promise.',
    kjv_context: 'Genesis 3:15; Isaiah 53:5; Romans 16:20',
    strongs_id: 'H7779 (shuph)'
  },
  {
    word: 'fat',
    modern_meaning: 'The rich, choicest portion of an animal. Abel offered "the fat" (the best parts) of his firstlings. In Hebrew culture, fat symbolized the finest and most desirable offering to God.',
    kjv_context: 'Genesis 4:4; Leviticus 3:16; Isaiah 1:11',
    strongs_id: 'H2459 (chelev)'
  },
  {
    word: 'lieth',
    modern_meaning: 'Archaic verb: "Lies" or "is lying." Third-person singular present tense of "lie" (to recline, crouch, or be situated).',
    kjv_context: 'Genesis 4:7; Genesis 49:25; Deuteronomy 29:20',
    strongs_id: 'H7257 (rabats)'
  },
  {
    word: 'keeper',
    modern_meaning: 'A guardian, watchman, or protector. Cain\'s defiant reply "Am I my brother\'s keeper?" is one of the most famous lines in Scripture.',
    kjv_context: 'Genesis 4:9; Psalm 121:5; Song of Solomon 1:6',
    strongs_id: 'H8104 (shamar)'
  },
  {
    word: 'tillest',
    modern_meaning: 'Archaic verb: "You till / cultivate." Second-person singular of "till" — to work the soil, plow and prepare ground for planting.',
    kjv_context: 'Genesis 4:12',
    strongs_id: 'H5647 (abad)'
  },
  {
    word: 'punishment',
    modern_meaning: 'The penalty or consequence inflicted for wrongdoing. In Genesis, Cain declared his punishment "greater than I can bear." Also translated "iniquity" in Hebrew.',
    kjv_context: 'Genesis 4:13; Leviticus 26:41; Lamentations 4:6',
    strongs_id: 'H5771 (avon)'
  },
  {
    word: 'fugitive',
    modern_meaning: 'One who flees or runs away, an outcast vagrant without a permanent home. Part of Cain\'s curse: "a fugitive and a vagabond shalt thou be in the earth."',
    kjv_context: 'Genesis 4:12; Genesis 4:14',
    strongs_id: 'H5128 (nua)'
  },
  {
    word: 'vagabond',
    modern_meaning: 'A wanderer without fixed dwelling; a restless nomad. Paired with "fugitive" to describe Cain\'s divine curse of perpetual homelessness.',
    kjv_context: 'Genesis 4:12; Psalm 109:10; Acts 19:13',
    strongs_id: 'H5110 (nud)'
  },
  {
    word: 'slay',
    modern_meaning: 'To kill, put to death by violence. An archaic but powerful verb used throughout Scripture for both judicial execution and murder.',
    kjv_context: 'Genesis 4:15; Genesis 22:10; Numbers 35:19',
    strongs_id: 'H2026 (harag) / H5221 (nakah)'
  },
  {
    word: 'sevenfold',
    modern_meaning: 'Seven times as much; a complete and perfect measure of recompense. God warned that anyone slaying Cain would receive vengeance "sevenfold."',
    kjv_context: 'Genesis 4:15; Genesis 4:24; Proverbs 6:31',
    strongs_id: 'H7659 (shibathayim)'
  },
  {
    word: 'brass',
    modern_meaning: 'Bronze or copper alloy. In the KJV, "brass" typically refers to bronze — used for weapons, armor, temple vessels, and the brazen serpent lifted up by Moses.',
    kjv_context: 'Genesis 4:22; Numbers 21:9; Daniel 2:39; Revelation 1:15',
    strongs_id: 'H5178 (nechosheth) / G5475 (chalkos)'
  },
  {
    word: 'iron',
    modern_meaning: 'The strong metal used for tools, weapons, and fetters. Tubal-cain was the first "instructer of every artificer in brass and iron."',
    kjv_context: 'Genesis 4:22; Deuteronomy 28:48; Daniel 2:40; Revelation 2:27',
    strongs_id: 'H1270 (barzel) / G4604 (sideros)'
  },
  {
    word: 'instructer',
    modern_meaning: 'KJV spelling of "instructor" — a teacher, trainer, or master craftsman who sharpens and forges skill in others.',
    kjv_context: 'Genesis 4:22; Romans 2:20; 1 Corinthians 4:15',
    strongs_id: 'H3913 (latash)'
  },
  {
    word: 'giants',
    modern_meaning: 'Hebrew "Nephilim" (fallen ones / mighty ones): Beings of extraordinary size and strength who existed before and after the Flood. Also "Rephaim" — the fearsome tall warriors of Canaan.',
    kjv_context: 'Genesis 6:4; Numbers 13:33; Deuteronomy 2:11; 2 Samuel 21:16',
    strongs_id: 'H5303 (Nephilim) / H7497 (Rapha)'
  },
  {
    word: 'wickedness',
    modern_meaning: 'Evil, moral depravity, and active rebellion against God\'s righteous standard. The wickedness of man was "great in the earth" before the Flood.',
    kjv_context: 'Genesis 6:5; Psalm 45:7; Proverbs 11:5; Romans 1:18',
    strongs_id: 'H7451 (ra) / G4189 (poneria)'
  },
  {
    word: 'grieved',
    modern_meaning: 'Deeply sorrowful, pained at heart. "It grieved him at his heart" — God experienced profound sorrow at mankind\'s wickedness before the Flood.',
    kjv_context: 'Genesis 6:6; 1 Samuel 15:11; Ephesians 4:30',
    strongs_id: 'H6087 (atsab)'
  },
  {
    word: 'corrupt',
    modern_meaning: 'Morally depraved, ruined, spoiled, and rotted from within. "The earth also was corrupt before God, and the earth was filled with violence."',
    kjv_context: 'Genesis 6:11-12; Deuteronomy 32:5; Matthew 7:17',
    strongs_id: 'H7843 (shachath) / G5351 (phtheiro)'
  },
  {
    word: 'nostrils',
    modern_meaning: 'The openings of the nose. God breathed the breath of life "into his nostrils" and man became a living soul. Also used of God\'s anger — the "blast of thy nostrils."',
    kjv_context: 'Genesis 2:7; Genesis 7:22; Exodus 15:8; 2 Samuel 22:16',
    strongs_id: 'H639 (aph)'
  },
  {
    word: 'fowl',
    modern_meaning: 'Birds; any winged creature that flies. "Fowl of the air" is the KJV phrase for all birds — from sparrows to eagles.',
    kjv_context: 'Genesis 1:20; Genesis 7:14; Matthew 6:26',
    strongs_id: 'H5775 (owph) / G4071 (peteinon)'
  },
  {
    word: 'asswaged',
    modern_meaning: 'KJV spelling of "assuaged" — to lessen, diminish, calm down, or subside. "The waters asswaged" means the floodwaters receded.',
    kjv_context: 'Genesis 8:1; Job 16:5-6',
    strongs_id: 'H7918 (shakak) / H2820 (chasak)'
  },
  {
    word: 'abated',
    modern_meaning: 'Decreased, diminished, subsided, or reduced in intensity. "The waters were abated from off the earth."',
    kjv_context: 'Genesis 8:3; Genesis 8:8; Deuteronomy 34:7; Judges 8:3',
    strongs_id: 'H2637 (chaser) / H7043 (qalal)'
  },
  {
    word: 'raven',
    modern_meaning: 'A large, intelligent black bird of the crow family. Noah sent forth a raven first, which flew to and fro. God also uses ravens to feed His servants (Elijah).',
    kjv_context: 'Genesis 8:7; 1 Kings 17:4; Luke 12:24',
    strongs_id: 'H6158 (oreb)'
  },
  {
    word: 'dove',
    modern_meaning: 'A gentle, clean bird symbolizing peace, purity, and the Holy Spirit. Noah sent forth a dove which returned with an olive leaf, signifying the receding of the Flood.',
    kjv_context: 'Genesis 8:8-12; Matthew 3:16; Song of Solomon 2:14',
    strongs_id: 'H3123 (yonah) / G4058 (peristera)'
  },
  {
    word: 'sole',
    modern_meaning: 'The bottom surface of the foot. "The dove found no rest for the sole of her foot" — there was no dry ground to stand upon.',
    kjv_context: 'Genesis 8:9; Deuteronomy 11:24; Joshua 1:3',
    strongs_id: 'H3709 (kaph)'
  },
  {
    word: 'altar',
    modern_meaning: 'A raised structure or platform of earth, stone, or bronze on which sacrifices and offerings are presented to God. Noah built the first recorded altar after the Flood.',
    kjv_context: 'Genesis 8:20; Genesis 12:7; Exodus 27:1; Hebrews 13:10',
    strongs_id: 'H4196 (mizbeach) / G2379 (thusiasterion)'
  },
  {
    word: 'dread',
    modern_meaning: 'Intense fear, terror, or awe. "The dread of you shall be upon every beast" — God placed a protective fear of mankind upon the animal kingdom after the Flood.',
    kjv_context: 'Genesis 9:2; Deuteronomy 2:25; Job 13:21',
    strongs_id: 'H4172 (mora)'
  },
  {
    word: 'uncovered',
    modern_meaning: 'Made bare, exposed, revealed. Used both literally (Noah "was uncovered within his tent") and figuratively for exposing sin or shame.',
    kjv_context: 'Genesis 9:21; Leviticus 18:6; Isaiah 47:3',
    strongs_id: 'H1540 (galah)'
  },
  {
    word: 'enlarge',
    modern_meaning: 'To expand, extend borders, increase territory or influence. "God shall enlarge Japheth" — a prophecy of widespread expansion.',
    kjv_context: 'Genesis 9:27; Deuteronomy 12:20; Isaiah 54:2',
    strongs_id: 'H6601 (pathah) / H7337 (rachav)'
  },
  {
    word: 'gentiles',
    modern_meaning: 'Hebrew "goyim": The nations; non-Jewish peoples. In the NT, all people groups outside of ethnic Israel, to whom the Gospel was extended through Paul\'s apostolic mission.',
    kjv_context: 'Genesis 10:5; Isaiah 42:6; Acts 13:47; Romans 11:13',
    strongs_id: 'H1471 (goy) / G1484 (ethnos)'
  },
  {
    word: 'kingdom',
    modern_meaning: 'A realm ruled by a king; sovereign dominion and authority. In Scripture, it spans earthly empires and the eternal, unshakable Kingdom of God and His Christ.',
    kjv_context: 'Genesis 10:10; Daniel 2:44; Matthew 6:33; Revelation 11:15',
    strongs_id: 'H4467 (mamlakah) / G932 (basileia)'
  },
  {
    word: 'yeast',
    modern_meaning: 'A leavening agent that causes dough to rise by fermentation. In Scripture, "leaven" (yeast) is used figuratively for both the pervasive spread of sin and the growth of the Kingdom.',
    kjv_context: 'Exodus 12:15; Matthew 13:33; 1 Corinthians 5:6',
    strongs_id: 'H7603 (seor) / G2219 (zume)'
  },

  // =========================================================================
  // ARCHAIC VERB FORMS (HIGH-FREQUENCY KJV GRAMMAR)
  // =========================================================================
  {
    word: 'saith',
    modern_meaning: 'Archaic third-person singular: "Says." Used extensively in prophetic speech: "Thus saith the LORD" = "This is what the LORD says."',
    kjv_context: 'Isaiah 1:18; John 14:6; Revelation 2:1',
    strongs_id: 'H559 (amar) / G3004 (lego)'
  },
  {
    word: 'shalt',
    modern_meaning: 'Archaic second-person singular: "You shall / you will." Used in commands and promises: "Thou shalt not kill" = "You shall not murder."',
    kjv_context: 'Exodus 20:13; Deuteronomy 6:5; Matthew 22:37',
    strongs_id: 'N/A (grammatical form)'
  },
  {
    word: 'doth',
    modern_meaning: 'Archaic third-person singular: "Does." Example: "The Lord GOD doth speak" = "The Lord God does speak."',
    kjv_context: 'Psalm 1:2; Proverbs 31:11; Amos 3:8',
    strongs_id: 'N/A (grammatical form)'
  },
  {
    word: 'wilt',
    modern_meaning: 'Archaic second-person singular: "You will." Example: "Wilt thou go with this man?" = "Will you go with this man?"',
    kjv_context: 'Genesis 24:58; Psalm 51:16; John 14:22',
    strongs_id: 'N/A (grammatical form)'
  },
  {
    word: 'smote',
    modern_meaning: 'Past tense of "smite": Struck with great force, delivered a powerful blow, or defeated. "Moses smote the rock" — he struck the rock and water flowed.',
    kjv_context: 'Exodus 17:6; Numbers 20:11; 1 Samuel 17:49',
    strongs_id: 'H5221 (nakah)'
  },
  {
    word: 'spake',
    modern_meaning: 'Archaic past tense of "speak": Spoke, uttered words. "And God spake all these words" = "And God spoke all these words."',
    kjv_context: 'Exodus 20:1; Numbers 12:2; John 12:29',
    strongs_id: 'H1696 (dabar) / G2980 (laleo)'
  },
  {
    word: 'begat',
    modern_meaning: 'Archaic past tense of "beget": Fathered, sired, became the biological father of. The genealogical formula throughout Genesis: "And Adam begat Seth."',
    kjv_context: 'Genesis 5:3; Matthew 1:2',
    strongs_id: 'H3205 (yalad) / G1080 (gennao)'
  },
  {
    word: 'sware',
    modern_meaning: 'Archaic past tense of "swear": Took an oath, made a solemn vow. "The LORD sware unto David" = "The LORD swore to David."',
    kjv_context: 'Genesis 21:31; Genesis 26:3; Hebrews 3:11',
    strongs_id: 'H7650 (shaba)'
  },
  {
    word: 'wrought',
    modern_meaning: 'Archaic past tense of "work": Accomplished, fashioned, performed. "What hath God wrought!" = "What has God accomplished!" Also means "caused" or "produced."',
    kjv_context: 'Numbers 23:23; 1 Samuel 6:6; James 2:22',
    strongs_id: 'H6466 (paal) / G2038 (ergazomai)'
  },

  // =========================================================================
  // GENESIS 1-11 VOCABULARY
  // =========================================================================
  {
    word: 'firmament',
    modern_meaning: 'The vast expanse of sky and atmosphere. Hebrew "raqia" (beaten/stretched-out surface). God called the firmament "Heaven" — the visible dome of the sky separating waters above from waters below.',
    kjv_context: 'Genesis 1:6-8; Psalm 19:1; Daniel 12:3',
    strongs_id: 'H7549 (raqia)'
  },
  {
    word: 'void',
    modern_meaning: 'Empty, formless, desolate, without content or purpose. "The earth was without form, and void" — a primordial chaos before God\'s creative ordering.',
    kjv_context: 'Genesis 1:2; Isaiah 45:18; Jeremiah 4:23',
    strongs_id: 'H922 (bohu)'
  },
  {
    word: 'dominion',
    modern_meaning: 'Sovereign authority, ruling power, and stewardship. God granted mankind "dominion over the fish of the sea, and over the fowl of the air" — delegated kingship over creation.',
    kjv_context: 'Genesis 1:26; Psalm 8:6; Daniel 7:14; Romans 6:14',
    strongs_id: 'H7287 (radah) / G2963 (kuriotes)'
  },
  {
    word: 'subdue',
    modern_meaning: 'To bring under control, conquer, master, or cultivate. Part of the original cultural mandate: "Be fruitful, and multiply, and replenish the earth, and subdue it."',
    kjv_context: 'Genesis 1:28; Micah 7:19; Philippians 3:21',
    strongs_id: 'H3533 (kavash)'
  },
  {
    word: 'replenish',
    modern_meaning: 'To fill up, make full, or stock abundantly. In KJV English, "replenish" simply meant "to fill" (not "refill"). "Be fruitful, and multiply, and replenish the earth."',
    kjv_context: 'Genesis 1:28; Genesis 9:1; Isaiah 2:6',
    strongs_id: 'H4390 (male)'
  },
  {
    word: 'herb',
    modern_meaning: 'Any green plant, vegetation, or herbage. "Every herb bearing seed" — God gave all seed-bearing plants as food to mankind and animals.',
    kjv_context: 'Genesis 1:29; Genesis 3:18; Psalm 104:14; Romans 14:2',
    strongs_id: 'H6212 (esev) / G3001 (lachanon)'
  },
  {
    word: 'likeness',
    modern_meaning: 'Resemblance, image, form, or pattern. "Let us make man in our image, after our likeness" — humanity created to resemble God in moral, rational, and spiritual nature.',
    kjv_context: 'Genesis 1:26; Genesis 5:3; Romans 8:3; Philippians 2:7',
    strongs_id: 'H1823 (demuth) / G3669 (homoiosis)'
  },
  {
    word: 'cursed',
    modern_meaning: 'Placed under a divine judgment, condemned, or doomed to suffering. God cursed the serpent, the ground, and Cain — invoking consequences for sin.',
    kjv_context: 'Genesis 3:14; Genesis 3:17; Genesis 4:11; Galatians 3:13',
    strongs_id: 'H779 (arar) / G2672 (kataraomai)'
  },
  {
    word: 'thorns',
    modern_meaning: 'Sharp, woody spines on plants. Part of the curse on the ground after the Fall: "Thorns also and thistles shall it bring forth to thee." Jesus wore a crown of thorns.',
    kjv_context: 'Genesis 3:18; Matthew 27:29; Hebrews 6:8',
    strongs_id: 'H6975 (qots) / G173 (akantha)'
  },
  {
    word: 'thistles',
    modern_meaning: 'Prickly weeds with sharp spines, a nuisance to farmers. Paired with thorns as part of the curse — the ground would resist cultivation.',
    kjv_context: 'Genesis 3:18; Hosea 10:8; Matthew 7:16',
    strongs_id: 'H1863 (dardar)'
  },
  {
    word: 'offering',
    modern_meaning: 'A gift, sacrifice, or presentation brought before God. The Hebrew "qorban" (that which is brought near). Abel brought a pleasing blood offering; Cain brought a rejected offering of fruit.',
    kjv_context: 'Genesis 4:3-4; Leviticus 1:2; Hebrews 10:10',
    strongs_id: 'H4503 (minchah) / H7133 (qorban) / G4376 (prosphora)'
  },
  {
    word: 'countenance',
    modern_meaning: 'The face, facial expression, or visible demeanor. "Why is thy countenance fallen?" — God observed Cain\'s angry, downcast expression.',
    kjv_context: 'Genesis 4:5-6; Numbers 6:26; Proverbs 15:13',
    strongs_id: 'H6440 (paneh)'
  },
  {
    word: 'wroth',
    modern_meaning: 'Archaic: Intensely angry, furious, filled with wrath. "Cain was very wroth" = "Cain was extremely angry."',
    kjv_context: 'Genesis 4:5; Genesis 31:36; 2 Chronicles 26:19',
    strongs_id: 'H2734 (charah)'
  },
  {
    word: 'pitch',
    modern_meaning: 'A thick, dark, waterproof substance (bitumen/tar) used to seal the Ark inside and out. Also translated "tar" or "asphalt."',
    kjv_context: 'Genesis 6:14; Exodus 2:3; Isaiah 34:9',
    strongs_id: 'H3722 (kaphar) — to cover / smear'
  },
  {
    word: 'cubit',
    modern_meaning: 'An ancient unit of length measured from the elbow to the fingertip — approximately 18 inches (45 cm). The Ark was 300 cubits long (about 450 feet / 137 meters).',
    kjv_context: 'Genesis 6:15; Exodus 25:10; Matthew 6:27',
    strongs_id: 'H520 (ammah) / G4083 (pechus)'
  },
  {
    word: 'ark',
    modern_meaning: 'A large vessel, chest, or container. Noah\'s Ark was the massive ship built to preserve life through the Flood. The Ark of the Covenant was the gold-covered chest holding the Tablets of the Law.',
    kjv_context: 'Genesis 6:14; Exodus 25:10; Hebrews 11:7',
    strongs_id: 'H8392 (tebah) / H727 (aron)'
  },
  {
    word: 'covenant',
    modern_meaning: 'A solemn, binding agreement or treaty between two parties, sealed with blood or an oath. God\'s covenants with Noah, Abraham, Moses, David, and the New Covenant in Christ are the backbone of Scripture.',
    kjv_context: 'Genesis 9:9; Genesis 15:18; Jeremiah 31:31; Luke 22:20',
    strongs_id: 'H1285 (berith) / G1242 (diatheke)'
  },
  {
    word: 'token',
    modern_meaning: 'A sign, pledge, or visible reminder of a covenant or promise. The rainbow is the "token of the covenant" between God and the earth.',
    kjv_context: 'Genesis 9:12-13; Genesis 17:11; Exodus 13:16',
    strongs_id: 'H226 (oth)'
  },

  // =========================================================================
  // CULTURAL & MATERIAL OBJECTS
  // =========================================================================
  {
    word: 'ephod',
    modern_meaning: 'A sacred vestment worn by the High Priest, made of gold, blue, purple, and scarlet linen, bearing two onyx shoulder-stones engraved with the twelve tribes of Israel.',
    kjv_context: 'Exodus 28:6; 1 Samuel 23:9; Judges 8:27',
    strongs_id: 'H646 (ephod)'
  },
  {
    word: 'tabernacle',
    modern_meaning: 'Hebrew "mishkan" (dwelling place). The portable tent-sanctuary of God designed by divine pattern at Sinai, where God\'s glory dwelt among Israel during the wilderness journey.',
    kjv_context: 'Exodus 25:9; Exodus 40:34; Hebrews 9:2-3',
    strongs_id: 'H4908 (mishkan) / G4633 (skene)'
  },
  {
    word: 'candlestick',
    modern_meaning: 'The golden lampstand (menorah) with seven branches, hammered from one talent of pure gold. It illuminated the Holy Place of the Tabernacle and Temple.',
    kjv_context: 'Exodus 25:31; Zechariah 4:2; Revelation 1:20',
    strongs_id: 'H4501 (menorah) / G3087 (luchnia)'
  },
  {
    word: 'ark of the covenant',
    modern_meaning: 'The gold-overlaid acacia wood chest containing the tablets of the Ten Commandments, Aaron\'s budding rod, and a jar of manna — God\'s throne between the cherubim.',
    kjv_context: 'Exodus 25:10; Joshua 3:3; Hebrews 9:4; Revelation 11:19',
    strongs_id: 'H727 (aron) + H1285 (berith)'
  },
  {
    word: 'mercy seat',
    modern_meaning: 'The pure gold lid atop the Ark of the Covenant, flanked by two cherubim. The place where the High Priest sprinkled sacrificial blood on the Day of Atonement — where God met with man.',
    kjv_context: 'Exodus 25:17-22; Leviticus 16:14; Romans 3:25',
    strongs_id: 'H3727 (kapporeth) / G2435 (hilasterion)'
  },
  {
    word: 'shewbread',
    modern_meaning: 'Literally "bread of the Presence" — twelve loaves arranged on a golden table in the Holy Place, representing the twelve tribes of Israel perpetually before God.',
    kjv_context: 'Exodus 25:30; Leviticus 24:5-9; Matthew 12:4',
    strongs_id: 'H3899 + H6440 (lechem panim)'
  },
  {
    word: 'censer',
    modern_meaning: 'A vessel or pan used for burning incense. The priest carried a golden censer into the Holy of Holies on the Day of Atonement.',
    kjv_context: 'Leviticus 16:12; Numbers 16:6; Revelation 8:3',
    strongs_id: 'H4289 (machtah) / G3031 (libanotos)'
  },
  {
    word: 'sackcloth',
    modern_meaning: 'A coarse, dark fabric woven from goat or camel hair, worn next to the skin as a sign of mourning, repentance, or deep grief.',
    kjv_context: 'Genesis 37:34; 2 Samuel 3:31; Matthew 11:21; Revelation 6:12',
    strongs_id: 'H8242 (saq) / G4526 (sakkos)'
  },
  {
    word: 'ashes',
    modern_meaning: 'The powdery residue left after burning. Sitting in ashes with sackcloth was the ultimate expression of humiliation, grief, and repentance before God.',
    kjv_context: 'Genesis 18:27; Job 42:6; Esther 4:1; Matthew 11:21',
    strongs_id: 'H665 (epher) / G4700 (spodos)'
  },
  {
    word: 'winepress',
    modern_meaning: 'A trough or vat cut in rock where grapes were trodden underfoot to extract juice. Used figuratively for God\'s judgment ("the winepress of the wrath of God").',
    kjv_context: 'Isaiah 63:3; Joel 3:13; Revelation 14:19-20',
    strongs_id: 'H1660 (gath) / G3025 (lenos)'
  },
  {
    word: 'threshingfloor',
    modern_meaning: 'A flat, hard-packed area of ground where harvested grain was separated from chaff by beating or trampling. Sacred sites — David bought the threshingfloor of Araunah for Solomon\'s Temple.',
    kjv_context: 'Genesis 50:10; 2 Samuel 24:18; Matthew 3:12',
    strongs_id: 'H1637 (goren) / G257 (halon)'
  },
  {
    word: 'mantle',
    modern_meaning: 'A large outer cloak or robe of authority. Elijah\'s mantle was the symbol of prophetic anointing — passed to Elisha when Elijah ascended.',
    kjv_context: '1 Kings 19:19; 2 Kings 2:13-14; Ezra 9:3',
    strongs_id: 'H155 (addereth)'
  },
  {
    word: 'girdle',
    modern_meaning: 'A belt, sash, or waistband used to cinch robes for travel or work. "Gird up thy loins" meant tucking the robe into the belt to prepare for action.',
    kjv_context: '2 Kings 1:8; Matthew 3:4; Ephesians 6:14; Revelation 1:13',
    strongs_id: 'H232 (ezor) / G2223 (zone)'
  },
  {
    word: 'myrrh',
    modern_meaning: 'A costly aromatic resin from the Commiphora tree, used in anointing oil, perfume, embalming, and medicine. One of the three gifts the Magi brought to the infant Jesus.',
    kjv_context: 'Exodus 30:23; Matthew 2:11; John 19:39',
    strongs_id: 'H4753 (mor) / G4666 (smurna)'
  },
  {
    word: 'frankincense',
    modern_meaning: 'A precious, fragrant gum resin burned as incense in worship. It symbolizes prayer ascending to God. One of the Magi\'s gifts representing Christ\'s deity and priestly ministry.',
    kjv_context: 'Exodus 30:34; Leviticus 2:1; Matthew 2:11; Revelation 18:13',
    strongs_id: 'H3828 (lebonah) / G3030 (libanos)'
  },
  {
    word: 'shekel',
    modern_meaning: 'A unit of weight and the standard silver coin of Israel, approximately 11 grams (0.4 oz). "The shekel of the sanctuary" was the official standard for sacred transactions.',
    kjv_context: 'Genesis 23:15; Exodus 30:13; Matthew 17:27',
    strongs_id: 'H8255 (sheqel)'
  },
  {
    word: 'denarius',
    modern_meaning: 'A Roman silver coin equal to one day\'s wage for a common laborer. Jesus used the denarius to answer the question about paying taxes to Caesar.',
    kjv_context: 'Matthew 20:2; Matthew 22:19; Revelation 6:6',
    strongs_id: 'G1220 (denarion)'
  },
  {
    word: 'farthing',
    modern_meaning: 'A very small Roman copper coin, worth only 1/64 of a denarius. Jesus taught that not even a sparrow falls without the Father, though two are sold for a farthing.',
    kjv_context: 'Matthew 5:26; Matthew 10:29; Mark 12:42',
    strongs_id: 'G787 (assarion) / G2835 (kodrantes)'
  },
  {
    word: 'mite',
    modern_meaning: 'The smallest coin in circulation, a Jewish bronze coin (lepton), worth half a farthing. The widow\'s "two mites" were her entire livelihood — praised by Jesus as the greatest offering.',
    kjv_context: 'Mark 12:42; Luke 21:2',
    strongs_id: 'G3016 (lepton)'
  },

  // =========================================================================
  // THEOLOGICAL & SPIRITUAL CONCEPTS
  // =========================================================================
  {
    word: 'propitiation',
    modern_meaning: 'The atoning sacrifice that satisfies God\'s righteous wrath against sin. Christ is "the propitiation for our sins" — His death fully appeased divine justice.',
    kjv_context: 'Romans 3:25; 1 John 2:2; 1 John 4:10',
    strongs_id: 'G2435 (hilasterion) / G2434 (hilasmos)'
  },
  {
    word: 'atonement',
    modern_meaning: 'Hebrew "kaphar" (to cover). The act of making amends for sin through substitutionary sacrifice — covering sin by the shedding of blood. Prefigured in Levitical sacrifices, fulfilled in Christ.',
    kjv_context: 'Leviticus 16:30; Leviticus 17:11; Romans 5:11',
    strongs_id: 'H3722 (kaphar) / G2643 (katallage)'
  },
  {
    word: 'sanctification',
    modern_meaning: 'The process of being set apart, made holy, and progressively conformed to the image of Christ by the working of the Holy Spirit.',
    kjv_context: '1 Thessalonians 4:3; 2 Thessalonians 2:13; Hebrews 12:14',
    strongs_id: 'G38 (hagiasmos)'
  },
  {
    word: 'justification',
    modern_meaning: 'The legal act of God declaring a sinner righteous through faith in Christ\'s atoning work — not guilty, but credited with the perfect righteousness of Jesus.',
    kjv_context: 'Romans 3:24; Romans 4:25; Romans 5:1; Galatians 2:16',
    strongs_id: 'G1347 (dikaiosis)'
  },
  {
    word: 'redemption',
    modern_meaning: 'Deliverance by the payment of a ransom price. The buying back of a slave from bondage. Christ\'s blood is the ransom that redeems believers from the slavery of sin and death.',
    kjv_context: 'Exodus 6:6; Psalm 130:7; Ephesians 1:7; Colossians 1:14',
    strongs_id: 'H1353 (geullah) / G629 (apolutrosis)'
  },
  {
    word: 'transgression',
    modern_meaning: 'Willful crossing of a known boundary; deliberate violation of God\'s law. More intentional than "sin" — an active rebellion or trespass against divine authority.',
    kjv_context: 'Psalm 32:1; Isaiah 53:5; Romans 4:25; 1 John 3:4',
    strongs_id: 'H6588 (pesha) / G3847 (parabasis)'
  },
  {
    word: 'iniquity',
    modern_meaning: 'Moral perversity, crookedness, or twisted deviation from what is right. The deep-rooted corruption and guilt of sin within the human heart.',
    kjv_context: 'Psalm 51:2; Isaiah 53:5-6; Romans 6:19',
    strongs_id: 'H5771 (avon) / G458 (anomia)'
  },
  {
    word: 'abomination',
    modern_meaning: 'Something utterly detestable, loathsome, and revolting to God. Used for idolatry, injustice, and particularly offensive sins.',
    kjv_context: 'Leviticus 18:22; Proverbs 6:16; Proverbs 12:22; Revelation 21:27',
    strongs_id: 'H8441 (toebah) / G946 (bdelugma)'
  },
  {
    word: 'blasphemy',
    modern_meaning: 'Speaking evil of God; profaning or reviling the sacred name, character, or works of God. The Pharisees accused Jesus of blasphemy for claiming to be the Son of God.',
    kjv_context: 'Leviticus 24:16; Matthew 12:31; Matthew 26:65; Revelation 13:6',
    strongs_id: 'G988 (blasphemia)'
  },
  {
    word: 'repentance',
    modern_meaning: 'A complete change of mind, heart, and direction — turning away from sin and turning toward God. Not merely regret, but a transformation of will that produces changed behavior.',
    kjv_context: 'Matthew 3:8; Luke 15:7; Acts 2:38; 2 Corinthians 7:10',
    strongs_id: 'H5162 (nacham) / G3341 (metanoia)'
  },
  {
    word: 'intercession',
    modern_meaning: 'Standing in the gap; pleading or praying on behalf of another person before God. Christ ever lives to make intercession for His people.',
    kjv_context: 'Isaiah 53:12; Romans 8:26-27; Romans 8:34; Hebrews 7:25',
    strongs_id: 'H6293 (paga) / G1793 (entugchano)'
  },
  {
    word: 'supplication',
    modern_meaning: 'A humble, earnest, and specific petition or plea to God, often with tears and deep emotion. More intense and personal than general prayer.',
    kjv_context: '1 Kings 8:28; Philippians 4:6; 1 Timothy 2:1; Hebrews 5:7',
    strongs_id: 'H8467 (techinnah) / G1162 (deesis)'
  },
  {
    word: 'circumcision',
    modern_meaning: 'The removal of the male foreskin on the eighth day, the physical sign of God\'s covenant with Abraham. In the NT, spiritual circumcision is the cutting away of the sinful nature.',
    kjv_context: 'Genesis 17:10; Romans 2:29; Colossians 2:11; Philippians 3:3',
    strongs_id: 'H4135 (mul) / G4061 (peritome)'
  },
  {
    word: 'tithe',
    modern_meaning: 'A tenth (10%) of income or produce given to God, a practice predating Mosaic Law (Abraham tithed to Melchizedek). It supported the Levitical priests and the Temple service.',
    kjv_context: 'Genesis 14:20; Leviticus 27:30; Malachi 3:10; Matthew 23:23',
    strongs_id: 'H4643 (maaser) / G1181 (dekate)'
  },
  {
    word: 'firstfruits',
    modern_meaning: 'The first and best portion of the harvest, offered to God before the rest was consumed. Christ is "the firstfruits of them that slept" — the first to rise in resurrection glory.',
    kjv_context: 'Exodus 23:19; Leviticus 23:10; 1 Corinthians 15:20; Romans 8:23',
    strongs_id: 'H1061 (bikkur) / G536 (aparche)'
  },
  {
    word: 'burnt offering',
    modern_meaning: 'Hebrew "olah" (that which ascends). A whole animal sacrifice completely consumed by fire on the altar, ascending as "a sweet savour" — symbolizing total consecration and atonement.',
    kjv_context: 'Genesis 22:2; Leviticus 1:3; Psalm 51:16-19',
    strongs_id: 'H5930 (olah) / G3646 (holokautoma)'
  },
  {
    word: 'sin offering',
    modern_meaning: 'Hebrew "chattat" (to miss the mark). A sacrifice specifically for purifying from sin — the blood was sprinkled before the veil of the sanctuary.',
    kjv_context: 'Leviticus 4:3; Leviticus 6:25; 2 Corinthians 5:21',
    strongs_id: 'H2403 (chattat)'
  },
  {
    word: 'trespass offering',
    modern_meaning: 'Hebrew "asham" (guilt offering). A sacrifice for specific violations against God\'s holy things or against a neighbor, requiring restitution plus one-fifth.',
    kjv_context: 'Leviticus 5:6; Leviticus 7:1; Isaiah 53:10',
    strongs_id: 'H817 (asham)'
  },
  {
    word: 'sabbath',
    modern_meaning: 'Hebrew "shabbat" (to cease, rest). The seventh day of the week, set apart by God from creation as a day of holy rest, worship, and cessation from labor.',
    kjv_context: 'Genesis 2:2-3; Exodus 20:8-11; Mark 2:27; Hebrews 4:9',
    strongs_id: 'H7676 (shabbath) / G4521 (sabbaton)'
  },
  {
    word: 'jubilee',
    modern_meaning: 'Hebrew "yovel" (ram\'s horn). Every 50th year, a sacred reset when all debts were cancelled, slaves freed, and ancestral lands returned — a year of liberty, restoration, and grace.',
    kjv_context: 'Leviticus 25:10; Leviticus 27:24; Isaiah 61:1-2',
    strongs_id: 'H3104 (yobel)'
  },
  {
    word: 'remnant',
    modern_meaning: 'The small, faithful surviving portion left after judgment — the preserved few who remain loyal to God when the majority falls away.',
    kjv_context: 'Isaiah 10:21; Micah 5:7-8; Romans 9:27; Romans 11:5',
    strongs_id: 'H7611 (sheerith) / G3005 (leimma)'
  },

  // =========================================================================
  // MILITARY & GOVERNMENT
  // =========================================================================
  {
    word: 'chariot',
    modern_meaning: 'A two-wheeled horse-drawn war vehicle, the ancient equivalent of a tank. Pharaoh\'s chariots pursued Israel to the Red Sea; Elijah was taken to heaven in a fiery chariot.',
    kjv_context: 'Exodus 14:23; 2 Kings 2:11; 2 Kings 6:17; Revelation 9:9',
    strongs_id: 'H7393 (rekev) / G716 (harma)'
  },
  {
    word: 'buckler',
    modern_meaning: 'A small, round defensive shield held in one hand during close combat. "The LORD is my buckler" — God is the believer\'s personal shield of protection.',
    kjv_context: '2 Samuel 22:31; Psalm 18:2; Proverbs 2:7',
    strongs_id: 'H4043 (magen) / H6793 (tsinnah)'
  },
  {
    word: 'quiver',
    modern_meaning: 'A container carried on the back or at the hip for holding arrows. "Happy is the man that hath his quiver full of them" — children are compared to arrows.',
    kjv_context: 'Genesis 27:3; Psalm 127:5; Isaiah 49:2; Lamentations 3:13',
    strongs_id: 'H827 (ashpah)'
  },
  {
    word: 'stronghold',
    modern_meaning: 'A fortified defensive position or fortress. Used both literally for military fortifications and spiritually: "The LORD is a stronghold in the day of trouble."',
    kjv_context: 'Judges 6:2; 2 Samuel 5:7; Nahum 1:7; 2 Corinthians 10:4',
    strongs_id: 'H4686 (matsud) / G3794 (ochuroma)'
  },
  {
    word: 'host',
    modern_meaning: 'A vast army or multitude. "The LORD of hosts" (Yahweh Tseva\'ot) is the Commander of heaven\'s angelic armies and all the starry host of creation.',
    kjv_context: 'Genesis 2:1; 1 Samuel 17:45; Psalm 148:2; Luke 2:13',
    strongs_id: 'H6635 (tsaba) / G4756 (stratia)'
  },
  {
    word: 'tribute',
    modern_meaning: 'A tax, levy, or forced payment exacted by a conquering king or ruling authority. Also required labor imposed on a subjugated people.',
    kjv_context: 'Numbers 31:28; 2 Kings 17:3; Matthew 22:17; Romans 13:7',
    strongs_id: 'H4522 (mas) / G5411 (phoros)'
  },
  {
    word: 'bondage',
    modern_meaning: 'Slavery, captivity, or forced servitude. Israel\'s 400-year bondage in Egypt is the defining backdrop of the Exodus. In the NT, bondage to sin is broken by Christ.',
    kjv_context: 'Exodus 1:14; Exodus 2:23; John 8:34; Galatians 5:1',
    strongs_id: 'H5656 (avodah) / G1397 (douleia)'
  },
  {
    word: 'taskmaster',
    modern_meaning: 'A harsh overseer or foreman who drives forced laborers, especially the Egyptian slave-drivers who oppressed Israel with brickmaking.',
    kjv_context: 'Exodus 1:11; Exodus 3:7; Exodus 5:6',
    strongs_id: 'H5065 (nagas)'
  },
  {
    word: 'centurion',
    modern_meaning: 'A Roman military officer commanding approximately 100 soldiers. Several centurions in the NT showed remarkable faith — including the one at Capernaum and the one at the cross.',
    kjv_context: 'Matthew 8:5-10; Acts 10:1; Acts 27:43',
    strongs_id: 'G1543 (hekatontarches)'
  },

  // =========================================================================
  // AGRICULTURAL & NATURE
  // =========================================================================
  {
    word: 'sheaves',
    modern_meaning: 'Bundles of cut grain stalks tied together after harvesting. Joseph dreamed his brothers\' sheaves bowed down to his sheaf — prophesying their future obeisance.',
    kjv_context: 'Genesis 37:7; Ruth 2:7; Psalm 126:6',
    strongs_id: 'H485 (alummah) / H6016 (omer)'
  },
  {
    word: 'tares',
    modern_meaning: 'A poisonous weed (darnel) that closely resembles wheat until harvest. Jesus\' parable: An enemy sows tares among wheat, but they\'re separated at the final judgment.',
    kjv_context: 'Matthew 13:25-30; Matthew 13:36-43',
    strongs_id: 'G2215 (zizanion)'
  },
  {
    word: 'chaff',
    modern_meaning: 'The worthless husks and dry outer covering of grain, separated during winnowing and blown away by the wind. Symbolizes the ungodly who have no substance.',
    kjv_context: 'Psalm 1:4; Matthew 3:12; Luke 3:17',
    strongs_id: 'H4671 (mots) / G892 (achuron)'
  },
  {
    word: 'vineyard',
    modern_meaning: 'A cultivated plot of grapevines. Israel is God\'s vineyard (Isaiah 5). Jesus taught parables of vineyard laborers and the wicked tenants who killed the owner\'s son.',
    kjv_context: 'Genesis 9:20; Isaiah 5:1-7; Matthew 20:1; Matthew 21:33',
    strongs_id: 'H3754 (kerem) / G290 (ampelon)'
  },
  {
    word: 'mustard seed',
    modern_meaning: 'The tiny, almost microscopic seed of the mustard plant that grows into a large shrub. Jesus used it to illustrate how the Kingdom of God starts infinitely small but grows immensely.',
    kjv_context: 'Matthew 13:31-32; Matthew 17:20; Luke 17:6',
    strongs_id: 'G4615 (sinapi)'
  },
  {
    word: 'wormwood',
    modern_meaning: 'A bitter, toxic herb (Artemisia). Used figuratively for bitterness, calamity, and divine judgment. In Revelation, a star called "Wormwood" poisons a third of the earth\'s waters.',
    kjv_context: 'Deuteronomy 29:18; Proverbs 5:4; Revelation 8:11',
    strongs_id: 'H3939 (laanah) / G894 (apsinthos)'
  },
  {
    word: 'gall',
    modern_meaning: 'An extremely bitter substance, possibly poison hemlock or bile. Offered to Jesus on the cross mixed with vinegar. Symbolizes bitterness and spiritual poison.',
    kjv_context: 'Deuteronomy 29:18; Psalm 69:21; Matthew 27:34; Acts 8:23',
    strongs_id: 'H7219 (rosh) / G5521 (chole)'
  },

  // =========================================================================
  // FAMILY & SOCIAL TERMS
  // =========================================================================
  {
    word: 'betrothed',
    modern_meaning: 'Formally engaged or pledged in marriage. In ancient Israel, betrothal was legally binding — equivalent to marriage though consummation had not yet occurred. Mary was "betrothed" to Joseph.',
    kjv_context: 'Deuteronomy 22:23; Matthew 1:18; Luke 1:27',
    strongs_id: 'H781 (aras) / G3423 (mnesteuo)'
  },
  {
    word: 'concubine',
    modern_meaning: 'A secondary wife or female companion with lower social and legal standing than a primary wife. Common in ancient Near Eastern culture but not God\'s original design.',
    kjv_context: 'Genesis 22:24; Judges 19:1; 2 Samuel 3:7',
    strongs_id: 'H6370 (pilegesh) / G3825 (pallake)'
  },
  {
    word: 'handmaid',
    modern_meaning: 'A female servant or slave-attendant. Also used as a humble self-designation: Mary said "Behold the handmaid of the Lord" — expressing total, willing submission to God\'s will.',
    kjv_context: 'Genesis 16:1; Ruth 3:9; 1 Samuel 1:11; Luke 1:38',
    strongs_id: 'H8198 (shiphchah) / G1399 (doule)'
  },
  {
    word: 'kinsman',
    modern_meaning: 'A blood relative, family member, or clansman. The "kinsman-redeemer" (go\'el) had the legal right and duty to buy back a relative\'s property, avenge blood, and marry a widow.',
    kjv_context: 'Leviticus 25:25; Ruth 2:20; Ruth 3:12-13',
    strongs_id: 'H1350 (goel)'
  },
  {
    word: 'kinsman-redeemer',
    modern_meaning: 'Hebrew "go\'el" — the nearest relative who redeems a family member from debt, slavery, or loss. Boaz was Ruth\'s kinsman-redeemer. Christ is the ultimate Go\'el who redeems His people.',
    kjv_context: 'Ruth 3:9; Ruth 4:4-6; Isaiah 59:20',
    strongs_id: 'H1350 (goel)'
  },
  {
    word: 'firstborn',
    modern_meaning: 'The eldest son who received a double portion of inheritance, the family leadership, and the priestly role. Christ is "the firstborn among many brethren" and "the firstborn from the dead."',
    kjv_context: 'Genesis 25:31; Exodus 13:2; Colossians 1:15; Colossians 1:18',
    strongs_id: 'H1060 (bekor) / G4416 (prototokos)'
  },
  {
    word: 'birthright',
    modern_meaning: 'The special rights of the firstborn son: double inheritance, family headship, and priestly privilege. Esau sold his birthright to Jacob for a bowl of red pottage.',
    kjv_context: 'Genesis 25:31-34; Genesis 27:36; Hebrews 12:16',
    strongs_id: 'H1062 (bekorah) / G4415 (prototokia)'
  },

  // =========================================================================
  // MORE ARCHAIC / CONTEXTUAL WORDS
  // =========================================================================
  {
    word: 'creeping',
    modern_meaning: 'Creeping things: small creatures that move along the ground — insects, reptiles, worms, and small animals. Part of God\'s creation on the sixth day.',
    kjv_context: 'Genesis 1:24; Genesis 1:26; Leviticus 11:41',
    strongs_id: 'H7431 (remes)'
  },
  {
    word: 'seedtime',
    modern_meaning: 'The planting season. God promised after the Flood: "While the earth remaineth, seedtime and harvest...shall not cease" — guaranteeing perpetual agricultural cycles.',
    kjv_context: 'Genesis 8:22',
    strongs_id: 'H2233 (zera)'
  },
  {
    word: 'harvest',
    modern_meaning: 'The gathering of ripe crops. Used literally for agriculture and figuratively for the ingathering of souls at the end of the age: "The harvest is the end of the world."',
    kjv_context: 'Genesis 8:22; Exodus 23:16; Matthew 9:37; Revelation 14:15',
    strongs_id: 'H7105 (qatsir) / G2326 (therismos)'
  },
  {
    word: 'veil',
    modern_meaning: 'A covering or curtain. The veil of the Temple separated the Holy Place from the Holy of Holies. At Christ\'s death, this thick veil was torn in two from top to bottom — opening access to God.',
    kjv_context: 'Exodus 26:31; 2 Chronicles 3:14; Matthew 27:51; Hebrews 10:20',
    strongs_id: 'H6532 (poreketh) / G2665 (katapetasma)'
  },
  {
    word: 'scarlet',
    modern_meaning: 'A vibrant red or crimson color, produced from the crushed bodies of the kermes insect. Used in Tabernacle fabrics and Rahab\'s cord. "Though your sins be as scarlet, they shall be as white as snow."',
    kjv_context: 'Exodus 25:4; Joshua 2:18; Isaiah 1:18; Matthew 27:28',
    strongs_id: 'H8144 (shani) / G2847 (kokkinos)'
  },
  {
    word: 'hyssop',
    modern_meaning: 'A small, bushy herb used for sprinkling blood and water in purification rituals. Used at the first Passover to paint blood on doorposts and at the cross to offer Jesus vinegar.',
    kjv_context: 'Exodus 12:22; Leviticus 14:4; Psalm 51:7; John 19:29',
    strongs_id: 'H231 (ezov) / G5301 (hussopos)'
  },
  {
    word: 'balm',
    modern_meaning: 'A fragrant, healing resin from Gilead, prized as medicine and a trade commodity. "Is there no balm in Gilead?" — Jeremiah\'s cry asking if there is any remedy for spiritual sickness.',
    kjv_context: 'Genesis 37:25; Genesis 43:11; Jeremiah 8:22; Jeremiah 46:11',
    strongs_id: 'H6875 (tsori)'
  },
  {
    word: 'talent',
    modern_meaning: 'The largest unit of weight in the ancient world (approximately 75 lbs / 34 kg). Used for weighing gold, silver, and bronze. In Jesus\' parable, talents represent God-given responsibilities.',
    kjv_context: 'Exodus 25:39; 2 Samuel 12:30; Matthew 25:15-28',
    strongs_id: 'H3603 (kikkar) / G5007 (talanton)'
  },
  {
    word: 'congregation',
    modern_meaning: 'The assembled gathering of the people of Israel before God; the covenant community convened for worship, judgment, or national affairs.',
    kjv_context: 'Exodus 12:3; Numbers 14:5; Psalm 22:22; Acts 13:43',
    strongs_id: 'H5712 (edah) / H6951 (qahal) / G1577 (ekklesia)'
  },
  {
    word: 'wilderness',
    modern_meaning: 'An uninhabited, arid desert or wasteland. Israel wandered 40 years in the wilderness. John the Baptist preached in the wilderness. Jesus was tempted in the wilderness.',
    kjv_context: 'Exodus 15:22; Numbers 14:33; Matthew 3:1; Matthew 4:1',
    strongs_id: 'H4057 (midbar) / G2048 (eremos)'
  },
  {
    word: 'laver',
    modern_meaning: 'A large bronze basin filled with water for ceremonial washing. Priests washed their hands and feet at the laver before entering the Tabernacle.',
    kjv_context: 'Exodus 30:18; Exodus 38:8; 1 Kings 7:38',
    strongs_id: 'H3595 (kiyyor)'
  },
  {
    word: 'timbrel',
    modern_meaning: 'A small hand-drum or tambourine, often played by women in joyful celebration. Miriam took a timbrel and led the women in praise after crossing the Red Sea.',
    kjv_context: 'Exodus 15:20; Judges 11:34; Psalm 150:4',
    strongs_id: 'H8596 (toph)'
  }
];

// =========================================================================
// INSERT INTO DATABASE
// =========================================================================
console.log(`Preparing to seed ${VOCAB.length} contextual vocabulary entries...`);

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

const updatedCount = insertMany(VOCAB);
console.log(`Successfully inserted/updated ${updatedCount} contextual vocabulary entries.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`Total Lexicon Entries in Database: ${totalCount}`);
console.log(`=======================================================`);
