import fs from 'fs';
import zlib from 'zlib';
import path from 'path';

const compress = async () => {
 const inputPath = path.resolve('./src/zip/files/fileToCompress.txt');
  const outputPath = path.resolve('./src/zip/files/archive.gz');

  const readStream = fs.createReadStream(inputPath);
  const writeStream = fs.createWriteStream(outputPath);
  const gzipStream = zlib.createGzip();

  readStream
    .pipe(gzipStream)
    .pipe(writeStream)
    .on('finish', () => {
      console.log('File successfully compressed into archive.gz');
    });
};

await compress();
