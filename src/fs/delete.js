import fs from 'node:fs'
import path from 'node:path'

const remove = async () => {
  const throwError = () => { throw new Error('FS operation failed') }
  try {
    const filesPath = path.join(process.cwd(), 'src', 'fs', 'files', 'fileToRemove.txt');
    if (!fs.existsSync(filesPath)) throwError()

    fs.unlink(filesPath, (err) => {
      if (err) throwError()
      else console.log('File deleted successfully');
    })
  } catch (error) {
    console.error(error);
  }
};

await remove();
