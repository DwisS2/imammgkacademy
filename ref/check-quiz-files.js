const fs = require('fs');
const files = fs.readdirSync('ref');
console.log('All files in ref:', files.filter(f => f.includes('quiz') || f.includes('selected') || f.includes('options') || f.includes('practice-test')));
