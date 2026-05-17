import sharp from 'sharp';
import { createWorker } from 'tesseract.js';
import https from 'https';

const images = [
{ url: 'https://i.ibb.co/Wvg5yP8s/Cartel-protfolio-qrro-1.png', id: '1' },
{ url: 'https://i.ibb.co/GQyhhVxn/Cartel-protfolio-qrro-3.png', id: '3' },
{ url: 'https://i.ibb.co/fYrHBLfL/Cartel-protfolio-qrro-5.png', id: '5' },
{ url: 'https://i.ibb.co/5hN892N3/Cartel-protfolio-qrro-6.png', id: '6' },
{ url: 'https://i.ibb.co/9923MFyz/Cartel-protfolio-qrro-7.png', id: '7' },
{ url: 'https://i.ibb.co/9mDMVHWJ/Cartel-protfolio-qrro-8.png', id: '8' },
{ url: 'https://i.ibb.co/tTm87FgR/Cartel-protfolio-qrro-9.png', id: '9' },
{ url: 'https://i.ibb.co/Xf6y69fr/Cartel-protfolio-qrro-11.png', id: '11' },
{ url: 'https://i.ibb.co/nM4gBrzJ/Cartel-protfolio-qrro-12.png', id: '12' },
{ url: 'https://i.ibb.co/Kz6d7Qf5/Cartel-protfolio-qrro-13.png', id: '13' },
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
    const brightBuf = await sharp(buf).normalize().grayscale().toBuffer();
    const ret = await worker.recognize(brightBuf);
    console.log(`Image ${img.id}: ${ret.data.text.trim().substring(0, 200).replace(/\n/g, ' ')}`);
  }
  await worker.terminate();
}
main();
