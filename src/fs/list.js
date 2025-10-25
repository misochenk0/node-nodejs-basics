import fs from 'node:fs'
import path from 'node:path'


const list = async () => {
  const throwError = () => { throw new Error('FS operation failed') }
  try {
    const filesPath = path.join(process.cwd(), 'src', 'fs', 'files')
    if (!fs.existsSync(filesPath)) throwError()

    fs.readdir(filesPath, (err, files) => {
      if (err) throwError()
      else {
        files.forEach(file => {
          console.log(file)
        })
      }
    })
  } catch (error) {
    console.error(error)
  }
};

await list();
