import sharp from 'file:///C:/Users/vccsh/AppData/Local/npm-cache/_npx/0dac09a90350473a/node_modules/sharp/lib/index.js';
import { mkdirSync } from 'fs';

mkdirSync('./public/assets/preview', { recursive: true });

const jobs = [
  ['public/logo.svg', 'public/assets/preview/logo.png', 1360, 320],
  ['public/logo-mark.svg', 'public/assets/preview/logo-mark.png', 400, 400],
  ['public/favicon.svg', 'public/assets/preview/favicon.png', 256, 256],
  ['public/og-image.svg', 'public/assets/preview/og-image.png', 1200, 630],
];

for (const [src, out, w, h] of jobs) {
  await sharp(src, { density: 300 })
    .resize(w, h, { fit: 'contain', background: '#F7F4EF' })
    .png()
    .toFile(out);
  console.log('rendered', out);
}
