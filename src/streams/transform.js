import stream from 'node:stream'

const transform = async () => {
  console.log('Write something in terminal, to close press CTRL + D (macOs)')

  const reverseTransform = new stream.Transform({
    transform(chunk, encoding, callback) {
      callback(null, chunk.toString().split('').reverse().join(''));
    }
  });

  process.stdin.pipe(reverseTransform).pipe(process.stdout);

};

await transform();
