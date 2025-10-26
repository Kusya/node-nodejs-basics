import { spawn } from "child_process";

const spawnChildProcess = async (args) => {
  const child = spawn("node", ["./src/cp/files/script.js", ...args], {
    stdio: ["pipe", "pipe", "inherit"],
  });

  child.stdin.pipe(child.stdin);
  child.stdin.write(args.join(' ,'));
  child.stdin.end();
  
  child.stdout.pipe(process.stdout);
};

spawnChildProcess(["someArgument1", "asdf"]);
