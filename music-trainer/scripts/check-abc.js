/* Parses every ABC snippet in the lessons and reports abcjs warnings (bad bar lengths etc). */
const fs = require('fs'), path = require('path'), abcjs = require('abcjs');
global.MT = { modules: [], registerModule(m) { this.modules.push(m); } };
const dir = path.join(__dirname, '..', 'js', 'lessons');
fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().forEach(f => require(path.join(dir, f)));
let problems = 0;
MT.modules.forEach(m => m.lessons.forEach(l => l.blocks.forEach((b, i) => {
  if (!b.abc) return;
  const tune = abcjs.parseOnly(b.abc)[0];
  const w = tune.warnings || [];
  const name = (b.id || (l.id + ' figure ' + i));
  if (w.length) { problems++; console.log('== ' + name); w.forEach(x => console.log('   ' + String(x).replace(/<[^>]+>/g, ''))); }
  else console.log('ok ' + name + ' (' + tune.lines.length + ' lines)');
})));
console.log(problems ? problems + ' snippets with warnings' : 'all snippets clean');
