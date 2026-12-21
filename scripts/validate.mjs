import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const mod = JSON.parse(fs.readFileSync('mod/mod.json', 'utf8'));
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert.equal(mod.name, 'local-autoscout');
assert.equal(mod.version, pkg.version);
assert.deepEqual(mod.dependencies, ['0ad=0.28.0']);
for (const key of ['label', 'description', 'url'])
  assert.ok(typeof mod[key] === 'string' && mod[key].length, `Missing mod field: ${key}`);

function inspect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === '__pycache__') continue;
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) inspect(filename);
    else {
      assert.ok(!fs.readFileSync(filename, 'utf8').includes('\u2014'), `Unexpected em dash: ${filename}`);
      if (/\.(?:js|cjs|mjs)$/.test(filename))
        execFileSync(process.execPath, ['--check', filename], { stdio: 'inherit' });
    }
  }
}
for (const directory of ['mod', 'tests', 'scripts', 'updater']) inspect(directory);
assert.ok(fs.readFileSync('LICENSE', 'utf8').startsWith('MIT License'));
console.log('Mod metadata, JavaScript syntax, and package versions are valid.');

execFileSync('python3', ['scripts/translations.py'], { stdio: 'inherit' });

execFileSync('python3', ['scripts/presentation.py', '--check'], { stdio: 'inherit' });
