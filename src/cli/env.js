const parseEnv = () => {
  const variables = []
  Object.keys(process.env).forEach(key => {
    if (key.startsWith('RSS_')) variables.push(`${key}=${process.env[key]}`)
  })
  console.log(variables.join('; '))
};

parseEnv();
