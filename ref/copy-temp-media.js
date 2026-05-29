const fs = require('fs');
const path = require('path');

const tempDir = 'C:\\Users\\ADVAN\\.gemini\\antigravity-ide\\brain\\0e226bce-daea-4e8d-97eb-44eaf5ce1812\\.tempmediaStorage';
const destDir = 'D:\\Projects\\kursus_jepang\\ref\\tempmedia';

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

if (fs.existsSync(tempDir)) {
  const files = fs.readdirSync(tempDir);
  console.log(`Found ${files.length} files in temp directory`);
  
  files.forEach(file => {
    const srcPath = path.join(tempDir, file);
    const destPath = path.join(destDir, file);
    const stat = fs.statSync(srcPath);
    console.log(`- File: ${file}, Size: ${stat.size} bytes, Modified: ${stat.mtime}`);
    fs.copyFileSync(srcPath, destPath);
  });
  console.log('Successfully copied all files!');
} else {
  console.log('Temp directory does not exist:', tempDir);
}
