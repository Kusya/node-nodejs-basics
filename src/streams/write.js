import fs from 'fs';
import path from 'path';

const write = async () => {
  const filePath = path.resolve("./src/streams/files/fileToWrite.txt");
  const writeStream = fs.createWriteStream(filePath);

  process.stdin.pipe(writeStream);
};

await write();
