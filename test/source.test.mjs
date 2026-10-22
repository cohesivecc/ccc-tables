// Source contract checks for the shipped files. Webflow inlines/previews the
// script in ways where a literal `</script` (even inside a comment) closes the
// host <script> element early and dumps the rest of the file onto the page.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('source: ccc-tables.js never contains a literal </script', () => {
  const js = readFileSync(new URL('../ccc-tables.js', import.meta.url), 'utf8');
  assert.doesNotMatch(js, /<\/script/i, 'escape it as <\\/script>');
});
