import fs from 'fs';
import path from 'path';

const srcFile = 'C:\\Users\\riyaa\\.gemini\\antigravity\\brain\\68a1b2ca-516b-496c-b096-68d5543f5995\\media__1785051009470.png';
const destPng = 'C:\\Users\\riyaa\\.gemini\\antigravity\\scratch\\jalsx-salon\\images\\hero_banner.png';
const destJpg = 'C:\\Users\\riyaa\\.gemini\\antigravity\\scratch\\jalsx-salon\\images\\hero_banner.jpg';

fs.copyFileSync(srcFile, destPng);
fs.copyFileSync(srcFile, destJpg);
console.log('Successfully copied new hero picture to images/hero_banner.png and images/hero_banner.jpg');
