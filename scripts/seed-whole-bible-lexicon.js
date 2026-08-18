const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
console.log('Connecting to database at:', dbPath);
const db = new Database(dbPath);

const MASTER_LEXICON = [
  // =========================================================================
  // 1. DISEASES, AFFLICTIONS & RITUAL PURITY (LEPER, LEPROSY, ETC.)
  // =========================================================================
  {
    word: 'leper',
    modern_meaning: 'A person afflicted with leprosy or severe infectious skin diseases. Under Levitical law, lepers were quarantined outside the camp crying "Unclean, unclean!" until cleansed.',
    kjv_context: 'Leviticus 13:45; Matthew 8:2; Luke 17:12',
    strongs_id: 'H6879 (tsara) / G3015 (lepros)'
  },
  {
    word: 'leprosy',
    modern_meaning: 'Hebrew "tsara\'ath": A severe, dreaded skin disease causing white patches, decaying tissue, and numbness. Also used of mold/mildew on clothing and stone houses, requiring priestly inspection.',
    kjv_context: 'Leviticus 13:2; 2 Kings 5:1; Matthew 8:3',
    strongs_id: 'H6883 (tsaraath) / G3014 (lepra)'
  },
  {
    word: 'leprous',
    modern_meaning: 'Infected with or exhibiting signs of leprosy; covered with scales or white diseased patches.',
    kjv_context: 'Exodus 4:6; Numbers 12:10; 2 Kings 5:27',
    strongs_id: 'H6879 (tsarua)'
  },
  {
    word: 'palsy',
    modern_meaning: 'Paralysis or severe neurological weakness affecting limbs and movement. Jesus repeatedly healed those sick of the palsy.',
    kjv_context: 'Matthew 4:24; Matthew 9:2; Acts 9:33',
    strongs_id: 'G3885 (paraluo / paralutikos)'
  },
  {
    word: 'halt',
    modern_meaning: 'Lame, crippled, or limping in one or both feet. Also used figuratively: "How long halt ye between two opinions?" (wavering/limping between God and Baal).',
    kjv_context: '1 Kings 18:21; Matthew 18:8; Luke 14:21',
    strongs_id: 'H6452 (pasach) / G5560 (cholos)'
  },
  {
    word: 'withered',
    modern_meaning: 'Shriveled, dried up, paralyzed, or atrophied. Used of limbs (the man with the withered hand) and vegetation under drought or curse.',
    kjv_context: '1 Kings 13:4; Matthew 12:10; Mark 11:20',
    strongs_id: 'H3001 (yavesh) / G3583 (xeraino)'
  },
  {
    word: 'lunatick',
    modern_meaning: 'Archic medical term: Moon-struck; suffering from epilepsy or severe seizures thought in antiquity to fluctuate with the moon\'s phases.',
    kjv_context: 'Matthew 4:24; Matthew 17:15',
    strongs_id: 'G4583 (seleniazomai)'
  },
  {
    word: 'dropsy',
    modern_meaning: 'Edema; an abnormal accumulation of watery fluid in body tissues and cavities causing severe swelling. Jesus healed a man with dropsy on the Sabbath.',
    kjv_context: 'Luke 14:2',
    strongs_id: 'G5203 (hudropikos)'
  },
  {
    word: 'infirmity',
    modern_meaning: 'Physical illness, frailty, disease, or moral weakness. "The Spirit also helpeth our infirmities."',
    kjv_context: 'Psalm 77:10; Luke 13:11; Romans 8:26; 1 Timothy 5:23',
    strongs_id: 'H2470 (chalah) / G769 (astheneia)'
  },
  {
    word: 'blains',
    modern_meaning: 'Inflammatory boils, blisters, or pustules. Part of the sixth Egyptian plague: "a boil breaking forth with blains upon man, and upon beast."',
    kjv_context: 'Exodus 9:9-10',
    strongs_id: 'H76 (aba\'bu\'oth)'
  },
  {
    word: 'murrain',
    modern_meaning: 'A severe, deadly infectious disease or pestilence affecting cattle, horses, donkeys, camels, oxen, and sheep (the fifth Egyptian plague).',
    kjv_context: 'Exodus 9:3',
    strongs_id: 'H1698 (deber)'
  },
  {
    word: 'pestilence',
    modern_meaning: 'Any lethal, contagious epidemic disease or plague sent as divine judgment upon unrighteousness.',
    kjv_context: 'Leviticus 26:25; Psalm 91:3; Luke 21:11',
    strongs_id: 'H1698 (deber) / G3061 (loimos)'
  },
  {
    word: 'unclean',
    modern_meaning: 'Ritually or morally defiled; unfit to approach God\'s holy sanctuary or touch sacred things under Levitical law.',
    kjv_context: 'Leviticus 11:4; Isaiah 6:5; Acts 10:14',
    strongs_id: 'H2931 (tame) / G169 (akathartos)'
  },
  {
    word: 'defiled',
    modern_meaning: 'Polluted, stained, desecrated, or made ceremonially/morally impure through sin or contact with dead bodies.',
    kjv_context: 'Leviticus 18:24; Mark 7:2; Titus 1:15',
    strongs_id: 'H2930 (tame) / G3392 (miaino)'
  },
  {
    word: 'purging',
    modern_meaning: 'Cleansing, clearing away dross, purifying thoroughly from sin or ceremonial defilement. "He shall purge away our sins."',
    kjv_context: 'Psalm 65:3; Isaiah 1:25; Hebrews 1:3; Hebrews 9:14',
    strongs_id: 'H3722 (kaphar) / G2512 (katharismos)'
  },

  // =========================================================================
  // 2. ARCHAIC ACTIONS & HIGH-FREQUENCY VERB FORMS
  // =========================================================================
  {
    word: 'cometh',
    modern_meaning: 'Archaic present tense: "Comes / is coming." Third-person singular of "come." Example: "Blessed is he that cometh in the name of the Lord."',
    kjv_context: 'Psalm 118:26; Matthew 21:9; Revelation 1:7',
    strongs_id: 'H935 (bo) / G2064 (erchomai)'
  },
  {
    word: 'goeth',
    modern_meaning: 'Archaic present tense: "Goes / is going." Example: "The wind bloweth where it listeth, and thou hearest the sound thereof, but canst not tell whence it cometh, and whither it goeth."',
    kjv_context: 'Psalm 126:6; John 3:8',
    strongs_id: 'H1980 (halak) / G565 (aperchomai)'
  },
  {
    word: 'giveth',
    modern_meaning: 'Archaic present tense: "Gives." Example: "He giveth power to the faint; and to them that have no might he increaseth strength."',
    kjv_context: 'Isaiah 40:29; James 1:5',
    strongs_id: 'H5414 (nathan) / G1325 (didomi)'
  },
  {
    word: 'maketh',
    modern_meaning: 'Archaic present tense: "Makes / causes to be." Example: "He maketh me to lie down in green pastures."',
    kjv_context: 'Psalm 23:2; Romans 8:34',
    strongs_id: 'H6213 (asah) / G4160 (poieo)'
  },
  {
    word: 'mayest',
    modern_meaning: 'Archaic second-person singular: "You may." Example: "That it may be well with thee, and that thou mayest live long on the earth."',
    kjv_context: 'Deuteronomy 5:16; Ephesians 6:3',
    strongs_id: 'Grammatical auxiliary'
  },
  {
    word: 'knoweth',
    modern_meaning: 'Archaic present tense: "Knows." Example: "For the LORD knoweth the way of the righteous."',
    kjv_context: 'Psalm 1:6; 1 Corinthians 8:2',
    strongs_id: 'H3045 (yada) / G1097 (ginosko)'
  },
  {
    word: 'liveth',
    modern_meaning: 'Archaic present tense: "Lives / is alive." Example: "As the LORD liveth, and as thy soul liveth."',
    kjv_context: '1 Samuel 20:3; Hebrews 7:25; Revelation 1:18',
    strongs_id: 'H2421 (chayah) / G2198 (zao)'
  },
  {
    word: 'doeth',
    modern_meaning: 'Archaic present tense: "Does / performs." Example: "He that doeth the will of God abideth for ever."',
    kjv_context: 'Psalm 15:5; 1 John 2:17',
    strongs_id: 'H6213 (asah) / G4160 (poieo)'
  },
  {
    word: 'knowest',
    modern_meaning: 'Archaic second-person singular: "You know." Example: "Lord, thou knowest all things; thou knowest that I love thee."',
    kjv_context: 'Psalm 139:2; John 21:17',
    strongs_id: 'H3045 (yada) / G1492 (eido)'
  },
  {
    word: 'bringeth',
    modern_meaning: 'Archaic present tense: "Brings forth." Example: "Every good tree bringeth forth good fruit."',
    kjv_context: 'Psalm 1:3; Matthew 7:17',
    strongs_id: 'H935 (bo) / G5342 (phero)'
  },
  {
    word: 'speaketh',
    modern_meaning: 'Archaic present tense: "Speaks." Example: "Out of the abundance of the heart the mouth speaketh."',
    kjv_context: 'Matthew 12:34; Hebrews 12:24',
    strongs_id: 'H1696 (dabar) / G2980 (laleo)'
  },
  {
    word: 'taketh',
    modern_meaning: 'Archaic present tense: "Takes / receives." Example: "Behold the Lamb of God, which taketh away the sin of the world."',
    kjv_context: 'Psalm 147:11; John 1:29',
    strongs_id: 'H3947 (laqach) / G142 (airo)'
  },
  {
    word: 'shouldest',
    modern_meaning: 'Archaic second-person singular: "You should / would." Example: "What is man, that thou shouldest magnify him?"',
    kjv_context: 'Job 7:17; Psalm 130:3',
    strongs_id: 'Grammatical auxiliary'
  },
  {
    word: 'loveth',
    modern_meaning: 'Archaic present tense: "Loves." Example: "For the Father loveth the Son, and sheweth him all things."',
    kjv_context: 'Proverbs 3:12; John 3:35; John 5:20',
    strongs_id: 'H157 (ahav) / G25 (agapao)'
  },
  {
    word: 'endureth',
    modern_meaning: 'Archaic present tense: "Endures / continues forever." Example: "O give thanks unto the LORD; for he is good: for his mercy endureth for ever."',
    kjv_context: 'Psalm 106:1; Psalm 136:1; 1 Corinthians 13:7',
    strongs_id: 'H5769 (olam) / G5278 (hupomeno)'
  },
  {
    word: 'eateth',
    modern_meaning: 'Archaic present tense: "Eats / consumes." Example: "He that eateth my flesh, and drinketh my blood, dwelleth in me, and I in him."',
    kjv_context: 'John 6:56; Romans 14:6',
    strongs_id: 'H398 (akal) / G2068 (esthio)'
  },
  {
    word: 'seeth',
    modern_meaning: 'Archaic present tense: "Sees / observes." Example: "For the LORD seeth not as man seeth; for man looketh on the outward appearance, but the LORD looketh on the heart."',
    kjv_context: '1 Samuel 16:7; John 14:9',
    strongs_id: 'H7200 (raah) / G991 (blepo)'
  },
  {
    word: 'heareth',
    modern_meaning: 'Archaic present tense: "Hears / listens to." Example: "He that heareth my word, and believeth on him that sent me, hath everlasting life."',
    kjv_context: 'John 5:24; Revelation 22:17',
    strongs_id: 'H8085 (shama) / G191 (akouo)'
  },
  {
    word: 'keepeth',
    modern_meaning: 'Archaic present tense: "Keeps / protects / guards." Example: "He that keepeth Israel shall neither slumber nor sleep."',
    kjv_context: 'Psalm 121:4; 1 John 5:18',
    strongs_id: 'H8104 (shamar) / G5083 (tereo)'
  },
  {
    word: 'believeth',
    modern_meaning: 'Archaic present tense: "Believes / trusts in." Example: "Whosoever believeth in him should not perish, but have everlasting life."',
    kjv_context: 'John 3:16; Romans 10:10',
    strongs_id: 'G4100 (pisteuo)'
  },
  {
    word: 'sitteth',
    modern_meaning: 'Archaic present tense: "Sits / is enthroned." Example: "He that sitteth in the heavens shall laugh: the Lord shall have them in derision."',
    kjv_context: 'Psalm 2:4; Colossians 3:1; Revelation 4:9',
    strongs_id: 'H3427 (yashav) / G2521 (kathemai)'
  },
  {
    word: 'seeketh',
    modern_meaning: 'Archaic present tense: "Seeks / searches for." Example: "For the Son of man is come to seek and to save that which was lost."',
    kjv_context: 'Proverbs 11:27; Luke 19:10',
    strongs_id: 'H1245 (baqash) / G2212 (zeteo)'
  },
  {
    word: 'walketh',
    modern_meaning: 'Archaic present tense: "Walks / conducts one\'s life." Example: "Blessed is the man that walketh not in the counsel of the ungodly."',
    kjv_context: 'Psalm 1:1; 1 John 1:7',
    strongs_id: 'H1980 (halak) / G4043 (peripateo)'
  },
  {
    word: 'abideth',
    modern_meaning: 'Archaic present tense: "Abides / remains / dwells continuously." Example: "He that abideth in me, and I in him, the same bringeth forth much fruit."',
    kjv_context: 'Psalm 91:1; John 15:5; 1 Corinthians 13:13',
    strongs_id: 'H3885 (lun) / G3306 (meno)'
  },
  {
    word: 'standeth',
    modern_meaning: 'Archaic present tense: "Stands firm / remains upright." Example: "Behold, I stand at the door, and knock."',
    kjv_context: 'Psalm 1:1; 1 Corinthians 10:12; Revelation 3:20',
    strongs_id: 'H5975 (amad) / G2476 (histemi)'
  },
  {
    word: 'beseech',
    modern_meaning: 'To earnestly plead, implore, or beg with urgency. "I beseech you therefore, brethren, by the mercies of God, that ye present your bodies a living sacrifice."',
    kjv_context: 'Exodus 33:18; Romans 12:1; 2 Corinthians 5:20',
    strongs_id: 'H4994 (na) / G3870 (parakaleo)'
  },
  {
    word: 'besought',
    modern_meaning: 'Past tense of "beseech": Earnestly begged, pleaded with, or implored.',
    kjv_context: 'Genesis 42:21; Exodus 32:11; Matthew 8:34',
    strongs_id: 'H2470 (chalah) / G3870 (parakaleo)'
  },
  {
    word: 'clave',
    modern_meaning: 'Archaic past tense of "cleave": (1) Clung tightly/faithfully to, or (2) Split/divided open. "Ruth clave unto her."',
    kjv_context: 'Genesis 22:3; Ruth 1:14; Psalm 78:15',
    strongs_id: 'H1692 (dabaq) / H1234 (baqa)'
  },
  {
    word: 'cleaveth',
    modern_meaning: 'Archaic present tense: Clings fast, adheres securely, or unites intimately. "A man leave his father and mother, and shall cleave unto his wife."',
    kjv_context: 'Genesis 2:24; Psalm 119:25',
    strongs_id: 'H1692 (dabaq) / G4347 (proskollao)'
  },
  {
    word: 'drave',
    modern_meaning: 'Archaic past tense of "drive": Drove out, expelled, or compelled forward. "So he drave out the man" from Eden.',
    kjv_context: 'Genesis 3:24; Exodus 14:25; Joshua 24:18',
    strongs_id: 'H1644 (garash)'
  },
  {
    word: 'hearkened',
    modern_meaning: 'Listened attentively and obeyed; gave heed to advice or commands.',
    kjv_context: 'Genesis 3:17; Genesis 16:2; Judges 2:17',
    strongs_id: 'H8085 (shama)'
  },
  {
    word: 'slain',
    modern_meaning: 'Killed, put to death by violence or sacrificial slaughter. "The Lamb slain from the foundation of the world."',
    kjv_context: 'Genesis 4:23; 1 Samuel 18:7; Revelation 5:6; Revelation 13:8',
    strongs_id: 'H2026 (harag) / G4969 (sphazo)'
  },

  // =========================================================================
  // 3. BIBLICAL TOOLS, WEAPONS & OBJECTS
  // =========================================================================
  {
    word: 'scrip',
    modern_meaning: 'A small bag, satchel, or knapsack carried by travelers or shepherds to hold food and provisions. David put five smooth stones in his shepherd\'s scrip.',
    kjv_context: '1 Samuel 17:40; Matthew 10:10; Luke 22:35',
    strongs_id: 'H3219 (yalkut) / G4082 (pera)'
  },
  {
    word: 'plowshare',
    modern_meaning: 'The sharp iron cutting blade of a plow that turns over soil. Prophesied in Isaiah: "They shall beat their swords into plowshares, and their spears into pruninghooks."',
    kjv_context: '1 Samuel 13:20; Isaiah 2:4; Micah 4:3; Joel 3:10',
    strongs_id: 'H855 (eth)'
  },
  {
    word: 'pruninghook',
    modern_meaning: 'A curved knife or hook on a long pole used by vinedressers to prune excess branches from grapevines.',
    kjv_context: 'Isaiah 2:4; Isaiah 18:5; Joel 3:10',
    strongs_id: 'H4211 (mazmerah)'
  },
  {
    word: 'sickle',
    modern_meaning: 'A curved handheld agricultural blade used for reaping standing wheat and barley. Used symbolically for the end-time harvest judgment of the earth.',
    kjv_context: 'Deuteronomy 16:9; Mark 4:29; Revelation 14:14-19',
    strongs_id: 'H2770 (chermesh) / G1407 (drepanon)'
  },
  {
    word: 'plumbline',
    modern_meaning: 'A cord with a lead weight (plumb bob) attached to the end, used by builders to ensure a wall is perfectly vertical and upright. God used it as a symbol of exact moral judgment.',
    kjv_context: 'Amos 7:7-8; Zechariah 4:10',
    strongs_id: 'H594 (anakh)'
  },
  {
    word: 'measuring reed',
    modern_meaning: 'A rigid stalk or rod approximately six cubits (about 9-10 feet / 3 meters) long, used by ancient architects and surveyors to measure city walls, temple courts, and gates.',
    kjv_context: 'Ezekiel 40:3; Revelation 11:1; Revelation 21:15',
    strongs_id: 'H7070 (qaneh) / G2563 (kalamos)'
  },
  {
    word: 'yoke',
    modern_meaning: 'A wooden crosspiece fastened over the necks of two draft animals (oxen) to pull a plow or cart. Symbolizes servitude, burden, or submission. Jesus said: "My yoke is easy, and my burden is light."',
    kjv_context: 'Leviticus 26:13; Matthew 11:29-30; Galatians 5:1',
    strongs_id: 'H5923 (ol) / G2218 (zugos)'
  },
  {
    word: 'scourge',
    modern_meaning: 'A multi-thonged whip, often tipped with bone, metal fragments, or lead weights, used by Roman soldiers to administer agonizing, flesh-tearing corporal punishment before crucifixion.',
    kjv_context: 'Isaiah 28:15; Matthew 27:26; John 2:15; John 19:1',
    strongs_id: 'H7752 (shot) / G5416 (phragellio)'
  },
  {
    word: 'stocks',
    modern_meaning: 'A heavy wooden instrument of confinement with holes to lock the feet (and sometimes hands and neck) of prisoners in painful, immobile positions. Paul and Silas were thrust into stocks at Philippi.',
    kjv_context: 'Job 13:27; Jeremiah 20:2; Acts 16:24',
    strongs_id: 'H5465 (sad) / G3586 (xulon)'
  },
  {
    word: 'cruse',
    modern_meaning: 'A small earthen jar, flask, or bottle for holding liquids such as oil, honey, or water. The widow of Zarephath had a "cruse of oil" that never failed.',
    kjv_context: '1 Kings 17:12-16; 2 Kings 2:20',
    strongs_id: 'H6835 (tsappachath)'
  },
  {
    word: 'earthen vessel',
    modern_meaning: 'A container made of baked clay or pottery. Paul describes human believers as fragile earthen vessels carrying the transcendent treasure of the Gospel.',
    kjv_context: 'Leviticus 6:28; 2 Corinthians 4:7',
    strongs_id: 'H3627 (keli) + H2789 (cheres) / G3735 + G3880 (ostrakinos)'
  },
  {
    word: 'ox goad',
    modern_meaning: 'A long wooden pole tipped with a sharp iron point, used by plowmen to prod and guide oxen. Shamgar slew 600 Philistines with an ox goad. Jesus said to Saul: "It is hard for thee to kick against the pricks (goads)."',
    kjv_context: 'Judges 3:31; 1 Samuel 13:21; Acts 9:5; Acts 26:14',
    strongs_id: 'H4451 (malmad) / G2759 (kentron)'
  },
  {
    word: 'habergeon',
    modern_meaning: 'A sleeveless coat of armor, mail shirt, or breastplate protecting the neck and chest from arrows and spear thrusts.',
    kjv_context: 'Exodus 28:32; 2 Chronicles 26:14; Job 41:26',
    strongs_id: 'H8402 (tachara) / H8302 (shiryon)'
  },
  {
    word: 'greaves',
    modern_meaning: 'Armor plates worn strapped over the shins and lower legs to protect them in hand-to-hand combat. Goliath wore greaves of brass upon his legs.',
    kjv_context: '1 Samuel 17:6',
    strongs_id: 'H4697 (mitschah)'
  },
  {
    word: 'battering ram',
    modern_meaning: 'A massive siege engine consisting of a heavy iron-headed beam suspended in a wheeled wooden tower, swung repeatedly to smash through fortified stone city gates and walls.',
    kjv_context: 'Ezekiel 4:2; Ezekiel 21:22',
    strongs_id: 'H3733 (kar)'
  },

  // =========================================================================
  // 4. BIBLICAL MATERIALS, SACRED PLANTS & FOODSTUFFS
  // =========================================================================
  {
    word: 'manna',
    modern_meaning: 'Hebrew "man hu" ("What is it?"). The miraculous white, sweet, wafer-like bread rained down from heaven by God every morning for 40 years to feed Israel in the wilderness.',
    kjv_context: 'Exodus 16:15; Psalm 78:24; John 6:31; Revelation 2:17',
    strongs_id: 'H4478 (man) / G3121 (manna)'
  },
  {
    word: 'quails',
    modern_meaning: 'Small migratory game birds blown into the camp of Israel by a supernatural wind from God to provide meat in the wilderness of Sin.',
    kjv_context: 'Exodus 16:13; Numbers 11:31; Psalm 105:40',
    strongs_id: 'H7958 (selav)'
  },
  {
    word: 'spikenard',
    modern_meaning: 'An exceedingly costly, fragrant ointment imported from the Himalayas (Nardostachys jatamansi). Mary of Bethany anointed Jesus\' feet with a pound of pure spikenard worth a year\'s wages.',
    kjv_context: 'Song of Solomon 1:12; Mark 14:3; John 12:3',
    strongs_id: 'H5373 (nerd) / G3487 (nardos)'
  },
  {
    word: 'aloes',
    modern_meaning: 'A fragrant resinous wood (Aquilaria agallocha / Lign-aloes) used in high-grade perfumes, bridal garments, and royal burial preparations (Nicodemus brought 100 pounds for Jesus\' burial).',
    kjv_context: 'Psalm 45:8; Proverbs 7:17; John 19:39',
    strongs_id: 'H174 (ahalim) / G250 (aloe)'
  },
  {
    word: 'shittim wood',
    modern_meaning: 'Acacia timber (Acacia seyal): A dense, durable, rot-resistant desert hardwood used by divine command to construct the Ark of the Covenant, the Table of Shewbread, the Altars, and Tabernacle boards.',
    kjv_context: 'Exodus 25:10; Exodus 25:23; Exodus 27:1',
    strongs_id: 'H7848 (shittah)'
  },
  {
    word: 'badger skins',
    modern_meaning: 'Hebrew "tachash": The outermost, weather-resistant waterproof covering of the Tabernacle tent (likely fine tanned leather from dugongs/sea cows, porpoises, or goats).',
    kjv_context: 'Exodus 25:5; Exodus 26:14; Numbers 4:6',
    strongs_id: 'H8476 (tachash)'
  },
  {
    word: 'fine linen',
    modern_meaning: 'High-quality, brilliantly white woven flax fabric (Egyptian byssus) worn by kings, priests, and depicted in Revelation as "the righteousness of saints."',
    kjv_context: 'Genesis 41:42; Exodus 28:5; Revelation 19:8',
    strongs_id: 'H8336 (shesh) / H948 (buts) / G1039 (bussos)'
  },
  {
    word: 'brimstone',
    modern_meaning: 'Sulfur; an inflammable mineral that burns with suffocating fumes and intense heat. Associated in Scripture with divine judgment, Sodom\'s destruction, and the Lake of Fire.',
    kjv_context: 'Genesis 19:24; Psalm 11:6; Revelation 19:20; Revelation 21:8',
    strongs_id: 'H1614 (gophrith) / G2303 (theion)'
  },
  {
    word: 'fullers\' soap',
    modern_meaning: 'An alkaline cleansing detergent (potash/lye mixed with oils) used by ancient cloth-launderers (fullers) to bleach, scour, and whiten wool fabrics. Symbol of Messiah\'s refining work.',
    kjv_context: 'Malachi 3:2',
    strongs_id: 'H1287 (borith) + H3526 (kabas)'
  },

  // =========================================================================
  // 5. PROPER NAMES: PEOPLE, KINGS & TRIBES
  // =========================================================================
  {
    word: 'Pharaoh',
    modern_meaning: 'Egyptian title: Meaning "Great House". The royal title of the divine monarch of ancient Egypt, who enslaved the Hebrews and contended against Yahweh at the Exodus.',
    kjv_context: 'Genesis 12:15; Genesis 41:14; Exodus 5:1',
    strongs_id: 'H6547 (Paroh) / G5328 (Pharao)'
  },
  {
    word: 'Lot',
    modern_meaning: 'Hebrew: Lot, meaning "Veil / Covering". Nephew of Abraham who chose the fertile plain of Jordan, pitched his tent toward Sodom, and was delivered by angels before its destruction.',
    kjv_context: 'Genesis 11:27; Genesis 13:10; Genesis 19:1; Luke 17:28-32',
    strongs_id: 'H3876 (Lot) / G3091 (Lot)'
  },
  {
    word: 'Jehu',
    modern_meaning: 'Hebrew: Yehu, meaning "Yahweh is He". Furious chariot-driving commander anointed king of Israel by Elisha\'s servant to execute divine judgment upon the house of Ahab and Jezebel.',
    kjv_context: '1 Kings 19:16; 2 Kings 9:6; 2 Kings 10:28',
    strongs_id: 'H3058 (Yehu)'
  },
  {
    word: 'Laban',
    modern_meaning: 'Hebrew: Lavan, meaning "White". Brother of Rebekah and father of Leah and Rachel who deceived Jacob regarding his wages and brides for 20 years in Haran.',
    kjv_context: 'Genesis 24:29; Genesis 29:16; Genesis 31:41',
    strongs_id: 'H3837 (Laban)'
  },
  {
    word: 'Simon',
    modern_meaning: 'Greek: Simon, from Hebrew Shimon ("Hearing"). Name of several prominent NT figures: Simon Peter the apostle, Simon the Zealot, Simon of Cyrene (who bore the cross), and Simon the tanner.',
    kjv_context: 'Matthew 4:18; Matthew 27:32; Acts 10:6',
    strongs_id: 'G4613 (Simon)'
  },
  {
    word: 'Zadok',
    modern_meaning: 'Hebrew: Tsadoq, meaning "Righteous / Just". Faithful High Priest under King David and King Solomon whose priestly lineage remained loyal to God and the Davidic throne.',
    kjv_context: '2 Samuel 8:17; 1 Kings 1:39; Ezekiel 40:46',
    strongs_id: 'H6659 (Tsadoq)'
  },
  {
    word: 'Nathan',
    modern_meaning: 'Hebrew: Natan, meaning "He has given / Giver". Courageous prophet of God who confronted King David with the parable of the ewe lamb ("Thou art the man!") after his sin with Bathsheba.',
    kjv_context: '2 Samuel 7:2; 2 Samuel 12:7; 1 Kings 1:11',
    strongs_id: 'H5416 (Nathan)'
  },
  {
    word: 'Shimei',
    modern_meaning: 'Hebrew: Shimi, meaning "Famous / Renowned". Benjamite from the house of Saul who threw stones and cursed King David as he fled from Absalom.',
    kjv_context: '2 Samuel 16:5; 1 Kings 2:8',
    strongs_id: 'H8096 (Shimi)'
  },
  {
    word: 'Ahaz',
    modern_meaning: 'Hebrew: Achaz, meaning "Possessor". Wicked king of Judah who sacrificed his children in fire to Molech, closed the Temple, and to whom Isaiah gave the virgin birth prophecy (Immanuel).',
    kjv_context: '2 Kings 16:1; 2 Chronicles 28:1; Isaiah 7:10-14',
    strongs_id: 'H271 (Achaz)'
  },
  {
    word: 'Benaiah',
    modern_meaning: 'Hebrew: Benayahu, meaning "The LORD has built". Mighty warrior, commander of David\'s royal bodyguard (Cherethites and Pelethites), who slew a lion in a pit on a snowy day.',
    kjv_context: '2 Samuel 23:20-23; 1 Kings 1:36; 1 Kings 2:35',
    strongs_id: 'H1141 (Benayahu)'
  },
  {
    word: 'Amaziah',
    modern_meaning: 'Hebrew: Amatzyahu, meaning "Strengthened of the LORD". King of Judah who defeated Edom in the Valley of Salt but brought back their idols to worship.',
    kjv_context: '2 Kings 14:1; 2 Chronicles 25:1',
    strongs_id: 'H558 (Amatsyahu)'
  },
  {
    word: 'Zedekiah',
    modern_meaning: 'Hebrew: Tzidqiyahu, meaning "Righteousness of the LORD". The 20th and last king of Judah before the Babylonian captivity, whose eyes were put out after witnessing his sons\' execution.',
    kjv_context: '2 Kings 24:17; Jeremiah 37:1; Jeremiah 52:11',
    strongs_id: 'H6667 (Tsidqiyahu)'
  },
  {
    word: 'Jehoiakim',
    modern_meaning: 'Hebrew: Yehoyaqim, meaning "The LORD raises up". Wicked king of Judah who cut Jeremiah\'s prophetic scroll with a penknife and burned it in his winter fireplace.',
    kjv_context: '2 Kings 23:36; 2 Chronicles 36:5; Jeremiah 36:23',
    strongs_id: 'H3079 (Yehoyaqim)'
  },
  {
    word: 'Ahaziah',
    modern_meaning: 'Hebrew: Achazyahu, meaning "Possessed of the LORD". King of Israel, son of Ahab, who fell through a lattice and sought counsel from Baal-zebub the god of Ekron.',
    kjv_context: '1 Kings 22:51; 2 Kings 1:2',
    strongs_id: 'H274 (Achazyahu)'
  },
  {
    word: 'Asaph',
    modern_meaning: 'Hebrew: Asaph, meaning "Gatherer / Collector". Levite worship leader and chief musician appointed by David to sound cymbals before the Ark; author of Psalms 50 and 73–83.',
    kjv_context: '1 Chronicles 6:39; 1 Chronicles 16:5; Psalm 73:1',
    strongs_id: 'H623 (Asaph)'
  },
  {
    word: 'Bezalel',
    modern_meaning: 'Hebrew: Betzalel, meaning "In the shadow of God". Master artisan of Judah filled with the Spirit of God in wisdom, understanding, and craftsmanship to build the Tabernacle.',
    kjv_context: 'Exodus 31:2; Exodus 35:30',
    strongs_id: 'H1212 (Betsalel)'
  },
  {
    word: 'Barabbas',
    modern_meaning: 'Aramaic: Bar-Abba, meaning "Son of the father". Notorious rebel, robber, and murderer released by Pontius Pilate in place of Jesus Christ at the demand of the multitude.',
    kjv_context: 'Matthew 27:16-26; Mark 15:7; John 18:40',
    strongs_id: 'G912 (Barabbas)'
  },
  {
    word: 'Levites',
    modern_meaning: 'Descendants of Levi consecrated by God in place of the firstborn of all Israel to perform the sacred ministry of the Tabernacle and Temple, assist the priests, and teach Torah.',
    kjv_context: 'Numbers 1:47; Numbers 3:12; Joshua 13:14',
    strongs_id: 'H3881 (Leviyi) / G3019 (Leuites)'
  },
  {
    word: 'Philistines',
    modern_meaning: 'Seafaring Aegean warriors who settled five city-states (Gaza, Ashkelon, Ashdod, Gath, Ekron) on the southwest coast of Canaan, constant military adversaries of Samson, Saul, and David.',
    kjv_context: 'Judges 14:1; 1 Samuel 17:1; 2 Samuel 5:17',
    strongs_id: 'H6430 (Pelishti)'
  },
  {
    word: 'Pharisees',
    modern_meaning: 'Hebrew: Perushim ("Separated ones"). Influential Jewish religious party zealous for strict, meticulous adherence to the written Law and oral rabbinic traditions.',
    kjv_context: 'Matthew 3:7; Matthew 23:13; Luke 18:11',
    strongs_id: 'G5330 (Pharisaios)'
  },
  {
    word: 'Sadducees',
    modern_meaning: 'Aristocratic, priestly Jewish sect controlling the Temple and Sanhedrin. Denied the resurrection of the dead, angels, spirits, and the authority of oral tradition.',
    kjv_context: 'Matthew 22:23; Acts 4:1-2; Acts 23:8',
    strongs_id: 'G4523 (Saddoukaios)'
  },
  {
    word: 'Publicans',
    modern_meaning: 'Jewish tax collectors employed by the Roman Empire, widely despised as traitors and extortioners. Jesus called Matthew the publican and dined with publicans and sinners.',
    kjv_context: 'Matthew 9:10; Matthew 18:17; Luke 18:10-14; Luke 19:2',
    strongs_id: 'G5057 (telones)'
  },
  {
    word: 'Samaritans',
    modern_meaning: 'Inhabitants of Samaria descended from intermarriage between remaining Israelites and pagan colonists imported by Assyria, observing an alternative Torah on Mount Gerizim.',
    kjv_context: '2 Kings 17:24; Luke 10:33; John 4:9',
    strongs_id: 'G4541 (Samareites)'
  },

  // =========================================================================
  // 6. PROPER NAMES: SACRED PLACES & GEOGRAPHY
  // =========================================================================
  {
    word: 'Sodom',
    modern_meaning: 'Hebrew: Sedom, meaning "Burning / Scorched". Wealthy, wicked city in the plain of the Dead Sea destroyed by rain of brimstone and fire from heaven due to rampant iniquity.',
    kjv_context: 'Genesis 13:13; Genesis 19:24; 2 Peter 2:6',
    strongs_id: 'H5467 (Sedom) / G4670 (Sodoma)'
  },
  {
    word: 'Gomorrah',
    modern_meaning: 'Hebrew: Amorah, meaning "Submersion / Heap". Sister city of Sodom destroyed in the same catastrophic rain of fire and brimstone.',
    kjv_context: 'Genesis 19:24; Matthew 10:15',
    strongs_id: 'H6017 (Amorah) / G1116 (Gomorrha)'
  },
  {
    word: 'Assyria',
    modern_meaning: 'Hebrew: Ashshur. Fierce, warlike empire in northern Mesopotamia with capital at Nineveh, which conquered the Northern Kingdom of Israel in 722 BC and exiled its ten tribes.',
    kjv_context: 'Genesis 2:14; 2 Kings 17:6; Isaiah 10:5',
    strongs_id: 'H804 (Ashshur)'
  },
  {
    word: 'Syria',
    modern_meaning: 'Hebrew: Aram. Aramean kingdom northeast of Canaan with capital at Damascus, frequently at war with the kings of Israel (Ahab, Joram).',
    kjv_context: '1 Kings 20:1; 2 Kings 5:1; Matthew 4:24',
    strongs_id: 'H758 (Aram) / G4947 (Suria)'
  },
  {
    word: 'Lebanon',
    modern_meaning: 'Hebrew: Levanon, meaning "White / Snow-clad". Mountain range north of Israel famed for majestic cedar forests harvested for Solomon\'s Temple.',
    kjv_context: '1 Kings 5:6; Psalm 92:12; Isaiah 35:2',
    strongs_id: 'H3844 (Levanon)'
  },
  {
    word: 'Gilead',
    modern_meaning: 'Hebrew: Gil\'ad, meaning "Hill of testimony / Rocky region". Rugged mountainous plateau east of the Jordan River renowned for healing balm, cattle pastures, and Elijah the Tishbite.',
    kjv_context: 'Genesis 31:21; Numbers 32:1; Jeremiah 8:22',
    strongs_id: 'H1568 (Gilad)'
  },
  {
    word: 'Moab',
    modern_meaning: 'Hebrew: Moav, meaning "From the father". Kingdom east of the Dead Sea descended from Lot, ancestral homeland of Ruth the Moabitess.',
    kjv_context: 'Genesis 19:37; Ruth 1:1; Isaiah 15:1',
    strongs_id: 'H4124 (Moav)'
  },
  {
    word: 'Ammon',
    modern_meaning: 'Hebrew: Ammon, meaning "Tribal / Kinsman". Kingdom north of Moab descended from Lot\'s younger son Ben-ammi, worshipping Molech with child sacrifices.',
    kjv_context: 'Genesis 19:38; 1 Samuel 11:1; Jeremiah 49:1',
    strongs_id: 'H5983 (Ammon)'
  },
  {
    word: 'Edom',
    modern_meaning: 'Hebrew: Edom, meaning "Red". Mountainous desert territory (Mount Seir) south of the Dead Sea settled by Esau and his descendants (Edomites).',
    kjv_context: 'Genesis 25:30; Numbers 20:14; Obadiah 1:1',
    strongs_id: 'H123 (Edom)'
  },
  {
    word: 'Beersheba',
    modern_meaning: 'Hebrew: Be\'er Sheva, meaning "Well of the Seven" or "Well of the Oath". Southernmost boundary city of ancient Israel ("from Dan even to Beersheba").',
    kjv_context: 'Genesis 21:31; 1 Kings 19:3; 2 Samuel 24:2',
    strongs_id: 'H884 (Beer Sheba)'
  },
  {
    word: 'Gilgal',
    modern_meaning: 'Hebrew: Gilgal, meaning "Rolling / Circle of stones". First campsite of Israel west of the Jordan where the reproach of Egypt was rolled away, twelve stones set up, and Passover kept.',
    kjv_context: 'Joshua 4:19; Joshua 5:9; 1 Samuel 11:14',
    strongs_id: 'H1537 (Gilgal)'
  },
  {
    word: 'Tarshish',
    modern_meaning: 'Distant western maritime trading port on the Mediterranean (likely southern Spain/Tartessus) to which Jonah fled to escape the presence of the LORD.',
    kjv_context: '1 Kings 10:22; Jonah 1:3; Psalm 72:10',
    strongs_id: 'H8659 (Tarshish)'
  },
  {
    word: 'Nineveh',
    modern_meaning: 'Magnificent imperial capital of Assyria on the Tigris River, described as "an exceeding great city of three days\' journey," which repented at the preaching of Jonah.',
    kjv_context: 'Genesis 10:11; Jonah 1:2; Jonah 3:3; Matthew 12:41',
    strongs_id: 'H5210 (Nineveh) / G3535 (Nineui)'
  },
  {
    word: 'Tyre',
    modern_meaning: 'Hebrew: Tsor, meaning "Rock". Wealthy Phoenician island port and maritime superpower famed for purple dye, cedar trade, and seafaring commerce.',
    kjv_context: '1 Kings 5:1; Ezekiel 27:3; Matthew 11:21',
    strongs_id: 'H6865 (Tsor) / G5184 (Turos)'
  },
  {
    word: 'Sidon',
    modern_meaning: 'Hebrew: Tsidon, meaning "Fishing town / Hunting". Ancient Phoenician coastal metropolis north of Tyre, birthplace of Jezebel.',
    kjv_context: 'Genesis 10:19; 1 Kings 16:31; Acts 27:3',
    strongs_id: 'H6721 (Tsidon) / G4605 (Sidon)'
  },
  {
    word: 'Caesarea',
    modern_meaning: 'Magnificent Roman provincial capital and deep-water seaport of Judea built by Herod the Great, headquarters of Pontius Pilate, Cornelius, and Philip the Evangelist.',
    kjv_context: 'Acts 10:1; Acts 23:23; Acts 25:1',
    strongs_id: 'G2542 (Kaisareia)'
  },
  {
    word: 'Joppa',
    modern_meaning: 'Hebrew: Yapho, meaning "Beautiful" (modern Jaffa). Ancient Mediterranean port where Jonah boarded ship for Tarshish, and where Peter had the rooftop vision of the clean and unclean animals.',
    kjv_context: 'Jonah 1:3; Acts 9:36; Acts 10:5',
    strongs_id: 'H3305 (Yapho) / G2445 (Ioppe)'
  },
  {
    word: 'Emmaus',
    modern_meaning: 'Village approximately seven miles from Jerusalem where the risen Jesus walked with two discouraged disciples, opening the Scriptures to them until their hearts burned within them.',
    kjv_context: 'Luke 24:13-32',
    strongs_id: 'G1695 (Emmaous)'
  },

  // =========================================================================
  // 7. SACRED OFFICES, ROLES & FEASTS
  // =========================================================================
  {
    word: 'high priest',
    modern_meaning: 'The supreme spiritual leader and chief mediator of Israel, from Aaron\'s line, who alone entered the Holy of Holies on the Day of Atonement. Christ is our great High Priest.',
    kjv_context: 'Leviticus 21:10; Hebrews 4:14; Hebrews 9:11',
    strongs_id: 'H3548 + H1419 (kohen gadol) / G749 (archiereus)'
  },
  {
    word: 'chief priests',
    modern_meaning: 'The high-ranking Jewish priestly nobility in Jerusalem, including the acting High Priest, former High Priests (Annas), and leaders of the 24 priestly divisions.',
    kjv_context: 'Matthew 2:4; Matthew 26:3; Mark 14:1',
    strongs_id: 'G749 (archiereus)'
  },
  {
    word: 'scribe',
    modern_meaning: 'Professional scholar, copyist, and teacher of the Mosaic Law. In NT times, scribes interpreted legal precedents and held judicial authority in the Sanhedrin.',
    kjv_context: 'Ezra 7:6; Matthew 7:29; Matthew 23:2',
    strongs_id: 'H5608 (saphar) / G1122 (grammateus)'
  },
  {
    word: 'Sanhedrin',
    modern_meaning: 'The supreme 71-member judicial and religious council of the Jews in Jerusalem, presided over by the High Priest, which condemned Jesus and persecuted the apostles.',
    kjv_context: 'Matthew 5:22; Matthew 26:59; Acts 5:27',
    strongs_id: 'G4892 (sunedrion)'
  },
  {
    word: 'synagogue',
    modern_meaning: 'Greek: "Assembly / Gathering place". Local Jewish community hall established during the Babylonian exile for public Scripture reading, prayer, and education.',
    kjv_context: 'Matthew 4:23; Luke 4:16; Acts 13:14',
    strongs_id: 'G4864 (sunagoge)'
  },
  {
    word: 'Passover',
    modern_meaning: 'Hebrew: Pesach ("To pass over"). The foundational feast commemorating God\'s deliverance of Israel from Egypt when the angel of death passed over houses marked with lamb\'s blood.',
    kjv_context: 'Exodus 12:11; Leviticus 23:5; 1 Corinthians 5:7',
    strongs_id: 'H6453 (pesach) / G3957 (pascha)'
  },
  {
    word: 'Pentecost',
    modern_meaning: 'Greek: "Fiftieth day" (Feast of Weeks / Shavuot). Feast celebrated 50 days after Passover offering firstfruits of wheat harvest. The day the Holy Spirit was poured out upon the early church.',
    kjv_context: 'Leviticus 23:15-16; Acts 2:1; 1 Corinthians 16:8',
    strongs_id: 'G4005 (pentekoste)'
  },
  {
    word: 'phylactery',
    modern_meaning: 'Small black leather boxes (tefillin) containing four parchment passages of Scripture, strapped by Jewish men to the forehead and left arm during morning prayers.',
    kjv_context: 'Exodus 13:9; Deuteronomy 6:8; Matthew 23:5',
    strongs_id: 'H2903 (totaphoth) / G5440 (phulakterion)'
  },
  {
    word: 'Nazarite',
    modern_meaning: 'Hebrew: Nazir ("Consecrated / Separated one"). An individual under a voluntary or lifelong vow of special devotion to God: abstaining from grape products/wine, not cutting hair, and avoiding contact with corpses.',
    kjv_context: 'Numbers 6:2; Judges 13:5; Amos 2:11',
    strongs_id: 'H5139 (nazir)'
  },
  {
    word: 'anointing',
    modern_meaning: 'The sacred pouring or smearing of consecrated oil upon a person or object, symbolizing the endowment, empowerment, and setting apart by the Holy Spirit for divine service.',
    kjv_context: 'Exodus 30:25; 1 Samuel 16:13; 1 John 2:20; 1 John 2:27',
    strongs_id: 'H4888 (mishchah) / G5545 (chrisma)'
  }
];

console.log(`Starting insertion of ${MASTER_LEXICON.length} whole-Bible lexicon entries...`);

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

const updatedCount = insertMany(MASTER_LEXICON);
console.log(`Successfully seeded ${updatedCount} entries into dictionary.`);

const totalCount = db.prepare('SELECT count(*) as count FROM dictionary').get().count;
console.log(`=======================================================`);
console.log(`NEW TOTAL DICTIONARY ENTRIES: ${totalCount}`);
console.log(`=======================================================`);
