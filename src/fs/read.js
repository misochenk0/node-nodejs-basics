import fs from 'node:fs'
import path from 'node:path'

const read = async () => {
  const throwError = () => { throw new Error('FS operation failed') }
  try {
    const filesPath = path.join(process.cwd(), 'src', 'fs', 'files', 'fileToRead.txt')
    if (!fs.existsSync(filesPath)) throwError()

    fs.readFile(filesPath, 'utf8', (err, data) => {
      if (err) throwError()
      else console.log(data)
    })
  } catch (error) {
    console.error(error)
  }
};

await read();
