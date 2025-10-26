import fs from "fs";
import path from "path";

const read = async () => {
  const filePath = path.resolve("./files/fileToRead.txt");
  const readStream = fs.createReadStream(filePath, { encoding: "utf8" });

  readStream.pipe(process.stdout);
};

await read();
