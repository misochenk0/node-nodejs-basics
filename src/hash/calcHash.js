import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const calculateHash = async () => {
  const filesPath = path.join(process.cwd(), 'src', 'hash', 'files', 'fileToCalculateHashFor.txt')

  const stream  = fs.createReadStream(filesPath)
  const hash = crypto.createHash('sha256')
  stream.on('data', chunk => hash.update(chunk))
  stream.on('end', () => {
    console.log(hash.digest('hex'))
  })
};

await calculateHash();
