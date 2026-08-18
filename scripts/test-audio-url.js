const https = require('https');
const http = require('http');

const testUrl = 'https://audio.kingjamesbibleonline.org/mp3/Genesis/Genesis_Chapter_1.mp3';

console.log('Testing Audio URL:', testUrl);

const req = https.get(testUrl, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', res.headers['content-type'], res.headers['content-length']);
  req.destroy();
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});
