const parseArgs = () => {
  console.log("Command line arguments:");
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] && args[i].startsWith("--")) {
      console.log(`${args[i]} is ${args[i + 1]}`);
      i++;
    } else {
      console.log(`${args[i]}`);
    }
  }
};

parseArgs();
