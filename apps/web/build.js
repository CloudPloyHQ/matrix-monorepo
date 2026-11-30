require('fs').writeFileSync(__dirname + '/built.txt', (process.argv[2] || 'default') + ' ' + new Date().toISOString() + '\n');
