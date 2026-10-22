// Source contract checks for the shipped files. Webflow can inline the script,
// and inside an inline <script> the HTML parser still reacts to `</script`
// (closes the element early) and to `<!--` + `<script` (the double-escaped
// state, which swallows the real closing tag). Keep the source free of all three.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const js = readFileSync(new URL('../ccc-tables.js', import.meta.url), 'utf8');

for (const seq of ['</script', '<script', '<!--']) {
  test(`source: ccc-tables.js never contains a literal ${seq}`, () => {
    assert.ok(!js.toLowerCase().includes(seq), `found ${seq} — document it in README.md instead`);
  });
}
