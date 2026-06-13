const fs = require('fs');

const sources = [
  'C:/Users/bielv/Downloads/WhatsApp Image 2026-06-13 at 15.14.01.jpeg',
  'C:/Users/bielv/Downloads/WhatsApp Image 2026-06-13 at 15.14.00.jpeg',
  'C:/Users/bielv/Downloads/WhatsApp Image 2026-06-13 at 15.13.59.jpeg',
  'C:/Users/bielv/Downloads/WhatsApp Image 2026-06-13 at 15.13.58.jpeg',
  'C:/Users/bielv/Downloads/WhatsApp Image 2026-06-13 at 15.14.02 (2).jpeg',
  'C:/Users/bielv/Downloads/WhatsApp Image 2026-06-13 at 15.14.02 (1).jpeg',
  'C:/Users/bielv/Downloads/WhatsApp Image 2026-06-13 at 15.14.02.jpeg',
  'C:/Users/bielv/Downloads/WhatsApp Image 2026-06-13 at 15.14.01 (2).jpeg'
];

const dests = ['img/foto1.jpg','img/foto2.jpg','img/foto3.jpg','img/foto4.jpg','img/foto5.jpg','img/foto6.jpg','img/foto7.jpg','img/foto8.jpg'];

for (let i = 0; i < sources.length; i++) {
  fs.copyFileSync(sources[i], dests[i]);
  console.log(`Copied ${sources[i]} -> ${dests[i]}`);
}
