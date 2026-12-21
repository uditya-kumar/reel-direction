import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('./hits.mjs', import.meta.url));
for (const [name, ranges, expected] of [
  ['legacy', [], null],
  ['required', [], /missing scene markers/],
  ['nonconsecutive IDs', ['S01 H01-H01', 'S02 H03-H04'], null],
  ['gap', ['S01 H01-H01', 'S02 H04-H04'], /scene gap/],
  ['overlap', ['S01 H01-H03', 'S02 H03-H04'], /overlap/],
  ['reversed', ['S01 H04-H01'], /reversed/],
  ['unknown', ['S01 H01-H05'], /unknown scene endpoint/],
  ['duplicate', ['S01 H01-H01', 'S01 H03-H04'], /duplicate scene/],
  ['tail', ['S01 H01-H03'], /unassigned/],
  ['syntax', ['S1 H01'], /invalid scene marker/],
]) {
  test(name, t => {
    const dir = mkdtempSync(join(tmpdir(), 'scene-test-'));
    t.after(() => rmSync(dir, {recursive: true, force: true}));
    writeFileSync(join(dir, 'direction.md'), ['```hits', ...ranges.map(r => '# scene ' + r),
      'H01 | 0 | — | 4 | input | turn | 6 f', 'H03 | 2 | — | 5 | result | turn | 6 f',
      'H04 | 3 | — | 2 | result | hold | 6 f', '```'].join('\n'));
    const result = spawnSync(process.execPath, [cli, dir, ...(name === 'legacy' ? [] : ['--require-scenes'])], {encoding: 'utf8'});
    assert.equal(result.status, expected ? 1 : 0, result.stdout + result.stderr);
    if (expected) assert.match(result.stdout, expected);
  });
}
