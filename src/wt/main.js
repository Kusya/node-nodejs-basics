import { Worker } from "node:worker_threads";
import os from "os";

const createWorkerTread = (i) => {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./src/wt/worker.js");
    worker.postMessage(i);
    worker.on("message", (result) =>
      resolve({
        status: "resolved",
        data: result,
      })
    );
    worker.on("error", () =>
      reject({
        status: "error",
        data: null,
      })
    );
    worker.on("exit", () =>
      reject({
        status: "error",
        data: null,
      })
    );
  });
};

const performCalculations = async () => {
  const numCores = os.cpus().length;
  console.log(`Treads count : ${numCores}`);
  let promises = [];
  for (let i = 0; i < numCores; i++) {
    const numToCount = 10 + i;
    promises.push(createWorkerTread(numToCount));
  }

  const result = await Promise.all(promises);
  console.log("results: ", result);
};

await performCalculations();
