const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to database at:', dbPath);
const db = new Database(dbPath);

const FINAL_MASTER_LEXICON = [
  // =========================================================================
  // 1. BIBLICAL ANIMALS, CREATURES & MYTHICAL BEASTS
  // =========================================================================
  {
    word: 'serpent',
    modern_meaning: 'Hebrew "nachash": A snake or cunning reptile. The crafty tempter in Eden who deceived Eve; Moses\' rod turned into a serpent; the bronze serpent lifted in the wilderness prefiguring Christ on the cross.',
    kjv_context: 'Genesis 3:1; Numbers 21:8-9; John 3:14; Revelation 12:9',
    strongs_id: 'H5175 (nachash) / G3789 (ophis)'
  },
  {
    word: 'eagle',
    modern_meaning: 'Majestic bird of prey with enormous wingspan, soaring to great heights. Symbol of God\'s protective power and swiftness ("bare you on eagles\' wings") and prophetic empires.',
    kjv_context: 'Exodus 19:4; Deuteronomy 32:11; Isaiah 40:31; Revelation 4:7',
    strongs_id: 'H5404 (nesher) / G105 (aetos)'
  },
  {
    word: 'swine',
    modern_meaning: 'Pigs — ceremonially unclean animals forbidden as food under Mosaic Law. The Gadarene demons entered swine; the Prodigal Son fed swine in his degradation.',
    kjv_context: 'Leviticus 11:7; Matthew 7:6; Matthew 8:32; Luke 15:15',
    strongs_id: 'H2386 (chazir) / G5519 (choiros)'
  },
  {
    word: 'dragon',
    modern_meaning: 'Hebrew "tannin": A great sea monster, serpent, or crocodile. In Revelation, "the great red dragon" is identified as Satan, the ancient serpent.',
    kjv_context: 'Isaiah 27:1; Isaiah 51:9; Ezekiel 29:3; Revelation 12:3-9; Revelation 20:2',
    strongs_id: 'H8577 (tannin) / G1404 (drakon)'
  },
  {
    word: 'locust',
    modern_meaning: 'A swarming, migratory grasshopper that devastates crops in massive plagues. The eighth plague of Egypt; also John the Baptist\'s wilderness food (locusts and wild honey).',
    kjv_context: 'Exodus 10:4; Joel 1:4; Matthew 3:4; Revelation 9:3',
    strongs_id: 'H697 (arbeh) / G200 (akris)'
  },
  {
    word: 'moth',
    modern_meaning: 'A fabric-destroying insect larva that silently eats away garments in storage. Jesus warned: "Lay not up for yourselves treasures upon earth, where moth and rust doth corrupt."',
    kjv_context: 'Job 4:19; Psalm 39:11; Matthew 6:19-20; James 5:2',
    strongs_id: 'H6211 (ash) / G4597 (ses)'
  },
  {
    word: 'owl',
    modern_meaning: 'A nocturnal bird of prey inhabiting desolate ruins and wastelands. Multiple species are listed as unclean. The Psalmist likened his sorrow to "an owl of the desert."',
    kjv_context: 'Leviticus 11:17; Psalm 102:6; Isaiah 34:15',
    strongs_id: 'H3563 (kos) / H3244 (yanshoph)'
  },
  {
    word: 'cankerworm',
    modern_meaning: 'The larval caterpillar stage of the locust that strips leaves, bark, and fruit from trees and vineyards. Part of Joel\'s devastating four-stage plague.',
    kjv_context: 'Joel 1:4; Joel 2:25; Nahum 3:15',
    strongs_id: 'H3218 (yeleq)'
  },
  {
    word: 'stork',
    modern_meaning: 'A large, clean-looking migratory bird whose faithful seasonal return Jeremiah contrasted with Israel\'s unfaithfulness: "The stork in the heaven knoweth her appointed times."',
    kjv_context: 'Leviticus 11:19; Psalm 104:17; Jeremiah 8:7; Zechariah 5:9',
    strongs_id: 'H2624 (chasidah)'
  },
  {
    word: 'scorpion',
    modern_meaning: 'A venomous arachnid with a curled stinging tail. Jesus gave His disciples authority to "tread on serpents and scorpions." Rehoboam threatened: "I will chastise you with scorpions."',
    kjv_context: 'Deuteronomy 8:15; Luke 10:19; 1 Kings 12:11; Revelation 9:5',
    strongs_id: 'H6137 (aqrab) / G4651 (skorpios)'
  },
  {
    word: 'sparrow',
    modern_meaning: 'A tiny, common, inexpensive bird sold two for a farthing — yet not one falls to the ground without the Father\'s knowledge. "Ye are of more value than many sparrows."',
    kjv_context: 'Psalm 84:3; Psalm 102:7; Matthew 10:29-31; Luke 12:6-7',
    strongs_id: 'H6833 (tsippor) / G4765 (strouthion)'
  },
  {
    word: 'whale',
    modern_meaning: 'A great sea creature or monster. "God created great whales" (Genesis 1:21). Jonah was swallowed by a "great fish" (often rendered "whale" in Matthew 12:40).',
    kjv_context: 'Genesis 1:21; Job 7:12; Ezekiel 32:2; Matthew 12:40',
    strongs_id: 'H8577 (tannin) / G2785 (ketos)'
  },
  {
    word: 'pelican',
    modern_meaning: 'A large waterbird inhabiting desolate wilderness. The Psalmist likened himself to "a pelican of the wilderness" — a picture of lonely, solitary mourning.',
    kjv_context: 'Leviticus 11:18; Psalm 102:6; Isaiah 34:11',
    strongs_id: 'H6893 (qaath)'
  },
  {
    word: 'vulture',
    modern_meaning: 'A large carrion-eating bird of prey with keen sight. Listed among unclean birds. "Where the body is, thither will the eagles [vultures] be gathered together."',
    kjv_context: 'Leviticus 11:14; Job 28:7; Isaiah 34:15',
    strongs_id: 'H344 (ayyah) / H1676 (daah)'
  },
  {
    word: 'bittern',
    modern_meaning: 'A secretive marsh bird (heron family) whose booming call haunts ruined, desolate cities: "I will make it a possession for the bittern" — God\'s judgment on Babylon.',
    kjv_context: 'Isaiah 14:23; Isaiah 34:11; Zephaniah 2:14',
    strongs_id: 'H7090 (qippod)'
  },
  {
    word: 'ostrich',
    modern_meaning: 'The largest living bird, described in Job 39 as foolish yet swift: "She leaveth her eggs in the earth...forgetteth that the foot may crush them."',
    kjv_context: 'Job 39:13-18; Lamentations 4:3',
    strongs_id: 'H3283 (yaen) / H5133 (notsah)'
  },
  {
    word: 'horseleach',
    modern_meaning: 'The leech — a blood-sucking parasitic worm: "The horseleach hath two daughters, crying, Give, give" — a proverb about insatiable greed.',
    kjv_context: 'Proverbs 30:15',
    strongs_id: 'H5936 (aluqah)'
  },
  {
    word: 'spider',
    modern_meaning: 'A web-spinning arachnid whose fragile web symbolizes the futile hope and flimsy security of the hypocrite: "Whose trust shall be a spider\'s web."',
    kjv_context: 'Job 8:14; Isaiah 59:5',
    strongs_id: 'H5908 (akkabish)'
  },
  {
    word: 'crane',
    modern_meaning: 'A tall, long-necked wading bird whose distinctive chattering cry Hezekiah compared to his own lamenting groans during his illness.',
    kjv_context: 'Isaiah 38:14; Jeremiah 8:7',
    strongs_id: 'H5483 (sus) / H5693 (agur)'
  },
  {
    word: 'hare',
    modern_meaning: 'A swift long-eared mammal (rabbit family) listed as unclean because it "cheweth the cud, but divideth not the hoof."',
    kjv_context: 'Leviticus 11:6; Deuteronomy 14:7',
    strongs_id: 'H768 (arnebeth)'
  },
  {
    word: 'heron',
    modern_meaning: 'A long-legged, long-necked wading waterbird listed among the unclean birds in the Levitical dietary laws.',
    kjv_context: 'Leviticus 11:19; Deuteronomy 14:18',
    strongs_id: 'H601 (anaphah)'
  },

  // =========================================================================
  // 2. GEMSTONES, PRECIOUS MATERIALS & MINERALS
  // =========================================================================
  {
    word: 'sapphire',
    modern_meaning: 'A brilliant deep-blue precious gem (possibly lapis lazuli in antiquity). Under God\'s feet was "a paved work of a sapphire stone, and as it were the body of heaven in his clearness."',
    kjv_context: 'Exodus 24:10; Exodus 28:18; Ezekiel 1:26; Revelation 21:19',
    strongs_id: 'H5601 (sappir) / G4552 (sappheiros)'
  },
  {
    word: 'emerald',
    modern_meaning: 'A vivid green precious gemstone. The rainbow around God\'s throne was "like unto an emerald." Third stone on the High Priest\'s breastplate.',
    kjv_context: 'Exodus 28:18; Ezekiel 28:13; Revelation 4:3; Revelation 21:19',
    strongs_id: 'H5306 (nophek) / G4665 (smaragdos)'
  },
  {
    word: 'topaz',
    modern_meaning: 'A yellow-gold translucent precious gem from Ethiopia/Cush. Second stone on the High Priest\'s breastplate and ninth foundation of New Jerusalem.',
    kjv_context: 'Exodus 28:17; Job 28:19; Ezekiel 28:13; Revelation 21:20',
    strongs_id: 'H6357 (pitdah) / G5116 (topazion)'
  },
  {
    word: 'diamond',
    modern_meaning: 'The hardest known gemstone. The sin of Judah was "written with a pen of iron, and with the point of a diamond." Sixth stone on the breastplate.',
    kjv_context: 'Exodus 28:18; Jeremiah 17:1; Ezekiel 28:13',
    strongs_id: 'H3095 (yahalom)'
  },
  {
    word: 'beryl',
    modern_meaning: 'A sea-green or golden-yellow precious gem. The wheels of Ezekiel\'s cherubim had "the appearance of beryl." Tenth stone on the breastplate.',
    kjv_context: 'Exodus 28:20; Ezekiel 1:16; Ezekiel 10:9; Daniel 10:6; Revelation 21:20',
    strongs_id: 'H8658 (tarshish) / G969 (berullos)'
  },
  {
    word: 'sardius',
    modern_meaning: 'A blood-red carnelian gem, the first stone on the High Priest\'s breastplate. God\'s appearance was "like a jasper and a sardine stone."',
    kjv_context: 'Exodus 28:17; Ezekiel 28:13; Revelation 4:3; Revelation 21:20',
    strongs_id: 'H124 (odem) / G4556 (sardios)'
  },
  {
    word: 'carbuncle',
    modern_meaning: 'A fiery, deep-red garnet or ruby that glows like a live coal. "I will make thy windows of agates, and thy gates of carbuncles."',
    kjv_context: 'Exodus 28:17; Isaiah 54:12; Ezekiel 28:13',
    strongs_id: 'H1304 (bareqeth)'
  },
  {
    word: 'agate',
    modern_meaning: 'A multicolored banded chalcedony semi-precious stone used in the High Priest\'s breastplate and the gates of the restored city of Zion.',
    kjv_context: 'Exodus 28:19; Isaiah 54:12; Ezekiel 27:16',
    strongs_id: 'H7618 (shevo)'
  },
  {
    word: 'amethyst',
    modern_meaning: 'A purple or violet quartz gemstone. Ninth stone on the breastplate and twelfth foundation of New Jerusalem.',
    kjv_context: 'Exodus 28:19; Revelation 21:20',
    strongs_id: 'H306 (achlamah) / G271 (amethustos)'
  },
  {
    word: 'crystal',
    modern_meaning: 'Clear, transparent quartz or ice-like substance. "The river of water of life, clear as crystal, proceeding out of the throne of God."',
    kjv_context: 'Job 28:17; Ezekiel 1:22; Revelation 4:6; Revelation 22:1',
    strongs_id: 'H7140 (qerach) / G2929 (krustallos)'
  },
  {
    word: 'amber',
    modern_meaning: 'A glowing, golden-orange radiance or polished metallic sheen (Hebrew "chashmal" — possibly electrum). Ezekiel saw God\'s glory "as the colour of amber."',
    kjv_context: 'Ezekiel 1:4; Ezekiel 1:27; Ezekiel 8:2',
    strongs_id: 'H2830 (chashmal)'
  },
  {
    word: 'jacinth',
    modern_meaning: 'A blue-violet zircon gem. Eleventh foundation of New Jerusalem. Also the color of breastplates in the apocalyptic horsemen vision.',
    kjv_context: 'Exodus 28:19; Revelation 9:17; Revelation 21:20',
    strongs_id: 'H3958 (leshem) / G5191 (huakinthos)'
  },
  {
    word: 'ligure',
    modern_meaning: 'An ancient gem of uncertain identity (possibly amber, tourmaline, or jacinth) set as the first stone on the third row of the High Priest\'s breastplate.',
    kjv_context: 'Exodus 28:19; Exodus 39:12',
    strongs_id: 'H3958 (leshem)'
  },
  {
    word: 'coral',
    modern_meaning: 'Precious red marine skeleton used as jewelry and trade commodity. "The price of wisdom is above rubies" and "above coral."',
    kjv_context: 'Job 28:18; Ezekiel 27:16',
    strongs_id: 'H7215 (ramoth) / H6443 (peninim)'
  },
  {
    word: 'pearl',
    modern_meaning: 'Lustrous gem formed inside oysters. The "pearl of great price" symbolizes the supreme value of the Kingdom of God. The twelve gates of New Jerusalem are twelve pearls.',
    kjv_context: 'Matthew 7:6; Matthew 13:45-46; 1 Timothy 2:9; Revelation 21:21',
    strongs_id: 'G3135 (margarites)'
  },
  {
    word: 'chrysolite',
    modern_meaning: 'A golden-green translucent olivine gem. Seventh foundation of New Jerusalem.',
    kjv_context: 'Revelation 21:20',
    strongs_id: 'G5555 (chrusolithos)'
  },
  {
    word: 'chrysoprasus',
    modern_meaning: 'An apple-green variety of chalcedony. The tenth foundation stone of New Jerusalem.',
    kjv_context: 'Revelation 21:20',
    strongs_id: 'G5556 (chrusoprasos)'
  },
  {
    word: 'sardonyx',
    modern_meaning: 'A layered banded stone with alternating red (sard) and white (onyx) bands. Fifth foundation of New Jerusalem.',
    kjv_context: 'Revelation 21:20',
    strongs_id: 'G4557 (sardonux)'
  },
  {
    word: 'chalcedony',
    modern_meaning: 'A translucent, waxy microcrystalline quartz in pale blue or gray. Third foundation of the wall of New Jerusalem.',
    kjv_context: 'Revelation 21:19',
    strongs_id: 'G5472 (chalkedon)'
  },

  // =========================================================================
  // 3. REMAINING MAJOR PROPER NAMES
  // =========================================================================
  {
    word: 'Amnon',
    modern_meaning: 'Hebrew: "Faithful / Trustworthy". David\'s firstborn son who violated his half-sister Tamar and was murdered two years later at a sheep-shearing feast by Absalom\'s servants.',
    kjv_context: '2 Samuel 13:1-29',
    strongs_id: 'H550 (Amnon)'
  },
  {
    word: 'Zerubbabel',
    modern_meaning: 'Hebrew: "Seed of Babylon / Born in Babylon". Davidic prince and governor who led the first Jewish return from Babylonian exile in 538 BC and rebuilt the Second Temple.',
    kjv_context: 'Ezra 2:2; Ezra 3:2; Haggai 2:23; Zechariah 4:9; Matthew 1:12',
    strongs_id: 'H2216 (Zerubbavel) / G2216 (Zorobabel)'
  },
  {
    word: 'Naomi',
    modern_meaning: 'Hebrew: "My pleasant one / My delight". Judahite widow from Bethlehem and devoted mother-in-law who urged Ruth to stay in Moab but was met with Ruth\'s immortal pledge of loyalty.',
    kjv_context: 'Ruth 1:2; Ruth 1:20; Ruth 4:14-17',
    strongs_id: 'H5281 (Noomi)'
  },
  {
    word: 'Achan',
    modern_meaning: 'Hebrew: "Troubler". Judahite soldier who secretly stole a Babylonian garment, silver, and gold from the banned spoils of Jericho, causing Israel\'s defeat at Ai and his execution in the Valley of Achor.',
    kjv_context: 'Joshua 7:1; Joshua 7:20-26; Joshua 22:20',
    strongs_id: 'H5912 (Akan)'
  },
  {
    word: 'Rizpah',
    modern_meaning: 'Hebrew: "Hot stone / Glowing coal". Saul\'s concubine who spread sackcloth on a rock and guarded the exposed corpses of her two sons from birds by day and wild animals by night for months.',
    kjv_context: '2 Samuel 3:7; 2 Samuel 21:8-11',
    strongs_id: 'H7532 (Ritspah)'
  },
  {
    word: 'Orpah',
    modern_meaning: 'Hebrew: "Neck / Back of the head" (she turned her back). Naomi\'s Moabite daughter-in-law who wept, kissed her farewell, and returned to Moab and her gods, contrasted with Ruth\'s faith.',
    kjv_context: 'Ruth 1:4; Ruth 1:14',
    strongs_id: 'H6204 (Orpah)'
  },
  {
    word: 'Huldah',
    modern_meaning: 'Hebrew: "Weasel / Mole". Prophetess of Jerusalem, wife of Shallum the keeper of the wardrobe, who authenticated the discovered Book of the Law for King Josiah.',
    kjv_context: '2 Kings 22:14; 2 Chronicles 34:22',
    strongs_id: 'H2468 (Chuldah)'
  },

  // =========================================================================
  // 4. AGRICULTURE, BOTANY & NATURE
  // =========================================================================
  {
    word: 'corn',
    modern_meaning: 'KJV term for grain in general (wheat, barley, millet) — not modern maize/corn. "Except a corn of wheat fall into the ground and die, it abideth alone."',
    kjv_context: 'Genesis 42:1; Ruth 2:14; John 12:24',
    strongs_id: 'H1715 (dagan) / G4621 (sitos)'
  },
  {
    word: 'wheat',
    modern_meaning: 'The primary grain crop of ancient Israel and the staple of bread-making. In Jesus\' parable, wheat represents true believers separated from tares at the final harvest.',
    kjv_context: 'Deuteronomy 8:8; Matthew 3:12; Matthew 13:25',
    strongs_id: 'H2406 (chittah) / G4621 (sitos)'
  },
  {
    word: 'barley',
    modern_meaning: 'A hardy, early-ripening grain, cheaper than wheat, used for bread and animal feed. Five barley loaves fed 5,000 men. Barley harvest is at Passover time.',
    kjv_context: 'Ruth 1:22; 2 Kings 7:1; John 6:9; Revelation 6:6',
    strongs_id: 'H8184 (seorah) / G2916 (krithe)'
  },
  {
    word: 'flax',
    modern_meaning: 'A fiber plant cultivated for making linen cloth and wicks. Rahab hid the spies under stalks of flax on her rooftop. "A bruised reed shall he not break, and the smoking flax shall he not quench."',
    kjv_context: 'Joshua 2:6; Proverbs 31:13; Isaiah 42:3; Matthew 12:20',
    strongs_id: 'H6593 (pishteh) / G3043 (linon)'
  },
  {
    word: 'pomegranate',
    modern_meaning: 'A round, red fruit filled with ruby-colored seeds, symbolizing fruitfulness and abundance. Embroidered golden pomegranates adorned the hem of the High Priest\'s robe.',
    kjv_context: 'Exodus 28:33; Deuteronomy 8:8; Song of Solomon 4:3; Joel 1:12',
    strongs_id: 'H7416 (rimmon)'
  },
  {
    word: 'fig tree',
    modern_meaning: 'A common fruit tree in Israel whose broad leaves provided Adam and Eve\'s first coverings. Jesus cursed a fruitless fig tree and used it as a parable of end-times signs.',
    kjv_context: 'Genesis 3:7; 1 Kings 4:25; Matthew 21:19; Matthew 24:32',
    strongs_id: 'H8384 (teenah) / G4808 (suke)'
  },
  {
    word: 'olive tree',
    modern_meaning: 'An evergreen tree producing oil for anointing, lamps, cooking, and medicine. Symbol of Israel, peace, and the Holy Spirit. Paul\'s allegory of the wild and cultivated olive branches.',
    kjv_context: 'Deuteronomy 24:20; Psalm 52:8; Romans 11:17-24; Revelation 11:4',
    strongs_id: 'H2132 (zayith) / G1636 (elaia)'
  },
  {
    word: 'palm tree',
    modern_meaning: 'The date palm — symbol of victory, triumph, and righteousness ("The righteous shall flourish like the palm tree"). The multitude waved palm branches at Jesus\' triumphal entry.',
    kjv_context: 'Psalm 92:12; John 12:13; Revelation 7:9',
    strongs_id: 'H8558 (tamar) / G5404 (phoinix)'
  },
  {
    word: 'cedar',
    modern_meaning: 'The majestic cedar of Lebanon — the largest, most durable, and fragrant timber in the ancient world, harvested for Solomon\'s Temple and royal palaces.',
    kjv_context: '1 Kings 5:6; Psalm 92:12; Psalm 104:16; Ezekiel 31:3',
    strongs_id: 'H730 (erez)'
  },
  {
    word: 'oak',
    modern_meaning: 'A large, strong deciduous tree providing deep shade and durable wood, often marking sacred sites. Abraham met the LORD by the oaks of Mamre.',
    kjv_context: 'Genesis 18:1; Joshua 24:26; Isaiah 1:29; Isaiah 6:13',
    strongs_id: 'H424 (elah) / H437 (allon)'
  },
  {
    word: 'threshing',
    modern_meaning: 'The process of separating grain kernels from stalks by beating, trampling with oxen, or dragging a threshing sledge over sheaves on a hard threshing floor.',
    kjv_context: 'Ruth 3:2; 2 Samuel 24:18; Isaiah 28:27; Matthew 3:12',
    strongs_id: 'H1758 (dush) / H2742 (charuts)'
  },
  {
    word: 'gleaning',
    modern_meaning: 'The practice of gathering leftover grain or grapes after harvesters have passed through. Mosaic Law commanded farmers to leave corners and gleanings for the poor and foreigners.',
    kjv_context: 'Leviticus 19:9; Leviticus 23:22; Ruth 2:2; Isaiah 17:6',
    strongs_id: 'H3950 (laqat)'
  },
  {
    word: 'vintage',
    modern_meaning: 'The annual grape harvest and the treading of grapes in the winepress. Used figuratively for God\'s judgment: "the great winepress of the wrath of God."',
    kjv_context: 'Leviticus 26:5; Isaiah 32:10; Micah 7:1; Revelation 14:18-20',
    strongs_id: 'H1210 (batsir)'
  },
  {
    word: 'dew',
    modern_meaning: 'Morning moisture condensing on surfaces overnight, vital for crops in semi-arid Israel. Symbol of God\'s quiet, refreshing blessing: "I will be as the dew unto Israel."',
    kjv_context: 'Genesis 27:28; Judges 6:37; Psalm 133:3; Hosea 14:5',
    strongs_id: 'H2919 (tal)'
  },
  {
    word: 'hail',
    modern_meaning: 'Balls of ice falling from the sky. The seventh plague of Egypt; God\'s weapon against the Amorites at Beth-horon; end-times judgment hailstones "about the weight of a talent."',
    kjv_context: 'Exodus 9:18; Joshua 10:11; Revelation 16:21',
    strongs_id: 'H1259 (barad) / G5464 (chalaza)'
  },
  {
    word: 'whirlwind',
    modern_meaning: 'A violent, spinning windstorm or tornado. God spoke to Job "out of the whirlwind." Elijah was taken up to heaven "by a whirlwind."',
    kjv_context: '2 Kings 2:1; Job 38:1; Jeremiah 23:19; Nahum 1:3',
    strongs_id: 'H5591 (saar) / H5590 (searah)'
  },
  {
    word: 'tempest',
    modern_meaning: 'A violent storm with wind, rain, thunder, and lightning. Jesus rebuked the tempest on the Sea of Galilee: "Peace, be still."',
    kjv_context: 'Psalm 55:8; Isaiah 29:6; Jonah 1:12; Mark 4:39; Acts 27:20',
    strongs_id: 'H5591 (saar) / G5494 (cheimon)'
  },
  {
    word: 'earthquake',
    modern_meaning: 'A violent shaking of the earth. An earthquake accompanied Christ\'s death, His resurrection, and Paul\'s imprisonment at Philippi. End-times sign: "there shall be earthquakes in divers places."',
    kjv_context: '1 Kings 19:11; Matthew 27:54; Matthew 28:2; Acts 16:26; Revelation 6:12',
    strongs_id: 'H7494 (raash) / G4578 (seismos)'
  },
  {
    word: 'thunder',
    modern_meaning: 'The powerful rumbling sound accompanying lightning. Called the "voice of God" and one of His weapons of judgment. The sons of Zebedee were nicknamed "Sons of Thunder."',
    kjv_context: 'Exodus 9:23; 1 Samuel 7:10; Job 26:14; Mark 3:17; Revelation 4:5',
    strongs_id: 'H7481 (raam) / G1027 (bronte)'
  },
  {
    word: 'lightning',
    modern_meaning: 'A brilliant flash of electrical discharge from the sky. Symbol of God\'s swift, irresistible power and the visibility of Christ\'s return: "as the lightning cometh out of the east."',
    kjv_context: 'Exodus 19:16; Psalm 144:6; Matthew 24:27; Luke 10:18',
    strongs_id: 'H1300 (baraq) / G796 (astrape)'
  },
  {
    word: 'pillar of cloud',
    modern_meaning: 'The visible, supernatural column of cloud by day through which Yahweh led, guided, and shielded Israel during the wilderness journey from Egypt to Canaan.',
    kjv_context: 'Exodus 13:21-22; Exodus 14:19; Numbers 12:5; Nehemiah 9:12',
    strongs_id: 'H5982 + H6051 (Ammud Anan)'
  },
  {
    word: 'pillar of fire',
    modern_meaning: 'The visible, supernatural column of fire by night that illuminated Israel\'s camp and provided warmth and protection during the wilderness journey.',
    kjv_context: 'Exodus 13:21-22; Exodus 14:24; Nehemiah 9:12',
    strongs_id: 'H5982 + H784 (Ammud Esh)'
  },
  {
    word: 'burning bush',
    modern_meaning: 'The miraculous thorn bush on Mount Horeb that blazed with fire but was not consumed, from which God called Moses by name and revealed His sacred name "I AM THAT I AM."',
    kjv_context: 'Exodus 3:2-4; Deuteronomy 33:16; Mark 12:26; Acts 7:30',
    strongs_id: 'H5572 (seneh)'
  },

  // =========================================================================
  // 5. FOOD, DRINK & SPICES
  // =========================================================================
  {
    word: 'honey',
    modern_meaning: 'Sweet nectar produced by bees or thick date syrup. The Promised Land flowed with "milk and honey." Samson found honey in a lion\'s carcass; John the Baptist ate locusts and wild honey.',
    kjv_context: 'Exodus 3:8; Judges 14:8; Psalm 19:10; Psalm 119:103; Matthew 3:4',
    strongs_id: 'H1706 (devash) / G3192 (meli)'
  },
  {
    word: 'butter',
    modern_meaning: 'Curdled milk, curds, or ghee — a sign of abundance and hospitality. Abraham served butter and milk to the three angelic visitors at Mamre.',
    kjv_context: 'Genesis 18:8; Deuteronomy 32:14; Judges 5:25; Isaiah 7:15',
    strongs_id: 'H2529 (chemah)'
  },
  {
    word: 'vinegar',
    modern_meaning: 'Sour wine or wine turned acidic. Offered to Jesus on the cross on a sponge attached to a hyssop stalk. A Nazarite was forbidden to drink vinegar of wine.',
    kjv_context: 'Numbers 6:3; Ruth 2:14; Psalm 69:21; Matthew 27:48; John 19:29',
    strongs_id: 'H2558 (chomets) / G3690 (oxos)'
  },
  {
    word: 'new wine',
    modern_meaning: 'Freshly pressed, unfermented or partially fermented grape juice. Symbol of blessing, joy, and the outpouring of the Spirit. "No man putteth new wine into old bottles."',
    kjv_context: 'Proverbs 3:10; Isaiah 65:8; Mark 2:22; Acts 2:13',
    strongs_id: 'H8492 (tirosh) / G1098 (gleukos) / G3631 (oinos neos)'
  },
  {
    word: 'strong drink',
    modern_meaning: 'Hebrew "shekar": Any potent intoxicating beverage other than grape wine (possibly barley beer, date wine, or fermented pomegranate juice). Forbidden to priests on duty and Nazarites.',
    kjv_context: 'Leviticus 10:9; Numbers 6:3; Proverbs 20:1; Proverbs 31:6; Isaiah 5:11',
    strongs_id: 'H7941 (shekar) / G4608 (sikera)'
  },
  {
    word: 'pottage',
    modern_meaning: 'A thick, boiled stew of lentils, vegetables, and grains. Esau sold his birthright to Jacob for a bowl of red pottage. Elisha purified a poisoned pot of pottage.',
    kjv_context: 'Genesis 25:29-34; 2 Kings 4:38-41; Haggai 2:12',
    strongs_id: 'H5138 (nazid)'
  },
  {
    word: 'parched corn',
    modern_meaning: 'Roasted grain (wheat or barley kernels) heated over fire — a portable, ready-to-eat snack for travelers and soldiers. Boaz offered Ruth parched corn at mealtime.',
    kjv_context: 'Leviticus 23:14; Ruth 2:14; 1 Samuel 17:17; 1 Samuel 25:18',
    strongs_id: 'H7039 (qali)'
  },
  {
    word: 'pulse',
    modern_meaning: 'Vegetables, legumes, seeds, and plant-based foods (lentils, beans, peas). Daniel and his three friends chose pulse and water over the king\'s delicacies.',
    kjv_context: 'Daniel 1:12; Daniel 1:16; 2 Samuel 17:28',
    strongs_id: 'H2235 (zeroa)'
  },
  {
    word: 'fitches',
    modern_meaning: 'Archaic term for black cumin (Nigella sativa) or vetches — aromatic seeds beaten out with a staff and used as seasoning.',
    kjv_context: 'Isaiah 28:25-27; Ezekiel 4:9',
    strongs_id: 'H7100 (qetsach) / H3698 (kussemeth)'
  },
  {
    word: 'cummin',
    modern_meaning: 'A small aromatic seed used as a spice and medicine, harvested by careful beating with a rod. The Pharisees tithed cummin but neglected justice, mercy, and faith.',
    kjv_context: 'Isaiah 28:25-27; Matthew 23:23',
    strongs_id: 'H3646 (kammon) / G2951 (kuminon)'
  },
  {
    word: 'anise',
    modern_meaning: 'An aromatic herb (likely dill) producing small fragrant seeds used in cooking and medicine. Pharisees tithed mint, anise, and cummin but ignored weightier matters.',
    kjv_context: 'Matthew 23:23',
    strongs_id: 'G432 (anethon)'
  },
  {
    word: 'mint',
    modern_meaning: 'A common aromatic herb used for flavoring food and drink. Mentioned by Jesus in His rebuke of the Pharisees\' meticulous tithing of herbs while neglecting justice.',
    kjv_context: 'Matthew 23:23; Luke 11:42',
    strongs_id: 'G2238 (heduosmon)'
  },
  {
    word: 'rue',
    modern_meaning: 'A bitter, strong-scented shrubby herb used medicinally and as a condiment. Jesus mentioned that Pharisees tithed rue but passed over judgment and the love of God.',
    kjv_context: 'Luke 11:42',
    strongs_id: 'G4076 (peganon)'
  },

  // =========================================================================
  // 6. OCCUPATIONS & ROLES
  // =========================================================================
  {
    word: 'potter',
    modern_meaning: 'A craftsman who shapes soft clay on a turning wheel into vessels and pots. God is the divine Potter who sovereignly molds humanity: "O LORD, thou art our father; we are the clay, and thou our potter."',
    kjv_context: 'Isaiah 64:8; Jeremiah 18:2-6; Romans 9:21',
    strongs_id: 'H3335 (yotser) / G2763 (kerameus)'
  },
  {
    word: 'watchman',
    modern_meaning: 'A sentinel or guard stationed on a city wall or tower to watch for approaching enemies, messengers, or the dawn. Prophets are spiritual watchmen: "I have set watchmen upon thy walls, O Jerusalem."',
    kjv_context: '2 Samuel 18:24; Isaiah 21:11; Isaiah 62:6; Ezekiel 3:17; Ezekiel 33:7',
    strongs_id: 'H6822 (tsaphah) / H8104 (shamar)'
  },
  {
    word: 'seer',
    modern_meaning: 'An older title for a prophet — one who "sees" divine visions and revelations from God: "He that is now called a Prophet was beforetime called a Seer."',
    kjv_context: '1 Samuel 9:9; 2 Samuel 24:11; 1 Chronicles 29:29; Amos 7:12',
    strongs_id: 'H7200 (roeh) / H2374 (chozeh)'
  },
  {
    word: 'steward',
    modern_meaning: 'A trusted manager or administrator of a master\'s household, property, and affairs. Jesus taught parables of faithful and unfaithful stewards. Believers are stewards of God\'s grace.',
    kjv_context: 'Genesis 43:19; Luke 12:42; Luke 16:1-8; 1 Corinthians 4:1; 1 Peter 4:10',
    strongs_id: 'H376 + H5921 (ish al) / G3623 (oikonomos)'
  },
  {
    word: 'porter',
    modern_meaning: 'A gatekeeper or doorkeeper of the Temple, city, or sheepfold who controlled access and guarded the entrance.',
    kjv_context: '2 Samuel 18:26; 1 Chronicles 9:17; Mark 13:34; John 10:3',
    strongs_id: 'H7778 (shoer) / G2377 (thuroros)'
  },
  {
    word: 'fuller',
    modern_meaning: 'An ancient launderer/cloth-processor who cleaned, scoured, bleached, and thickened newly woven fabrics by treading them in alkaline solutions. Jesus\' garments at the Transfiguration became "exceeding white as snow; so as no fuller on earth can white them."',
    kjv_context: '2 Kings 18:17; Isaiah 7:3; Mark 9:3',
    strongs_id: 'H3526 (kabas) / G1102 (gnapheus)'
  },
  {
    word: 'goldsmith',
    modern_meaning: 'A craftsman skilled in refining, smelting, and fashioning gold into jewelry, idols, and temple furnishings.',
    kjv_context: 'Nehemiah 3:8; Nehemiah 3:31; Isaiah 40:19; Isaiah 46:6',
    strongs_id: 'H6884 (tsaraph)'
  },
  {
    word: 'smith',
    modern_meaning: 'A metalworker who forges tools, weapons, and implements from iron, bronze, or copper. Nebuchadnezzar deported all the smiths from Jerusalem.',
    kjv_context: '1 Samuel 13:19; 2 Kings 24:14; Isaiah 44:12; Isaiah 54:16',
    strongs_id: 'H2796 (charash)'
  },
  {
    word: 'tanner',
    modern_meaning: 'A craftsman who processes and cures animal hides into leather. Simon the tanner of Joppa hosted the apostle Peter on his rooftop by the sea.',
    kjv_context: 'Acts 9:43; Acts 10:6; Acts 10:32',
    strongs_id: 'G1038 (burseus)'
  },

  // =========================================================================
  // 7. ARCHITECTURE & STRUCTURES
  // =========================================================================
  {
    word: 'pillar',
    modern_meaning: 'A vertical structural column of stone, wood, or bronze supporting a building, or a standing stone memorial marking a covenant or grave. Lot\'s wife became "a pillar of salt."',
    kjv_context: 'Genesis 19:26; Genesis 28:18; 1 Kings 7:21; Galatians 2:9; 1 Timothy 3:15',
    strongs_id: 'H5982 (ammud) / G4769 (stulos)'
  },
  {
    word: 'prison',
    modern_meaning: 'A place of confinement and incarceration. Joseph was cast into prison in Egypt; Jeremiah was lowered into a muddy cistern-dungeon; Peter was chained between soldiers.',
    kjv_context: 'Genesis 39:20; Jeremiah 37:15; Matthew 25:36; Acts 12:5; Acts 16:24',
    strongs_id: 'H1004 + H5470 / G5438 (phulake)'
  },
  {
    word: 'dungeon',
    modern_meaning: 'A dark underground prison pit or cistern. Jeremiah was lowered into a muddy dungeon cistern where he sank in the mire until rescued by Ebed-melech.',
    kjv_context: 'Genesis 40:15; Genesis 41:14; Jeremiah 38:6-13; Lamentations 3:53',
    strongs_id: 'H953 (bor)'
  },
  {
    word: 'threshold',
    modern_meaning: 'The stone sill or entrance platform at the bottom of a doorway. Dagon\'s head and hands were cut off on the threshold of his temple. Ezekiel saw glory filling the Temple from the threshold.',
    kjv_context: '1 Samuel 5:4-5; Ezekiel 9:3; Ezekiel 10:4; Ezekiel 47:1; Zephaniah 1:9',
    strongs_id: 'H4670 (miphtan) / H5592 (saph)'
  },
  {
    word: 'lintel',
    modern_meaning: 'The horizontal wooden or stone beam over a doorway. At the first Passover, the Israelites struck the blood of the lamb on the two side posts and the upper lintel of their doors.',
    kjv_context: 'Exodus 12:22-23; 1 Kings 6:31; Amos 9:1',
    strongs_id: 'H4947 (mashqoph)'
  },
  {
    word: 'porch',
    modern_meaning: 'A covered entrance hall, vestibule, or colonnade at the front of a building or temple.',
    kjv_context: '1 Kings 6:3; Ezekiel 40:7; Matthew 26:71; Acts 3:11',
    strongs_id: 'H197 (ulam) / G4440 (pulon)'
  },
  {
    word: 'pinnacle',
    modern_meaning: 'The highest point, wing, or parapet of the Temple in Jerusalem. Satan tempted Jesus to cast Himself down from the pinnacle.',
    kjv_context: 'Matthew 4:5; Luke 4:9',
    strongs_id: 'G4419 (pterugion)'
  },
  {
    word: 'manger',
    modern_meaning: 'A feeding trough for livestock carved from stone or built from wood. Mary laid the newborn Jesus in a manger "because there was no room for them in the inn."',
    kjv_context: 'Luke 2:7; Luke 2:12; Luke 2:16; Luke 13:15',
    strongs_id: 'G5336 (phatne)'
  },
  {
    word: 'inn',
    modern_meaning: 'A public lodging house or caravanserai for travelers. "There was no room for them in the inn." The Good Samaritan brought the wounded man to an inn.',
    kjv_context: 'Luke 2:7; Luke 10:34',
    strongs_id: 'G2646 (kataluma) / G3829 (pandocheion)'
  },

  // =========================================================================
  // 8. ARMOR & MILITARY
  // =========================================================================
  {
    word: 'breastplate',
    modern_meaning: 'Chest armor protecting the vital organs in battle. Paul describes "the breastplate of righteousness" and "the breastplate of faith and love" as spiritual armor.',
    kjv_context: 'Exodus 28:15; 1 Samuel 17:5; Ephesians 6:14; 1 Thessalonians 5:8',
    strongs_id: 'H2833 (choshen) / H8302 (shiryon) / G2382 (thorax)'
  },
  {
    word: 'helmet',
    modern_meaning: 'Head armor protecting the skull in combat. "Take the helmet of salvation" — the believer\'s assured hope of deliverance as spiritual armor.',
    kjv_context: '1 Samuel 17:5; Isaiah 59:17; Ephesians 6:17; 1 Thessalonians 5:8',
    strongs_id: 'H3553 (kova) / G4030 (perikephalaia)'
  },
  {
    word: 'trumpet',
    modern_meaning: 'A wind instrument made of ram\'s horn (shofar) or hammered silver, blown to announce feasts, summon assemblies, sound battle alarms, and herald the return of Christ.',
    kjv_context: 'Numbers 10:2; Joshua 6:4; 1 Corinthians 15:52; 1 Thessalonians 4:16; Revelation 8:2',
    strongs_id: 'H7782 (shophar) / H2689 (chatsotsrah) / G4536 (salpigx)'
  },

  // =========================================================================
  // 9. MUSICAL INSTRUMENTS
  // =========================================================================
  {
    word: 'harp',
    modern_meaning: 'Hebrew "kinnor": A portable stringed instrument plucked with the fingers. David played the harp to soothe King Saul\'s tormented spirit. Harps accompany heavenly worship.',
    kjv_context: 'Genesis 4:21; 1 Samuel 16:23; Psalm 150:3; Revelation 5:8; Revelation 14:2',
    strongs_id: 'H3658 (kinnor) / G2788 (kithara)'
  },
  {
    word: 'pipe',
    modern_meaning: 'A wind instrument (flute or reed pipe) played at celebrations, weddings, and funerals. Jesus said: "We have piped unto you, and ye have not danced."',
    kjv_context: '1 Samuel 10:5; 1 Kings 1:40; Matthew 11:17; 1 Corinthians 14:7',
    strongs_id: 'H2485 (chalil) / G836 (aulos)'
  },
  {
    word: 'flute',
    modern_meaning: 'A wind instrument made of reed or bone, producing a sweet, melodious sound. Played at Nebuchadnezzar\'s golden image ceremony.',
    kjv_context: 'Daniel 3:5; Daniel 3:10; Daniel 3:15',
    strongs_id: 'H4953 (mashroqi)'
  },
  {
    word: 'cymbal',
    modern_meaning: 'Two round metallic plates clashed together to produce a loud, ringing sound in worship. "Though I speak with the tongues of men and of angels...I am become as sounding brass, or a tinkling cymbal."',
    kjv_context: '1 Chronicles 15:16; Psalm 150:5; 1 Corinthians 13:1',
    strongs_id: 'H4700 (metsiltayim) / G2950 (kumbalon)'
  },

  // =========================================================================
  // 10. SPIRITUAL CONCEPTS, VIRTUES & ACTIONS
  // =========================================================================
  {
    word: 'sanctify',
    modern_meaning: 'To set apart as holy, consecrate for sacred use, or make pure. "Sanctify them through thy truth: thy word is truth."',
    kjv_context: 'Exodus 13:2; Leviticus 20:7; John 17:17; 1 Thessalonians 5:23',
    strongs_id: 'H6942 (qadash) / G37 (hagiazo)'
  },
  {
    word: 'oath',
    modern_meaning: 'A solemn promise or vow invoking God as witness and guarantor. God confirmed His covenant promises to Abraham by an oath.',
    kjv_context: 'Genesis 26:3; Deuteronomy 7:8; Psalm 105:9; Hebrews 6:16-17',
    strongs_id: 'H7621 (shevuah) / G3727 (horkos)'
  },
  {
    word: 'vow',
    modern_meaning: 'A voluntary, solemn promise made to God, binding the maker to fulfill a specific commitment. "When thou vowest a vow unto God, defer not to pay it."',
    kjv_context: 'Genesis 28:20; Numbers 30:2; Ecclesiastes 5:4; Acts 18:18',
    strongs_id: 'H5088 (neder) / G2171 (euche)'
  },
  {
    word: 'pledge',
    modern_meaning: 'An item of personal property given as security or collateral for a debt or promise. Mosaic Law forbade keeping a poor man\'s garment pledge overnight.',
    kjv_context: 'Genesis 38:17; Exodus 22:26; Deuteronomy 24:6; Proverbs 20:16',
    strongs_id: 'H2254 (chaval) / H6161 (arubba)'
  },
  {
    word: 'surety',
    modern_meaning: 'A person who pledges themselves as guarantee for another\'s debt or obligation; a bondsman. Jesus became our surety of a better covenant.',
    kjv_context: 'Genesis 43:9; Proverbs 6:1; Proverbs 11:15; Hebrews 7:22',
    strongs_id: 'H6148 (arav) / G1450 (egguos)'
  },
  {
    word: 'consecrate',
    modern_meaning: 'To formally dedicate and set apart a person, place, or thing as holy and devoted exclusively to God\'s service.',
    kjv_context: 'Exodus 28:3; Exodus 29:9; Leviticus 8:33; 2 Chronicles 29:31',
    strongs_id: 'H4390 + H3027 (male yad — fill the hand) / H6942 (qadash)'
  },
  {
    word: 'consecration',
    modern_meaning: 'The act or ceremony of setting apart and dedicating someone or something as sacred and exclusively devoted to God.',
    kjv_context: 'Exodus 29:22; Leviticus 7:37; Numbers 6:7',
    strongs_id: 'H4394 (millu) / H5145 (nezer)'
  },
  {
    word: 'hallowed',
    modern_meaning: 'Made holy, sanctified, revered as sacred. "Hallowed be thy name" — may God\'s name be treated as supremely holy and set apart.',
    kjv_context: 'Exodus 20:11; 1 Kings 9:3; Matthew 6:9; Luke 11:2',
    strongs_id: 'H6942 (qadash) / G37 (hagiazo)'
  },
  {
    word: 'profane',
    modern_meaning: 'To treat something sacred with irreverence, contempt, or desecration; to violate the holiness of God\'s name, sanctuary, or sabbath.',
    kjv_context: 'Leviticus 18:21; Leviticus 21:12; Ezekiel 22:26; Matthew 12:5',
    strongs_id: 'H2490 (chalal) / G953 (bebeloo)'
  },
  {
    word: 'purify',
    modern_meaning: 'To cleanse from ceremonial defilement, moral corruption, or sin through water, blood, fire, or the Word of God.',
    kjv_context: 'Numbers 19:12; 2 Chronicles 29:15; Malachi 3:3; James 4:8; 1 John 3:3',
    strongs_id: 'H2891 (taher) / G48 (hagnizo)'
  },
  {
    word: 'avenge',
    modern_meaning: 'To execute justice, retribution, or vindication on behalf of someone wronged. "Vengeance is mine; I will repay, saith the Lord."',
    kjv_context: 'Deuteronomy 32:43; 1 Samuel 24:12; Romans 12:19; Revelation 6:10',
    strongs_id: 'H5358 (naqam) / G1556 (ekdikeo)'
  },
  {
    word: 'reproach',
    modern_meaning: 'Shame, disgrace, scorn, or verbal abuse heaped upon someone. Christ endured reproach; "the reproach of Christ" is greater riches than Egypt\'s treasures.',
    kjv_context: 'Psalm 69:9; Proverbs 14:34; Romans 15:3; Hebrews 11:26; Hebrews 13:13',
    strongs_id: 'H2781 (cherpah) / G3680 (oneidismos)'
  },
  {
    word: 'rebuke',
    modern_meaning: 'A sharp, authoritative correction or reproof. Jesus rebuked the wind and waves, rebuked demons, and rebuked Peter. "As many as I love, I rebuke and chasten."',
    kjv_context: 'Psalm 6:1; Matthew 16:22; Mark 4:39; Luke 4:39; Revelation 3:19',
    strongs_id: 'H1605 (gaar) / G2008 (epitimao)'
  },
  {
    word: 'mock',
    modern_meaning: 'To ridicule, deride, treat with scorn, or make contemptuous sport of someone. "Be not deceived; God is not mocked."',
    kjv_context: 'Genesis 21:9; 2 Chronicles 36:16; Matthew 27:29; Galatians 6:7',
    strongs_id: 'H3932 (laag) / G1702 (empaizo)'
  },
  {
    word: 'exhortation',
    modern_meaning: 'Urgent encouragement, earnest appeal, or passionate persuasion to act rightly. A spiritual gift: "he that exhorteth, on exhortation."',
    kjv_context: 'Acts 13:15; Romans 12:8; 1 Timothy 4:13; Hebrews 12:5; Hebrews 13:22',
    strongs_id: 'G3874 (paraklesis)'
  },
  {
    word: 'consolation',
    modern_meaning: 'Comfort, solace, and encouragement in grief or distress. Simeon waited for "the consolation of Israel" — the coming Messiah.',
    kjv_context: 'Luke 2:25; Luke 6:24; Acts 4:36; 2 Corinthians 1:5-6; Philippians 2:1',
    strongs_id: 'G3874 (paraklesis)'
  },
  {
    word: 'godliness',
    modern_meaning: 'Reverent devotion, piety, and practical holiness toward God manifested in daily conduct. "Godliness with contentment is great gain."',
    kjv_context: '1 Timothy 4:7-8; 1 Timothy 6:6; 2 Peter 1:6-7; 2 Peter 3:11',
    strongs_id: 'G2150 (eusebeia)'
  },
  {
    word: 'meekness',
    modern_meaning: 'Gentle strength under control; humble, teachable submission to God\'s will without bitterness or self-assertion. "Blessed are the meek: for they shall inherit the earth."',
    kjv_context: 'Numbers 12:3; Psalm 37:11; Matthew 5:5; Galatians 5:23; James 1:21',
    strongs_id: 'H6038 (anavah) / G4240 (prautes)'
  },
  {
    word: 'temperance',
    modern_meaning: 'Self-control, mastery over desires and passions. A fruit of the Spirit and a virtue to be cultivated. Paul "reasoned of righteousness, temperance, and judgment to come."',
    kjv_context: 'Acts 24:25; Galatians 5:23; 2 Peter 1:6',
    strongs_id: 'G1466 (egkrateia)'
  },
  {
    word: 'adoption',
    modern_meaning: 'Greek "huiothesia" (placing as a son): The legal act by which God receives believers as full heirs and children with all rights and privileges of sonship through faith in Christ.',
    kjv_context: 'Romans 8:15; Romans 8:23; Romans 9:4; Galatians 4:5; Ephesians 1:5',
    strongs_id: 'G5206 (huiothesia)'
  },
  {
    word: 'election',
    modern_meaning: 'God\'s sovereign, gracious choice of individuals or peoples for salvation and service. "Make your calling and election sure."',
    kjv_context: 'Romans 9:11; Romans 11:5; Romans 11:28; 1 Thessalonians 1:4; 2 Peter 1:10',
    strongs_id: 'G1589 (ekloge)'
  },
  {
    word: 'calling',
    modern_meaning: 'God\'s effectual summons and invitation to salvation, sanctification, and specific service. "Walk worthy of the vocation wherewith ye are called."',
    kjv_context: 'Romans 11:29; 1 Corinthians 1:26; Ephesians 4:1; Philippians 3:14; 2 Timothy 1:9',
    strongs_id: 'G2821 (klesis)'
  },
  {
    word: 'edification',
    modern_meaning: 'The building up, strengthening, and spiritual development of the church body and individual believers through teaching, encouragement, and love.',
    kjv_context: 'Romans 14:19; 1 Corinthians 14:3; 2 Corinthians 10:8; Ephesians 4:12',
    strongs_id: 'G3619 (oikodome)'
  },
  {
    word: 'lovingkindness',
    modern_meaning: 'Hebrew "chesed": God\'s unfailing, steadfast, covenant love, mercy, and loyal devotion toward His people. "Thy lovingkindness is better than life."',
    kjv_context: 'Psalm 17:7; Psalm 36:7; Psalm 63:3; Psalm 103:4; Jeremiah 31:3',
    strongs_id: 'H2617 (chesed)'
  },
  {
    word: 'persuade',
    modern_meaning: 'To convince, urge, or win over through reasoning and appeal. Paul sought to persuade both Jews and Greeks concerning Christ.',
    kjv_context: 'Acts 18:4; Acts 26:28; 2 Corinthians 5:11; Galatians 1:10',
    strongs_id: 'G3982 (peitho)'
  },
  {
    word: 'compel',
    modern_meaning: 'To force, constrain, or urgently press someone to act. Simon of Cyrene was compelled to carry Jesus\' cross. The master in the parable: "compel them to come in."',
    kjv_context: 'Matthew 5:41; Matthew 27:32; Luke 14:23; Galatians 2:14',
    strongs_id: 'G29 (aggareuô) / G315 (anagkazo)'
  }
];

console.log(`Starting insertion of ${FINAL_MASTER_LEXICON.length} final master lexicon entries...`);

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

const updatedCount = insertMany(FINAL_MASTER_LEXICON);
console.log(`Successfully seeded ${updatedCount} entries.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`GRAND TOTAL DICTIONARY ENTRIES: ${totalCount}`);
console.log(`=======================================================`);
