import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const PUBLIC_DIR = path.resolve('public');

async function getPngFiles(dir, filesList = []) {
  const files = await fs.promises.readdir(dir, { withFileTypes: true });
  for (const file of files) {
    const resPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      await getPngFiles(resPath, filesList);
    } else if (file.isFile() && path.extname(file.name).toLowerCase() === '.png') {
      filesList.push(resPath);
    }
  }
  return filesList;
}

async function convertPngToWebp() {
  console.log(`Scanning public folder: ${PUBLIC_DIR}...`);
  try {
    const pngFiles = await getPngFiles(PUBLIC_DIR);
    console.log(`Found ${pngFiles.length} PNG file(s) to convert.`);

    for (const filePath of pngFiles) {
      const ext = path.extname(filePath);
      const dir = path.dirname(filePath);
      const baseName = path.basename(filePath, ext);
      const webpPath = path.join(dir, `${baseName}.webp`);

      console.log(`Converting: ${filePath} -> ${webpPath}...`);
      
      // Perform conversion using sharp
      await sharp(filePath)
        .webp({ quality: 85 })
        .toFile(webpPath);
      
      console.log(`Successfully converted. Deleting original PNG: ${filePath}...`);
      await fs.promises.unlink(filePath);
    }

    console.log('Conversion complete!');
  } catch (error) {
    console.error('Error during image conversion:', error);
    process.exit(1);
  }
}

convertPngToWebp();
