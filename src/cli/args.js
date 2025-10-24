const parseArgs = () => {
  const args = process.argv.slice(2); // skip "node" and script path
  const result = args.reduce((prevVal, currentVal, index) => {
    if (currentVal.startsWith('--')) {
      const variable = `${currentVal.replace('--', '')} is ${args[index + 1]}`
      return prevVal ? `${prevVal}, ${variable}` : variable
    }
    return prevVal
  }, '');
  console.log(result)
};

parseArgs();
