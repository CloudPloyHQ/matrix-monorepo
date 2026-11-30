const fs = require('fs');
const beat = () => { fs.appendFileSync('/data/worker.txt', 'worker ' + new Date().toISOString() + '\n'); console.log('worker beat'); };
beat();
setInterval(beat, 15000);
