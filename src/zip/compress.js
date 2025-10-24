import zlib from 'node:zlib'
import path from 'node:path'
import fs from 'node:fs'

const compress = async () => {
  const filePath = path.join(process.cwd(), 'src', 'zip', 'files', 'fileToCompress.txt')
  const archivePath = path.join(process.cwd(), 'src', 'zip', 'files', 'archive.gz')
  
  const readStream = fs.createReadStream(filePath);
  const writeStream = fs.createWriteStream(archivePath);
  const gzip = zlib.createGzip();
  readStream.pipe(gzip).pipe(writeStream)
};

await compress();
