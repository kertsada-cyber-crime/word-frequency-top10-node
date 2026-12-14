const fs = require('node:fs');

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

let inFile = null;
const names = fs.readdirSync(inDir);
for (let i = 0; i < names.length; i++) {
  if (names[i].endsWith('.in')) { inFile = names[i]; break; }
}
if (inFile === null) process.exit(1);

const buf = fs.readFileSync(inDir + '/' + inFile);
const counts = new Map();
const n = buf.length;
let s = -1;
for (let i = 0; i < n; i++) {
  const c = buf[i];
  if (c >= 97 && c <= 122) {
    if (s < 0) s = i;
  } else if (s >= 0) {
    const w = buf.toString('ascii', s, i);
    const v = counts.get(w);
    counts.set(w, v === undefined ? 1 : v + 1);
    s = -1;
  }
}
if (s >= 0) {
  const w = buf.toString('ascii', s, n);
  const v = counts.get(w);
  counts.set(w, v === undefined ? 1 : v + 1);
}

const entries = Array.from(counts.entries());
entries.sort((a, b) => {
  if (b[1] !== a[1]) return b[1] - a[1];
  if (a[0] < b[0]) return -1;
  if (a[0] > b[0]) return 1;
  return 0;
});

const top = entries.slice(0, 10);
let out = '';
for (let i = 0; i < top.length; i++) out += top[i][0] + ' ' + top[i][1] + '\n';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + '/' + inFile.slice(0, -3) + '.out', out);
