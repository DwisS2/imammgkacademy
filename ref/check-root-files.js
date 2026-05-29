const fs = require('fs');
const files = fs.readdirSync('.');
console.log('Root files matching quiz/flow:', files.filter(f => f.includes('quiz') || f.includes('flow') || f.includes('options')));
const refFiles = fs.readdirSync('ref');
console.log('Ref files:', refFiles);
