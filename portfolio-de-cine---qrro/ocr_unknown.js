import sharp from 'sharp';
import { createWorker } from 'tesseract.js';
import https from 'https';

const images = [
{ url: 'https://i.ibb.co/GQyhhVxn/Cartel-protfolio-qrro-3.png', id: '3' },
{ url: 'https://i.ibb.co/9mDMVHWJ/Cartel-protfolio-qrro-8.png', id: '8' },
{ url: 'https://i.ibb.co/nM4gBrzJ/Cartel-protfolio-qrro-12.png', id: '12' },
{ url: 'https://i.ibb.co/VYm1drXr/Cartel-protfolio-qrro.png', id: '14' }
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
  for (const img of images) {
    const buf = await getBuffer(img.url);
    // Let's do a few simple manipulations for OCR
    const manipulations = [
      sharp(buf).toBuffer(),
      sharp(buf).normalize().grayscale().toBuffer(),
      sharp(buf).threshold(100).toBuffer(),
      sharp(buf).threshold(150).toBuffer()
    ];
    for (let i = 0; i < manipulations.length; i++) {
        const m = await manipulations[i];
        const ret = await worker.recognize(m);
        console.log(`Image ${img.id} manip ${i}: ${ret.data.text.trim().substring(0, 150).replace(/\n/g, ' ')}`);
    }
  }
  await worker.terminate();
}
main();
