const fs = require('fs');
const files = fs.readdirSync('ref');
console.log('Files in ref matching practice-flow:', files.filter(f => f.includes('practice-flow') || f.includes('quiz')));
