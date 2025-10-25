import { fork } from 'node:child_process'

const spawnChildProcess = async (args) => {
  const spawnedProcess = fork('./src/cp/files/script.js', args)
  spawnedProcess.on('message', data => {
    console.log('from message', data)
  })

  process.stdin.pipe(spawnedProcess)
};

// Put your arguments in function call to test this functionality
spawnChildProcess(['customArgument1', 'customArgument2']);
