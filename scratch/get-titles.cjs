const fs = require('fs');
const t = fs.readFileSync('src/lib/courses/tauhid.ts', 'utf8');
const titles = [];
const lines = t.split('\n');
for (let line of lines) {
  if (line.includes('"title":')) {
    titles.push(line.trim());
  }
}
console.log(titles.join('\n'));
