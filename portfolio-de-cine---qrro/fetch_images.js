import https from 'https';

const urls = [
  "https://ibb.co/nMzmcndR",
  "https://ibb.co/WWjxcQTB",
  "https://ibb.co/HT6JJrFB",
  "https://ibb.co/G4typSp5",
  "https://ibb.co/gMtJHhNh",
  "https://ibb.co/YBzkWbzS",
  "https://ibb.co/0jZVwgY8",
  "https://ibb.co/5X07nhLd",
  "https://ibb.co/B5zqXFbk",
  "https://ibb.co/Fk2F28FG",
  "https://ibb.co/V0bHbd0c",
  "https://ibb.co/1GBvMZ8W",
  "https://ibb.co/BKLbj7Qf",
  "https://ibb.co/zVJM1jKj"
];

async function fetchOne(u) {
  return new Promise((resolve) => {
    https.get(u, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const matches = [...data.matchAll(/https:\/\/i\.ibb\.co\/[^"']+\.png/g)];
        resolve({
          url: u,
          matches: [...new Set(matches.map(m => m[0]))]
        });
      });
    });
  });
}

async function main() {
  const finalLinks = [];
  for (const u of urls) {
    const res = await fetchOne(u);
    // Usually the full image path on imageBB looks like "https://i.ibb.co/ABC/image.png" instead of the thumbnail link
    console.log(res);
  }
}
main();
