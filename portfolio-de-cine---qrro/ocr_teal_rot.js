import sharp from 'sharp';
import { createWorker } from 'tesseract.js';
import https from 'https';

const images = [
{ url: 'https://i.ibb.co/hRw7Kkq2/Cartel-protfolio-qrro-2.png', id: '2' },
{ url: 'https://i.ibb.co/rRcY0r0w/Cartel-protfolio-qrro-4.png', id: '4' }
];

async function getBuffer(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      const data = [];
      res.on('data', chunk => data.push(chunk));
      res.on('end', () => resolve(Buffer.concat(data)));
    });
  });
}

async function main() {
  const worker = await createWorker('spa');
  for (const angle of [30, 45, 60, -30, -45, -60]) {
    console.log("ANGLE: ", angle);
    for (const img of images) {
      const buf = await getBuffer(img.url);
      const rot = await sharp(buf).rotate(angle).toBuffer();
      const ret = await worker.recognize(rot);
      console.log(`Image ${img.id}: ${ret.data.text.trim().substring(0, 50).replace(/\n/g, ' ')}`);
    }
  }
  await worker.terminate();
}
main();
