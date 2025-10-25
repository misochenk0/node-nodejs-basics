import { Worker } from 'node:worker_threads'
import os from 'node:os'

const performCalculations = async () => {
  // Write your code here
  let initial_number = 10
  let results = []

  const createWorker = (number, index) => {
    return new Promise((resolve, reject) => {
      const wt  = new Worker('./src/wt/worker.js', { workerData: number })
      wt.on('message', data => {
        results.push({
          data,
          index,
        })
        resolve()
      })
      wt.on('error', data => {
        results.push({ index })
        resolve()
      })
    })
  }
  const workers = os.cpus().map((cpu, index) => createWorker(initial_number++, index))
  await Promise.all(workers)
  results = results.sort((a, b) => a.index - b.index).map(result => ({
    status: result.data ? 'resolved' : 'error',
    data: result.data || null,
  }))
  console.log(results) 
};

await performCalculations();
