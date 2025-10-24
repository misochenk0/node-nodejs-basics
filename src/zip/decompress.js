import zlib from 'node:zlib'
import path from 'node:path'
import fs from 'node:fs'

const decompress = async () => {
  const archivePath = path.join(process.cwd(), 'src', 'zip', 'files', 'archive.gz')
  const filePath = path.join(process.cwd(), 'src', 'zip', 'files', 'fileToCompress1.txt')
  
  const readStream = fs.createReadStream(archivePath);
  const writeStream = fs.createWriteStream(filePath);
  const unzip = zlib.createGunzip();
  readStream.pipe(unzip).pipe(writeStream)
};

await decompress();
