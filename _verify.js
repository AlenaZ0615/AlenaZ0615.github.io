const fs = require('fs');
const dir = 'public/js/interactive-story';
fs.readdirSync(dir).forEach(f => {
  const c = fs.readFileSync(dir+'/'+f, 'utf8');
  const types = c.match(/type:\s*"(\w+)"/g);
  const ids = c.match(/"id":\s*"(\w+-\d+)"/g);
  const unique = [...new Set(types.map(t => t.match(/"(\w+)"/)[1]))];
  console.log(f, '- scenes:', ids.length, '- types:', unique.join(', '));
});
