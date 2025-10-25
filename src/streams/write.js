import fs from 'node:fs'
import path from 'node:path'

const write = async () => {
  const filePath = path.join(process.cwd(), 'src', 'streams', 'files', 'fileToWrite.txt')
  console.log('Write something in terminal, to close press CTRL + D (macOs)')
  const stream = fs.createWriteStream(filePath);
  process.stdin.pipe(stream);
  stream.on('error', () => console.error('FS operation failed'))
  stream.on('finish', () => console.log('end'))
};

await write();
