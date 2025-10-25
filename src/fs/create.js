import fs from 'node:fs'
import path from 'node:path'

const throwError = () => { throw new Error('FS operation failed') }

const create = async () => {
  try {
    const filePath = path.join(process.cwd(), 'src', 'fs', 'files', 'fresh.txt');
    const is_exists = fs.existsSync(filePath)
    if (is_exists) throwError()
    fs.writeFile(filePath, 'I am fresh and young', (err) => {
      if (err) throwError()
      else console.log('File created successfully');
    });  
  } catch (error) {
    console.error(error);
  }
};

await create();
