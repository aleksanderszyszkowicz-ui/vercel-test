import fs from 'fs';
import path from 'path';

// Check various potential locations
const locations = [
  '/vercel/share/v0-project/public/images/logo-original.png',
  '/home/user/public/images/logo-original.png',
  './public/images/logo-original.png',
  '../public/images/logo-original.png',
];

console.log('CWD:', process.cwd());

for (const loc of locations) {
  const resolved = path.resolve(loc);
  console.log(`${resolved}: ${fs.existsSync(resolved) ? 'EXISTS' : 'NOT FOUND'}`);
}

// List what's in the current directory
console.log('\nFiles in CWD:', fs.readdirSync(process.cwd()).join(', '));

// Try to find public folder
const publicPath = path.join(process.cwd(), 'public');
if (fs.existsSync(publicPath)) {
  console.log('Files in public:', fs.readdirSync(publicPath).join(', '));
  const imagesPath = path.join(publicPath, 'images');
  if (fs.existsSync(imagesPath)) {
    console.log('Files in public/images:', fs.readdirSync(imagesPath).join(', '));
  }
}
