const https = require('https');

// Test Archive.org Alexander Scourby KJV Public Domain Audio
// e.g. https://archive.org/download/kjv_audio_bible/01_Genesis_001.mp3 or https://ia800201.us.archive.org/...
// Or World English Bible Audio

const testUrls = [
  'https://archive.org/download/kjv_audio_bible/01_Genesis_01.mp3',
  'https://ia800201.us.archive.org/22/items/kjv_audio_bible/01_Genesis_01.mp3',
  'https://ia801402.us.archive.org/25/items/KJVAudioBible/01_Genesis_001.mp3',
  'https://ia800305.us.archive.org/18/items/HolyBibleKJVReadByAlexanderScourby/01_Genesis/01_Genesis_01.mp3',
  'https://archive.org/download/HolyBibleKJVReadByAlexanderScourby/01_Genesis/01_Genesis_01.mp3',
  'https://archive.org/download/kjv_bible_audio_dramatized/01_Genesis_01.mp3'
];

async function testAll() {
  for (const url of testUrls) {
    console.log('Testing:', url);
    await new Promise((resolve) => {
      const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
        console.log('  -> Status:', res.statusCode, res.headers.location || '');
        req.destroy();
        resolve();
      });
      req.on('error', (e) => {
        console.log('  -> Error:', e.message);
        resolve();
      });
    });
  }
}

testAll();
