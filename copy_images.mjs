import fs from 'fs';
import path from 'path';

const srcDir = 'C:\\Users\\riyaa\\.gemini\\antigravity\\brain\\68a1b2ca-516b-496c-b096-68d5543f5995';
const destDir = 'C:\\Users\\riyaa\\.gemini\\antigravity\\scratch\\jalsx-salon\\images';

const mapping = {
  'media__1784888995592.png': 'ghibli_waxing.png',
  'media__1784888991881.png': 'ghibli_threading.png',
  'media__1784888990826.png': 'ghibli_mani_pedi.png',
  'media__1784888994089.png': 'ghibli_hair_styling.png',
  'media__1784888993030.png': 'ghibli_makeup.png'
};

for (const [srcFile, destFile] of Object.entries(mapping)) {
  const srcPath = path.join(srcDir, srcFile);
  const destPath = path.join(destDir, destFile);
  fs.copyFileSync(srcPath, destPath);
  console.log(`Successfully copied ${srcFile} -> ${destFile}`);
}
