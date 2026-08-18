const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

const insertStmt = db.prepare(`
  INSERT INTO dictionary (word, modern_meaning, kjv_context, strongs_id)
  VALUES (@word, @modern_meaning, @kjv_context, @strongs_id)
  ON CONFLICT(word) DO UPDATE SET
    modern_meaning = excluded.modern_meaning,
    kjv_context = excluded.kjv_context,
    strongs_id = excluded.strongs_id;
`);

const ADDITIONAL_TERMS = [
  // --- BIBLICAL FEASTS & SEASONS ---
  { word: "passover", modern_meaning: "The annual spring memorial of Israel's deliverance from Egyptian bondage when the angel of death passed over blood-marked houses.", kjv_context: "Exodus 12:11; Leviticus 23:5; 1 Corinthians 5:7.", strongs_id: "H6453 (pesach) / G3957 (pascha)" },
  { word: "pentecost", modern_meaning: '"Fiftieth day" - the Feast of Weeks celebrating the firstfruits of harvest, on which the Holy Spirit was poured out in Acts 2.', kjv_context: "Acts 2:1; 20:16; 1 Corinthians 16:8.", strongs_id: "G4005 (pentekoste)" },
  { word: "tabernacles", modern_meaning: "The autumn Feast of Booths (Sukkot) commemorating Israel dwelling in temporary shelters in the wilderness.", kjv_context: "Leviticus 23:34; Deuteronomy 16:13; John 7:2.", strongs_id: "H5521 (sukkah) / G4634 (skenopegia)" },
  { word: "purim", modern_meaning: "The festival celebrating Jewish deliverance from Haman's plotted annihilation in Persia recorded in Esther.", kjv_context: "Esther 9:26, 28, 31.", strongs_id: "H6332 (purim)" },
  { word: "jubile", modern_meaning: "The sacred 50th year of liberty when all debts were cancelled, slaves freed, and ancestral lands returned.", kjv_context: "Leviticus 25:10-15; 27:17.", strongs_id: "H3104 (yovel)" },
  { word: "jubilee", modern_meaning: "The sacred 50th year of emancipation, economic reset, and universal release.", kjv_context: "Leviticus 25:10-54.", strongs_id: "H3104 (yovel)" },
  { word: "sabbath", modern_meaning: "The seventh day of rest and sacred assembly instituted by God at Creation and in the Law.", kjv_context: "Genesis 2:2-3; Exodus 20:8-11; Mark 2:27.", strongs_id: "H7676 (shabbat) / G4521 (sabbaton)" },
  { word: "sabbatical", modern_meaning: "Relating to the seven-year rest of the agricultural land ordained by the Lord.", kjv_context: "Leviticus 25:1-7.", strongs_id: "H7677 (shabbaton)" },
  
  // --- PAULINE & APOSTOLIC DOCTRINE ---
  { word: "apostle", modern_meaning: "One sent forth with divine authority and commission to proclaim the Gospel and plant churches.", kjv_context: "Matthew 10:2; Romans 1:1; Galatians 1:1.", strongs_id: "G652 (apostolos)" },
  { word: "bishop", modern_meaning: "An overseer, shepherd, or superintendent responsible for the spiritual care of a local congregation.", kjv_context: "1 Timothy 3:1-2; Titus 1:7; 1 Peter 2:25.", strongs_id: "G1985 (episkopos)" },
  { word: "bishoprick", modern_meaning: "The office, charge, or ministry of an overseer/apostle.", kjv_context: "Acts 1:20; Psalm 109:8.", strongs_id: "G1984 (episkope)" },
  { word: "deacon", modern_meaning: "A designated servant leader responsible for physical, financial, and caring ministries in the church.", kjv_context: "Philippians 1:1; 1 Timothy 3:8-13.", strongs_id: "G1249 (diakonos)" },
  { word: "presbytery", modern_meaning: "The council or body of elders who shepherd the church and lay hands for ministry.", kjv_context: "1 Timothy 4:14.", strongs_id: "G4244 (presbyterion)" },
  { word: "presbyter", modern_meaning: "An elder in the congregation charged with spiritual oversight and teaching.", kjv_context: "Acts 14:23; Titus 1:5; 1 Peter 5:1.", strongs_id: "G4245 (presbyteros)" },
  { word: "heresy", modern_meaning: "Divisive false doctrine or faction that contradicts core apostolic truth.", kjv_context: "1 Corinthians 11:19; Galatians 5:20; 2 Peter 2:1.", strongs_id: "G139 (hairesis)" },
  { word: "heretick", modern_meaning: "A factious, divisive promoter of false sectarian doctrine.", kjv_context: "Titus 3:10.", strongs_id: "G141 (hairetikos)" },
  { word: "anathema", modern_meaning: "Accursed; delivered over to divine judgment and destruction.", kjv_context: "Romans 9:3; 1 Corinthians 12:3; 16:22; Galatians 1:8-9.", strongs_id: "G331 (anathema)" },
  { word: "maranatha", modern_meaning: '"Our Lord, come!" - an Aramaic watchword expressing joyful longing for Christ\'s return.', kjv_context: "1 Corinthians 16:22.", strongs_id: "G3134 (maranatha)" },
  { word: "abba", modern_meaning: '"Father" - an intimate, tender Aramaic term of filial trust addressed to God.', kjv_context: "Mark 14:36; Romans 8:15; Galatians 4:6.", strongs_id: "G5 (abba)" },
  { word: "hosanna", modern_meaning: '"Save, we pray!" - a Hebrew shout of triumphant adoration and messianic welcome.', kjv_context: "Matthew 21:9, 15; Mark 11:9; John 12:13.", strongs_id: "G5614 (hosanna)" },
  { word: "hallelujah", modern_meaning: '"Praise the LORD" - the highest universal shout of joyful praise.', kjv_context: "Psalm 104:35; Revelation 19:1, 3, 4, 6 (Alleluia).", strongs_id: "H1984/H3050 (hallelu-yah)" },
  { word: "alleluia", modern_meaning: 'Greek form of Hallelujah: "Praise ye the Lord!"', kjv_context: "Revelation 19:1, 3, 4, 6.", strongs_id: "G239 (alleluia)" },

  // --- GODHEAD & CHRISTOLOGICAL TITLES ---
  { word: "emmanuel", modern_meaning: '"God with us" - the prophetic title of Jesus Christ declaring His full deity incarnate.', kjv_context: "Isaiah 7:14; Matthew 1:23.", strongs_id: "H6005 / G1694 (emmanouel)" },
  { word: "immanuel", modern_meaning: '"God with us" - the prophetic messianic name in Isaiah.', kjv_context: "Isaiah 7:14; 8:8.", strongs_id: "H6005 (immanu'el)" },
  { word: "shiloh", modern_meaning: 'Prophetic name for the Messiah meaning "He whose right it is" or "Peace-Bringer".', kjv_context: "Genesis 49:10.", strongs_id: "H7886 (shiloh)" },
  { word: "melchizedek", modern_meaning: '"King of Righteousness" - the ancient king of Salem and priest of the Most High God prefiguring Christ\'s eternal priesthood.', kjv_context: "Genesis 14:18; Psalm 110:4; Hebrews 5:6; 7:1-17.", strongs_id: "H4442 (malki-tsedeq) / G3198" },
  { word: "melchisedec", modern_meaning: "KJV New Testament spelling for Melchizedek, king of Salem and priest of God.", kjv_context: "Hebrews 5:6, 10; 6:20; 7:1, 10, 11, 15, 17, 21.", strongs_id: "G3198 (melchisedek)" },
  { word: "elohim", modern_meaning: "Hebrew plural of majesty for God, emphasizing His supreme power and creator sovereignty.", kjv_context: "Genesis 1:1 (God).", strongs_id: "H430 (elohim)" },
  { word: "adonai", modern_meaning: '"Lord, Master, Sovereign Ruler" - spoken reverently in place of the sacred tetragrammaton.', kjv_context: "Genesis 15:2; Psalm 8:1.", strongs_id: "H136 (adonay)" },
  { word: "jehovah", modern_meaning: 'The eternal, self-existent, covenant-keeping name of the God of Israel (Yahweh / I AM).', kjv_context: "Exodus 6:3; Psalm 83:18; Isaiah 12:2; 26:4.", strongs_id: "H3068 (yehovah)" },
  { word: "el-shaddai", modern_meaning: '"God Almighty" - the all-sufficient, all-powerful God who nourishes and sustains His people.', kjv_context: "Genesis 17:1; 28:3; 35:11; Exodus 6:3.", strongs_id: "H410/H7706 (el shadday)" },

  // --- ARCHAIC VOCABULARY & IDIOMS ---
  { word: "amerce", modern_meaning: "To fine or penalize with a financial assessment.", kjv_context: "Deuteronomy 22:19.", strongs_id: "H6064 (anash)" },
  { word: "assay", modern_meaning: "To attempt, endeavor, or test by trial.", kjv_context: "1 Samuel 17:39; Job 4:2; Acts 9:26; Hebrews 11:29.", strongs_id: "H5254 (nasah) / G3985 (peirazo)" },
  { word: "assayed", modern_meaning: "Attempted, tried, or ventured to do something.", kjv_context: "Acts 16:7; Acts 26:21; Hebrews 11:29.", strongs_id: "G3985 (peirazo)" },
  { word: "astonied", modern_meaning: "Astonished, stunned, struck with profound awe or terror.", kjv_context: "Ezra 9:3-4; Job 17:8; Isaiah 52:14; Daniel 4:19.", strongs_id: "H8074 (shamem)" },
  { word: "avouched", modern_meaning: "Publicly declared, formally acknowledged, or affirmed as one's own.", kjv_context: "Deuteronomy 26:17-18.", strongs_id: "H559 (amar)" },
  { word: "bewray", modern_meaning: "To reveal, expose, or inadvertently betray.", kjv_context: "Proverbs 27:16; 29:24; Matthew 26:73.", strongs_id: "H5046 (nagad) / G1212 (deloo)" },
  { word: "bewrayeth", modern_meaning: "Reveals, gives away, or betrays.", kjv_context: "Matthew 26:73. 'Thy speech bewrayeth thee.'", strongs_id: "G1212 (deloo)" },
  { word: "blains", modern_meaning: "Inflammatory sores, boils, or pustules.", kjv_context: "Exodus 9:9-10. The sixth Egyptian plague.", strongs_id: "H76 (aba'bu'ot)" },
  { word: "bowels", modern_meaning: "Inner affections, deep compassion, tender mercy, or heartfelt love.", kjv_context: "Genesis 43:30; 1 Kings 3:26; Philippians 1:8; Colossians 3:12; Philemon 1:7.", strongs_id: "H7356 (rachamim) / G4698 (splagchnon)" },
  { word: "broided", modern_meaning: "Braided or elaborately woven (referring to hair or garments).", kjv_context: "1 Timothy 2:9.", strongs_id: "G4117 (plegma)" },
  { word: "calkers", modern_meaning: "Shipbuilders or craftsmen who fill and seal seams in wooden boats to make them watertight.", kjv_context: "Ezekiel 27:9, 27.", strongs_id: "H2388 (chazaq)" },
  { word: "careful", modern_meaning: "Anxious, full of care, worried, or overly concerned.", kjv_context: "Philippians 4:6. 'Be careful for nothing.'", strongs_id: "G3309 (merimnao)" },
  { word: "carefulness", modern_meaning: "Anxiety, worry, or diligent earnest attentiveness.", kjv_context: "1 Corinthians 7:32; 2 Corinthians 7:11.", strongs_id: "G3308 (merimna) / G4710 (spoude)" },
  { word: "castaway", modern_meaning: "Disqualified, rejected after testing (not losing salvation, but disqualified from prize/reward).", kjv_context: "1 Corinthians 9:27.", strongs_id: "G96 (adokimos)" },
  { word: "churl", modern_meaning: "A stingy, selfish, ill-mannered, and grudging person.", kjv_context: "Isaiah 32:5, 7.", strongs_id: "H3596 (kilay)" },
  { word: "churlish", modern_meaning: "Harsh, crude, stingy, and rude in disposition.", kjv_context: "1 Samuel 25:3. Describing Nabal's character.", strongs_id: "H7186 (qasheh)" },
  { word: "clouted", modern_meaning: "Patched with leather or cloth repairs.", kjv_context: "Joshua 9:5. The Gibeonites wore clouted shoes.", strongs_id: "H2921 (tala)" },
  { word: "cockatrice", modern_meaning: "A venomous snake, viper, or adder.", kjv_context: "Isaiah 11:8; 14:29; 59:5; Jeremiah 8:17.", strongs_id: "H6848 (tsepha)" },
  { word: "collops", modern_meaning: "Thick slices or folds of fat.", kjv_context: "Job 15:27.", strongs_id: "H6371 (pimmah)" },
  { word: "commune", modern_meaning: "To talk intimately, converse deeply, or meditate quietly with one's heart.", kjv_context: "Genesis 18:33; Psalm 4:4; Luke 6:11; 24:15.", strongs_id: "H1696 (dabar) / G3656 (homileo)" },
  { word: "conversation", modern_meaning: "Lifestyle, conduct, behavior, or citizenship (not merely spoken words).", kjv_context: "Galatians 1:13; Philippians 1:27; 3:20; 1 Peter 1:15; Hebrews 13:5.", strongs_id: "G391 (anastrophe) / G4174 (politeuma)" },
  { word: "covet", modern_meaning: "To strongly desire, crave, or long for something (either sinfully or zealously for spiritual gifts).", kjv_context: "Exodus 20:17; 1 Corinthians 12:31; 14:39.", strongs_id: "H2530 (chamad) / G2206 (zeloo)" },
  { word: "cunning", modern_meaning: "Skillful, expert, masterfully artistic, or clever.", kjv_context: "Genesis 25:27; Exodus 31:4; 1 Samuel 16:16; Psalm 137:5.", strongs_id: "H3045 (yada) / H2450 (chakam)" },
  { word: "discomfited", modern_meaning: "Thoroughly defeated, routed, thrown into panic and confusion.", kjv_context: "Exodus 17:13; Judges 4:15; 1 Samuel 7:10.", strongs_id: "H2015 (haphak) / H2000 (hamam)" },
  { word: "dispensation", modern_meaning: "A stewardship, administration, divine management plan, or era of divine economy.", kjv_context: "1 Corinthians 9:17; Ephesians 1:10; 3:2; Colossians 1:25.", strongs_id: "G3622 (oikonomia)" },
  { word: "emulation", modern_meaning: "Jealous rivalry, contentious ambition, or competitive envy.", kjv_context: "Galatians 5:20; Romans 11:14.", strongs_id: "G2205 (zelos)" },
  { word: "ensample", modern_meaning: "An example, model, or pattern to follow.", kjv_context: "1 Corinthians 10:11; Philippians 3:17; 1 Thessalonians 1:7; 1 Peter 5:3.", strongs_id: "G5179 (typos)" },
  { word: "environ", modern_meaning: "To surround, encompass, or encircle on every side.", kjv_context: "Joshua 7:9.", strongs_id: "H5437 (savav)" },
  { word: "epistle", modern_meaning: "A formal apostolic letter conveying doctrine, encouragement, and practical instructions.", kjv_context: "Romans 16:22; 1 Corinthians 5:9; 2 Peter 3:16.", strongs_id: "G1992 (epistole)" },
  { word: "exaction", modern_meaning: "An extortionate demand, heavy tax, or forced extortion.", kjv_context: "Nehemiah 10:31; Psalm 89:22.", strongs_id: "H4855 (mashsha)" },
  { word: "fellowship", modern_meaning: "Close partnership, mutual sharing, deep communion, and spiritual unity.", kjv_context: "Acts 2:42; 1 Corinthians 1:9; 1 John 1:3, 7.", strongs_id: "G2842 (koinonia)" },
  { word: "forbearance", modern_meaning: "Patient restraint, self-control, holding back deserved punishment.", kjv_context: "Romans 2:4; 3:25.", strongs_id: "G463 (anoche)" },
  { word: "frowardness", modern_meaning: "Perversity, stubborn rebelliousness, and willful deceit.", kjv_context: "Proverbs 2:14; 6:14; 10:32.", strongs_id: "H8419 (tahpukah)" },
  { word: "garnished", modern_meaning: "Adorned, decorated, beautifully furnished, or cleansed.", kjv_context: "2 Chronicles 3:6; Job 26:13; Matthew 12:44; Revelation 21:19.", strongs_id: "H6823 (tsaphah) / G2885 (kosmeo)" },
  { word: "girded", modern_meaning: "Bound tightly around the waist with a belt or sash, preparing for active service or battle.", kjv_context: "Exodus 12:11; 1 Samuel 2:4; Luke 12:35; John 13:4; Ephesians 6:14.", strongs_id: "H2296 (chagar) / G1241 (diazonnumi)" },
  { word: "godhead", modern_meaning: "The divine nature, essential deity, and triune being of God.", kjv_context: "Acts 17:29; Romans 1:20; Colossians 2:9.", strongs_id: "G2304 (theios) / G2305 (theiotes) / G2320 (theotes)" },
  { word: "goodman", modern_meaning: "The master of the house, homeowner, or head of the household.", kjv_context: "Proverbs 7:19; Matthew 20:11; 24:43; Luke 12:39.", strongs_id: "G3617 (oikodespotes)" },
  { word: "guile", modern_meaning: "Deceit, treachery, dishonesty, trickery, or hidden craftiness.", kjv_context: "Psalm 32:2; 34:13; John 1:47; 1 Peter 2:1, 22.", strongs_id: "H4820 (mirmah) / G1388 (dolos)" },
  { word: "hardheartedness", modern_meaning: "Stubborn refusal to repent, spiritual insensitivity, and callousness toward God.", kjv_context: "Matthew 19:8; Mark 10:5; 16:14.", strongs_id: "G4641 (sklerokardia)" },
  { word: "heady", modern_meaning: "Reckless, rash, headstrong, and impetuous.", kjv_context: "2 Timothy 3:4.", strongs_id: "G4312 (propetes)" },
  { word: "highminded", modern_meaning: "Arrogant, conceited, puffed up with pride.", kjv_context: "Romans 11:20; 1 Timothy 6:17; 2 Timothy 3:4.", strongs_id: "G5309 (hypsēlophroneo) / G5187 (typhoo)" },
  { word: "holiness", modern_meaning: "Moral purity, sacred distinctness, and absolute separation from sin unto God.", kjv_context: "Exodus 15:11; Psalm 93:5; Hebrews 12:14; 1 Peter 1:15-16.", strongs_id: "H6944 (qodesh) / G42 (hagiosyne)" },
  { word: "hypocrisy", modern_meaning: "Acting a false part; pretending to possess virtues or piety that one lacks inside.", kjv_context: "Matthew 23:28; Mark 12:15; Luke 12:1; 1 Timothy 4:2.", strongs_id: "G5272 (hypokrisis)" },
  { word: "immutable", modern_meaning: "Unchanging, unalterable, eternally constant.", kjv_context: "Hebrews 6:18.", strongs_id: "G276 (ametatheton)" },
  { word: "immutability", modern_meaning: "The divine attribute of total unchangeableness in character, purpose, and promises.", kjv_context: "Hebrews 6:17.", strongs_id: "G276 (ametatheton)" },
  { word: "incorruptible", modern_meaning: "Imperishable, immune to decay, eternal, and deathless.", kjv_context: "Romans 1:23; 1 Corinthians 9:25; 15:52; 1 Peter 1:4, 23.", strongs_id: "G862 (aphthartos)" },
  { word: "kindred", modern_meaning: "Relatives, clan, tribe, ancestry, or family line.", kjv_context: "Genesis 12:1; 24:4; Acts 3:25; Revelation 5:9.", strongs_id: "H4138 (moledet) / G1085 (genos)" },
  { word: "leasing", modern_meaning: "Lying, deceit, falsehood, and untruth.", kjv_context: "Psalm 4:2; 5:6. 'Thou shalt destroy them that speak leasing.'", strongs_id: "H3577 (kazav)" },
  { word: "lineage", modern_meaning: "Ancestral family descent, genealogical line, or pedigree.", kjv_context: "Luke 2:4. 'Of the house and lineage of David.'", strongs_id: "G3965 (patria)" },
  { word: "lucifer", modern_meaning: '"Day Star" or "Light-Bearer" - the fallen angelic archangel who rebelled against God (Satan).', kjv_context: "Isaiah 14:12. 'How art thou fallen from heaven, O Lucifer, son of the morning!'", strongs_id: "H1966 (heylel)" },
  { word: "magnify", modern_meaning: "To declare great, exalt, praise highly, and enlarge the honor of.", kjv_context: "Joshua 3:7; Psalm 34:3; Luke 1:46; Acts 19:17.", strongs_id: "H1431 (gadal) / G3170 (megalyno)" },
  { word: "mammon", modern_meaning: "Wealth, earthly riches, money personified as a false god competing with the Lord.", kjv_context: "Matthew 6:24; Luke 16:9, 11, 13. 'Ye cannot serve God and mammon.'", strongs_id: "G3126 (mammonas)" },
  { word: "manifold", modern_meaning: "Many-colored, richly varied, abundant, multifaceted, and diverse.", kjv_context: "Psalm 104:24; Ephesians 3:10; 1 Peter 1:6; 4:10.", strongs_id: "H7227 (rav) / G4182 (polypoikilos)" },
  { word: "matrix", modern_meaning: "The mother's womb.", kjv_context: "Exodus 13:12, 15; 34:19; Numbers 3:12. 'All that openeth the matrix.'", strongs_id: "H7358 (rechem)" },
  { word: "necromancer", modern_meaning: "One who practices divination by attempting to summon or inquire of the spirits of the dead.", kjv_context: "Deuteronomy 18:11.", strongs_id: "H1875/H4191 (darash el-hametim)" },
  { word: "noisome", modern_meaning: "Harmful, noxious, destructive, foul-smelling, or deadly.", kjv_context: "Psalm 91:3; Ezekiel 14:21; Revelation 16:2.", strongs_id: "H1942 (havvah) / G2556 (kakos)" },
  { word: "nursingfather", modern_meaning: "A foster father, guardian, or protector caring tenderly for a child.", kjv_context: "Numbers 11:12; Isaiah 49:23.", strongs_id: "H539 (aman)" },
  { word: "obeisance", modern_meaning: "A deep bow, prostration, or gesture of supreme reverence and homage.", kjv_context: "Genesis 37:7, 9; 43:28; 2 Samuel 14:4; 1 Kings 1:16.", strongs_id: "H7812 (shachah)" },
  { word: "omnipotent", modern_meaning: "All-powerful, almighty, having infinite absolute sovereign authority.", kjv_context: "Revelation 19:6. 'The Lord God omnipotent reigneth.'", strongs_id: "G3841 (pantokrator)" },
  { word: "ordinance", modern_meaning: "An authoritative rule, divine decree, prescribed religious ceremony, or civic statute.", kjv_context: "Exodus 12:14; Romans 13:2; 1 Corinthians 11:2; Colossians 2:14.", strongs_id: "H2708 (chuqqah) / G1378 (dogma) / G3862 (paradosis)" },
  { word: "peradventure", modern_meaning: "Perhaps, possibly, or by chance.", kjv_context: "Genesis 18:24, 28; Romans 5:7.", strongs_id: "H194 (ulay) / G5029 (tacha)" },
  { word: "physician", modern_meaning: "A doctor or healer of physical ailments.", kjv_context: "Jeremiah 8:22; Matthew 9:12; Luke 4:23; Colossians 4:14.", strongs_id: "H7495 (rapha) / G2395 (iatros)" },
  { word: "plenteous", modern_meaning: "Abundant, bountiful, overflowing in supply.", kjv_context: "Genesis 41:34; Deuteronomy 28:11; Matthew 9:37.", strongs_id: "H7227 (rav) / G4183 (polys)" },
  { word: "polluted", modern_meaning: "Defiled, corrupted, made ceremonially unclean or morally impure.", kjv_context: "Exodus 20:25; Isaiah 48:11; Malachi 1:7; Acts 15:20.", strongs_id: "H2490 (chalal) / G234 (alisgema)" },
  { word: "posterity", modern_meaning: "Descendants, future generations, children yet to be born.", kjv_context: "Genesis 45:7; Psalm 109:13.", strongs_id: "H319 (acharit)" },
  { word: "potimon", modern_meaning: "A potter's earthen vessel.", kjv_context: "Leviticus 6:28.", strongs_id: "H2789 (cheres)" },
  { word: "prating", modern_meaning: "Babbling foolishly, gossiping idly, speaking maliciously.", kjv_context: "Proverbs 10:8, 10; 3 John 1:10.", strongs_id: "G5396 (phlyareo)" },
  { word: "quarrel", modern_meaning: "A grievance, complaint, ground for protest, or dispute.", kjv_context: "Mark 6:19; Colossians 3:13. 'If any man have a quarrel against any.'", strongs_id: "G3437 (momphe)" },
  { word: "raca", modern_meaning: '"Fool / Empty-head" - an insulting Aramaic term of malicious contempt.', kjv_context: "Matthew 5:22.", strongs_id: "G4469 (rhaka)" },
  { word: "raiment", modern_meaning: "Clothing, garments, apparel.", kjv_context: "Genesis 28:20; Matthew 6:25; 17:2; Revelation 3:5.", strongs_id: "H899 (beged) / G2440 (himation)" },
  { word: "ravin", modern_meaning: "Prey torn to pieces, plunder, or predatory destruction.", kjv_context: "Genesis 49:27; Nahum 2:12.", strongs_id: "H2964 (teref)" },
  { word: "remission", modern_meaning: "Pardon, cancellation, and full forgiveness of sins and their penalty.", kjv_context: "Matthew 26:28; Luke 24:47; Acts 10:43; Hebrews 9:22.", strongs_id: "G859 (aphesis)" },
  { word: "reprobate", modern_meaning: "Rejected after testing, depraved, morally worthless, failing God's test.", kjv_context: "Jeremiah 6:30; Romans 1:28; 2 Corinthians 13:5-7; Titus 1:16.", strongs_id: "H3988 (ma'as) / G96 (adokimos)" },
  { word: "requite", modern_meaning: "To repay, reward, compensate, or avenge.", kjv_context: "Genesis 50:15; Deuteronomy 32:6; Psalm 10:14; 1 Timothy 5:4.", strongs_id: "H7999 (shalam) / G467 (antapodidomi)" },
  { word: "sackcloth", modern_meaning: "Rough, coarse dark goat-hair fabric worn during times of deep mourning, grief, and national repentance.", kjv_context: "Genesis 37:34; Jonah 3:5; Matthew 11:21; Revelation 11:3.", strongs_id: "H8242 (saq) / G4526 (sakkos)" },
  { word: "satrap", modern_meaning: "A provincial royal governor in the Persian empire.", kjv_context: "Daniel 3:2; 6:1 (princes).", strongs_id: "H324 (achashdarpan)" },
  { word: "scrip", modern_meaning: "A small leather pouch or knapsack carried by travelers and shepherds for provisions.", kjv_context: "1 Samuel 17:40; Matthew 10:10; Luke 22:35.", strongs_id: "G4082 (pera)" },
  { word: "seethe", modern_meaning: "To boil, simmer, or cook food in liquid.", kjv_context: "Exodus 23:19; 2 Kings 4:38.", strongs_id: "H1310 (bashal)" },
  { word: "sod", modern_meaning: "Boiled or stewed.", kjv_context: "Genesis 25:29. 'Jacob sod pottage.'", strongs_id: "H2102 (zud)" },
  { word: "sodden", modern_meaning: "Boiled or thoroughly soaked in liquid.", kjv_context: "Exodus 12:9; Leviticus 6:28; 1 Samuel 2:15.", strongs_id: "H1310 (bashal)" },
  { word: "synagogue", modern_meaning: "A Jewish house of prayer, scripture reading, instruction, and community assembly.", kjv_context: "Matthew 4:23; Luke 4:16; Acts 13:14.", strongs_id: "G4864 (synagoge)" },
  { word: "tittle", modern_meaning: "A tiny pen stroke, serif, or acute accent distinguishing Hebrew letters; meaning the smallest detail of God's Word will never fail.", kjv_context: "Matthew 5:18; Luke 16:17.", strongs_id: "G2762 (keraia)" },
  { word: "jot", modern_meaning: "The smallest Hebrew letter (Yod); meaning the tiniest detail of God's Law.", kjv_context: "Matthew 5:18. 'One jot or one tittle shall in no wise pass from the law.'", strongs_id: "G2503 (iota)" },
  { word: "turtle", modern_meaning: "A turtledove (bird), not a reptile.", kjv_context: "Song of Solomon 2:12. 'The voice of the turtle is heard in our land.'", strongs_id: "H8449 (tor)" },
  { word: "turtledove", modern_meaning: "A small migratory dove offered by the poor for purification and sin sacrifices.", kjv_context: "Leviticus 1:14; 5:7; Luke 2:24.", strongs_id: "H8449 (tor) / G5167 (trygon)" },
  { word: "unfeigned", modern_meaning: "Genuine, sincere, authentic, free from pretense or hypocrisy.", kjv_context: "2 Corinthians 6:6; 1 Timothy 1:5; 2 Timothy 1:5; 1 Peter 1:22.", strongs_id: "G505 (anypokritos)" },
  { word: "usury", modern_meaning: "Interest charged on loans (forbidden among fellow Israelites in need).", kjv_context: "Exodus 22:25; Leviticus 25:36; Matthew 25:27.", strongs_id: "H5392 (neshek) / G5110 (tokos)" },
  { word: "verily", modern_meaning: '"Truly, Amen, in truth, assuredly."', kjv_context: "Matthew 5:18; John 3:3. 'Verily, verily, I say unto you.'", strongs_id: "G281 (amen)" },
  { word: "vouchsafe", modern_meaning: "To grant graciously, condescend to bestow, or favor with.", kjv_context: "Psalm 119:38 (implied).", strongs_id: "H6965 (qum)" },
  { word: "whit", modern_meaning: "The smallest part, bit, or particle; completely.", kjv_context: "1 Samuel 3:18; John 7:23; 13:10; 2 Corinthians 11:5.", strongs_id: "G3650 (holos)" },
  { word: "woe", modern_meaning: "Grief, deep sorrow, lamentation, and righteous divine condemnation.", kjv_context: "Isaiah 6:5; Matthew 23:13-29; Revelation 8:13.", strongs_id: "H188 (oy) / G3759 (ouai)" },
  { word: "yoke", modern_meaning: "A wooden harness joining two oxen together; symbolically discipleship, servitude, or spiritual bondage.", kjv_context: "Leviticus 26:13; Matthew 11:29-30; Galatians 5:1.", strongs_id: "H5923 (ol) / G2218 (zygos)" },
  { word: "zeal", modern_meaning: "Fervent passion, intense devotion, ardent eagerness for God's glory.", kjv_context: "Psalm 69:9; Romans 10:2; 2 Corinthians 7:11; Titus 2:14.", strongs_id: "H7068 (qin'ah) / G2205 (zelos)" },
];

console.log(`Inserting ${ADDITIONAL_TERMS.length} additional deep terms...`);

const insertAll = db.transaction((list) => {
  for (const item of list) {
    insertStmt.run(item);
  }
});

insertAll(ADDITIONAL_TERMS);

const count = db.prepare('SELECT COUNT(*) as cnt FROM dictionary').get();
console.log(`Successfully completed expansion! Total dictionary entries now: ${count.cnt}`);
