import fs from 'node:fs'
import path from 'node:path'

const copy = async () => {
  const throwError = () => { throw new Error('FS operation failed') }
  
  try {
    const filesPath = path.join(process.cwd(), 'src', 'fs', 'files');
    const copyPath = path.join(process.cwd(), 'src', 'fs', 'files_copy');
    if (!fs.existsSync(filesPath) || fs.existsSync(copyPath)) throwError()
  
    fs.cp(filesPath, copyPath, { recursive: true }, (err) => {
      if (err) throwError()
      else console.log('Folder copied successfully');
    })
  } catch (error) {
    console.error(error);
  }  
};

await copy();
