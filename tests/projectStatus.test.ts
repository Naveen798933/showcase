import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compareLiveFirst, isLiveStatus } from '../src/data/projectStatus.ts';

const manifest = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'));
test('all 18 projects are retained; live deployments precede demos', () => {
  const ordered = [...manifest.projects].sort(compareLiveFirst);
  assert.equal(ordered.length, 18);
  assert.equal(new Set(ordered.map((p) => p.id)).size, 18);
  assert.equal(ordered.filter((p) => isLiveStatus(p.status)).length, 13);
  assert.ok(ordered.slice(0, 13).every((p) => isLiveStatus(p.status)));
  assert.ok(ordered.slice(13).every((p) => !isLiveStatus(p.status)));
  assert.deepEqual(ordered.slice(0, 3).map(p => p.id), ['python-mama', 'synapse-virtual-company', 'pipeline-os']);
  assert.ok(ordered.slice(0, 13).some((p) => p.id === 'skilltrix'));
  assert.ok(ordered.slice(0, 13).some((p) => p.id === 'url-shortener'));
  assert.ok(ordered.slice(0, 13).some((p) => p.id === 'naveen-kota-web-studio'));
  assert.equal(ordered.find((p) => p.id === 'pipeline-os').status, 'Live platform');
  const synapse = ordered.find((p) => p.id === 'synapse-virtual-company');
  assert.equal(synapse.status, 'Live beta');
  assert.match(synapse.scopeNote, /Full live AI code generation.*pending/);
  assert.ok(ordered.slice(0, 13).some((p) => p.id === 'synapse-virtual-company'));
  assert.deepEqual([...ordered.map((p) => p.order)].sort((a,b)=>a-b), Array.from({ length: 18 }, (_, i) => i + 1));
});
test('read-only demos and live prototypes never imply a completed live service', () => {
  for (const status of ['Read-only demo', 'Live prototype', 'Local editor preview', 'Hackathon demo', 'Assessment demo', 'Interactive prototype']) {
    assert.equal(isLiveStatus(status), false, status);
  }
  for (const status of ['Live', 'Live platform', 'Live storefront', 'Live dashboard', 'Live website', ' LIVE SERVICE ', 'Live beta']) {
    assert.equal(isLiveStatus(status), true, status);
  }
});
test('live sorting remains correct even when the most recently added project has a high curated order', () => {
  const items = [{status:'Read-only demo', order:1}, {status:'Live', order:99}, {status:'Live website', order:50}].sort(compareLiveFirst);
  assert.deepEqual(items.map((p) => p.order), [50,99,1]);
});

test('local prototype has no fabricated links or screenshots; new captures are real JPEGs', () => {
  const job = manifest.projects.find(p => p.id === 'jobpilot-ai');
  assert.equal(job.liveUrl, '');
  assert.equal(job.repoUrl, '');
  assert.equal(job.image, '');
  assert.equal(isLiveStatus(job.status), false);
  assert.equal(manifest.projectCount, manifest.projects.length);
  assert.equal(manifest.featuredCount, manifest.projects.filter(p => p.featured).length);
  for (const id of ['python-mama', 'synapse-virtual-company', 'skilltrix']) {
    const project = manifest.projects.find(p => p.id === id);
    assert.ok(project.gallery.length > 1);
    assert.equal(project.image, project.gallery[0].src);
    for (const shot of project.gallery) {
      const image = readFileSync(new URL('../public/' + shot.src, import.meta.url));
      assert.equal(image.subarray(0, 3).toString('hex'), 'ffd8ff');
    }
  }
});
