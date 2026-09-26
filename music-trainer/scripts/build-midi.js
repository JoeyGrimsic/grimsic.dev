#!/usr/bin/env node
/* Regenerates midi/*.mid from every listening excerpt in js/lessons/.
   Usage: node scripts/build-midi.js
   The site also builds MIDI files on demand in the browser ("Download MIDI"); this script
   simply ships the same files in the repository for people who want them without opening the site. */
'use strict';
const fs = require('fs');
const path = require('path');
const abcjs = require('abcjs');

global.MT = { modules: [], registerModule(m) { this.modules.push(m); return m; } };
const lessonsDir = path.join(__dirname, '..', 'js', 'lessons');
fs.readdirSync(lessonsDir).filter(f => f.endsWith('.js')).sort().forEach(f => require(path.join(lessonsDir, f)));

const outDir = path.join(__dirname, '..', 'midi');
fs.mkdirSync(outDir, { recursive: true });

const index = [];
let count = 0;
MT.modules.forEach((mod, mi) => {
  mod.lessons.forEach((lesson, li) => {
    lesson.blocks.forEach(block => {
      if (block.type !== 'excerpt') return;
      const result = abcjs.synth.getMidiFile(block.abc, { midiOutputType: 'binary', chordsOff: true });
      const bytes = Array.isArray(result) && !(result instanceof Uint8Array) ? result[0] : result;
      const file = block.id + '.mid';
      fs.writeFileSync(path.join(outDir, file), Buffer.from(bytes));
      index.push({ file, title: block.title, composer: block.composer, work: block.work, lesson: `${mi + 1}.${li + 1} ${lesson.title}` });
      count++;
    });
  });
});

const readme = ['# MIDI excerpts', '', 'Standard MIDI files generated from the lesson transcriptions (ABC notation in `js/lessons/`).', 'Regenerate with `node scripts/build-midi.js`.', '', '| File | Piece | Composer | Lesson |', '|---|---|---|---|']
  .concat(index.map(i => `| \`${i.file}\` | ${i.title} — ${i.work.replace(/<[^>]+>/g, '')} | ${i.composer} | ${i.lesson} |`))
  .join('\n') + '\n';
fs.writeFileSync(path.join(outDir, 'README.md'), readme);
console.log(`Wrote ${count} MIDI files to ${outDir}`);
