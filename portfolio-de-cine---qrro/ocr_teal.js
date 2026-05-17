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
  const worker = await createWorker('eng');
  for (const img of images) {
    const buf = await getBuffer(img.url);
    const bwBuf = await sharp(buf)
      .threshold(200) // Keep only very white text
      .toBuffer();
    
    // Maybe save to local to verify if needed, but it's ok we just pass buffer to tesseract
    const ret = await worker.recognize(bwBuf);
    console.log(`Image ${img.id}: ${ret.data.text.trim()}`);
  }
  await worker.terminate();
}
main();
