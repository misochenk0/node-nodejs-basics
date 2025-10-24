import fs from 'node:fs'
import path from 'node:path'

const rename = async () => {  
  const throwError = () => { throw new Error('FS operation failed') }
  try {
    const filesPath = path.join(process.cwd(), 'src', 'fs', 'files', 'wrongFilename.txt');
    const newPath = path.join(process.cwd(), 'src', 'fs', 'files', 'properFilename.md');
    if (!fs.existsSync(filesPath) || fs.existsSync(newPath)) throwError()

    fs.rename(filesPath, newPath, (err) => {
      if (err) throwError()
      else console.log('File renamed successfully');
    })
  } catch (error) {
    console.error(error);
  }
};

await rename();
