import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compareLiveFirst, isLiveStatus } from '../src/data/projectStatus.ts';

const manifest = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'));
test('all 16 projects are retained; live deployments precede demos', () => {
  const ordered = [...manifest.projects].sort(compareLiveFirst);
  assert.equal(ordered.length, 16);
  assert.equal(new Set(ordered.map((p) => p.id)).size, 16);
  assert.equal(ordered.filter((p) => isLiveStatus(p.status)).length, 9);
  assert.ok(ordered.slice(0, 9).every((p) => isLiveStatus(p.status)));
  assert.ok(ordered.slice(9).every((p) => !isLiveStatus(p.status)));
  assert.equal(ordered[0].id, 'python-mama');
  assert.ok(ordered.slice(0, 9).some((p) => p.id === 'skilltrix'));
  assert.ok(ordered.slice(0, 9).some((p) => p.id === 'url-shortener'));
  assert.equal(ordered.find((p) => p.id === 'pipeline-os').status, 'Read-only demo');
  assert.deepEqual(ordered.map((p) => p.order), Array.from({ length: 16 }, (_, i) => i + 1));
});
test('read-only demos and live prototypes never imply a completed live service', () => {
  for (const status of ['Read-only demo', 'Live prototype', 'Local editor preview', 'Hackathon demo', 'Assessment demo', 'Interactive prototype']) {
    assert.equal(isLiveStatus(status), false, status);
  }
  for (const status of ['Live', 'Live platform', 'Live storefront', 'Live dashboard', 'Live website', ' LIVE SERVICE ']) {
    assert.equal(isLiveStatus(status), true, status);
  }
});
test('live sorting remains correct even when the most recently added project has a high curated order', () => {
  const items = [{status:'Read-only demo', order:1}, {status:'Live', order:99}, {status:'Live website', order:50}].sort(compareLiveFirst);
  assert.deepEqual(items.map((p) => p.order), [50,99,1]);
});
