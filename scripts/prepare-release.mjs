import fs from 'node:fs';

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version || ''))
  throw new Error('Expected a stable semantic version');

for (const filename of ['mod/mod.json', 'package.json']) {
  const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
  data.version = version;
  fs.writeFileSync(filename, JSON.stringify(data, null, 2) + '\n');
}
const lock = JSON.parse(fs.readFileSync('package-lock.json', 'utf8'));
lock.version = version;
lock.packages[''].version = version;
fs.writeFileSync('package-lock.json', JSON.stringify(lock, null, 2) + '\n');
