import fs from 'fs';
import zlib from 'zlib';
import path from 'path';
const decompress = async () => {
  const inputPath = path.resolve('./files/archive.gz');
  const outputPath = path.resolve('./fileToCompress.txt');

  const readStream = fs.createReadStream(inputPath);
  const writeStream = fs.createWriteStream(outputPath);
  const unzipStream = zlib.createGunzip();

  readStream
    .pipe(unzipStream)
    .pipe(writeStream)
    .on('finish', () => {
      console.log('File successfully decompressed into fileToCompress.txt');
    });
};

await decompress();
