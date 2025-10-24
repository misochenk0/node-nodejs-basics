import fs from 'node:fs'
import path from 'node:path'

const read = async () => {
  const filesPath = path.join(process.cwd(), 'src', 'streams', 'files', 'fileToRead.txt')
  const stream = fs.createReadStream(filesPath)

  stream.pipe(process.stdout);
  stream.on('error', () => console.error('FS operation failed'));
  stream.on('end', () => console.log(''));
};

await read();
