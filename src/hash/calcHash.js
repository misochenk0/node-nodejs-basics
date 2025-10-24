import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const calculateHash = async () => {
  const filesPath = path.join(process.cwd(), 'src', 'hash', 'files', 'fileToCalculateHashFor.txt')
  fs.readFile(filesPath, 'utf8', (err, data) => {
    if (err) return console.error('FS operation failed')
    const hash = crypto.createHash('sha256').update(data).digest('hex')
    console.log(hash)
  })
};

await calculateHash();
