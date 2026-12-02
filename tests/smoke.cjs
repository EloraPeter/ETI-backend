const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const files = [];

function collectJavaScript(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (['node_modules', '.git', 'tests', 'uploads'].includes(entry.name)) continue;
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) collectJavaScript(target);
    else if (entry.isFile() && entry.name.endsWith('.js')) files.push(target);
  }
}

collectJavaScript(root);
assert.ok(files.length >= 20, 'expected to check the API and its route handlers');
for (const file of files) {
  assert.doesNotThrow(
    () => new vm.Script(fs.readFileSync(file, 'utf8'), { filename: file }),
    `${path.relative(root, file)} has a syntax error`
  );
}

const envExample = fs.readFileSync(path.join(root, '.env.example'), 'utf8');
for (const line of envExample.split(/\r?\n/)) {
  if (!line || line.startsWith('#')) continue;
  assert.match(line, /^[A-Z0-9_]+(?:=\d*)?$/, 'environment template must not contain credential values');
}
assert.ok(!fs.existsSync(path.join(root, 'google oauth.json')), 'tracked OAuth client JSON must stay removed');

console.log(`ETI Backend checks passed (${files.length} JavaScript files checked).`);
