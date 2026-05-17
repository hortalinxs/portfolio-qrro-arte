import https from 'https';
import sharp from 'sharp';

const urls = [
'https://i.ibb.co/Wvg5yP8s/Cartel-protfolio-qrro-1.png',
'https://i.ibb.co/jkgfMW0H/Cartel-protfolio-qrro-1.png',
'https://i.ibb.co/nMzmcndR/Cartel-protfolio-qrro-1.png'
];

async function getBuffer(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) { return resolve(null); }
      const data = [];
      res.on('data', chunk => data.push(chunk));
      res.on('end', () => resolve(Buffer.concat(data)));
    }).on('error', reject);
  });
}

async function main() {
  for (const url of urls) {
    const buf = await getBuffer(url);
    if (!buf) { console.log(url, 'FAILED'); continue; }
    const m = await sharp(buf).metadata();
    console.log(url, m.width, m.height);
  }
}
main();
