const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'assets', 'databases', 'kjv.db');
const db = new Database(dbPath);

const existing = new Set(
  db.prepare('SELECT word FROM dictionary').all().map(r => r.word.toLowerCase())
);
console.log('Current Dictionary Size:', existing.size);

const verses = db.prepare('SELECT text FROM verses').all();
const fullText = verses.map(v => v.text).join(' ');

// List of target candidates to scan
const candidateList = [
  // Characters & Figures
  'Mephibosheth', 'Ishbosheth', 'Nabal', 'Uriah', 'Ittai', 'Ahithophel', 'Hushai',
  'Ziba', 'Barzillai', 'Adonijah', 'Abiathar', 'Manoah', 'Ichabod', 'Kish', 'Asahel',
  'Gedaliah', 'Sanballat', 'Tobiah', 'Geshem', 'Vashti', 'Zeresh', 'Bigthan', 'Teresh',
  'Hegai', 'Eliphaz', 'Bildad', 'Zophar', 'Elihu', 'Ebed-melech', 'Pashur', 'Hananiah',
  'Micaiah', 'Benhadad', 'Hazael', 'Naaman', 'Gehazi', 'Rabshakeh', 'Tirhakah',
  'Merodach-baladan', 'Evil-merodach', 'Elisabeth', 'Salome', 'Joanna', 'Susanna',
  'Cleopas', 'Jairus', 'Agabus', 'Crispus', 'Sosthenes', 'Gallio', 'Bernice',
  'Drusilla', 'Publius', 'Phoebe', 'Junia', 'Andronicus', 'Epaphras', 'Epaphroditus',
  'Archippus', 'Tychicus', 'Trophimus', 'Erastus', 'Gaius', 'Aristarchus', 'Demas',
  'Philetus', 'Diotrephes', 'Bezalel', 'Aholiab', 'Jethro', 'Zipporah',

  // Sacred Places & Geography
  'Moriah', 'Beth-el', 'Ai', 'Mizpah', 'Nob', 'Anathoth', 'Engedi', 'Jezreel',
  'Megiddo', 'Beth-shan', 'Tirzah', 'Kadesh-barnea', 'Hor', 'Nebo', 'Pisgah',
  'Gerizim', 'Ebal', 'Gilboa', 'Tabor', 'Kidron', 'Cherith', 'Kishon', 'Jabbok',
  'Arnon', 'Chinnereth', 'Gennesaret', 'Tiberias', 'Salt Sea', 'Sihor', 'Chebar',
  'Ashkelon', 'Ashdod', 'Ekron', 'Gath', 'Ptolemais', 'Zarephath', 'Shushan',
  'Achmetha', 'Iconium', 'Lystra', 'Derbe', 'Perga', 'Attalia', 'Salamis', 'Paphos',
  'Troas', 'Neapolis', 'Amphipolis', 'Apollonia', 'Cenchrea', 'Smyrna', 'Pergamos',
  'Thyatira', 'Sardis', 'Philadelphia', 'Laodicea', 'Colosse', 'Hierapolis',
  'Miletus', 'Rhodes', 'Cnidus', 'Fair Havens', 'Phoenix', 'Melita', 'Syracuse',
  'Rhegium', 'Puteoli', 'Appii Forum', 'Three Taverns',

  // Sacred Items, Implements, Coins, Measurements & Artefacts
  'Nehushtan', 'Azazel', 'Red Heifer', 'Water of Separation', 'Distaff', 'Spindle',
  'Weaver\'s beam', 'Upper millstone', 'Nether millstone', 'Winefat', 'Alabaster box',
  'Bekah', 'Gerah', 'Drachma', 'Didrachma', 'Stater', 'Quadrans', 'Assarion',
  'Lepton', 'Handbreadth', 'Stadion', 'Sabbath day\'s journey', 'Bath', 'Ephah',
  'Homer', 'Lethech', 'Seah', 'Omer', 'Hin', 'Log', 'Cab', 'Molten sea', 'Brazen sea',
  'Brazen laver', 'Altar of incense', 'Golden plate', 'Silver trumpets', 'Golden pot',
  'Aaron\'s rod', 'Scapegoat', 'Cities of refuge', 'Holy of holies', 'Outer court',
  'Inner court', 'Solomon\'s porch', 'Beautiful gate', 'Byssus', 'Onycha', 'Galbanum',
  'Stacte', 'Calamus', 'Cassia', 'Camphire', 'Mandrakes', 'Almug', 'Algum', 'Bdellium'
];

const results = [];
for (const cand of candidateList) {
  const isPresent = existing.has(cand.toLowerCase());
  const regex = new RegExp('\\b' + cand.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\b', 'gi');
  const match = fullText.match(regex);
  const count = match ? match.length : 0;
  if (count > 0 && !isPresent) {
    results.push({ word: cand, count });
  }
}

results.sort((a, b) => b.count - a.count);
console.log(`\nFound ${results.length} high-value missing terms in the KJV text!`);
for (const r of results) {
  console.log(`${String(r.count).padStart(4)}x  ${r.word}`);
}
