import fs from 'fs';
import path from 'path';

const projectRoot = 'C:\\Users\\riyaa\\.gemini\\antigravity\\scratch\\jalsx-salon';
const publicDir = path.join(projectRoot, 'public');

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied ${entry.name} -> ${destPath}`);
    }
  }
}

// Copy js, css, images to public directory
copyDirRecursive(path.join(projectRoot, 'js'), path.join(publicDir, 'js'));
copyDirRecursive(path.join(projectRoot, 'css'), path.join(publicDir, 'css'));
copyDirRecursive(path.join(projectRoot, 'images'), path.join(publicDir, 'images'));

console.log('All static assets copied to public/ successfully!');
