import fs from "fs";
import path from "path";

const read = async () => {
  const filePath = path.resolve("./src/streams/files/fileToRead.txt");
  const readStream = fs.createReadStream(filePath, { encoding: "utf8" });
  readStream.on("data", (chunk) => {
    console.log("fileToRead.txt content:", chunk.toString());
  });
};

await read();
