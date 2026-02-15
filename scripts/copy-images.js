const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '..', 'crystal_author_site_images');
const destDir = path.join(__dirname, '..', 'public', 'images');

const images = [
  'duskwalker_cover.jpeg',
  'hearts_of_the_fallen_cover.jpg',
  'hero_pic.jpg',
  'quest_cover_1.jpg',
  'quest_cover_2.jpg',
  'quest_cover_3.jpg',
  'quest_cover_4.jpg',
  'quest_cover_5.jpg',
];

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

images.forEach((filename) => {
  const src = path.join(sourceDir, filename);
  const dest = path.join(destDir, filename);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied ${filename}`);
  } else {
    console.warn(`Missing: ${filename}`);
  }
});
