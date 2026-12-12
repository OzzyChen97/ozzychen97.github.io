const { test } = require('node:test');
const assert = require('node:assert/strict');
const { scholarStats, datasetStats } = require('./homepage-stats.cjs');

const previous = {
  scholar_id: 'author',
  papers: {
    '2603.01143': { scholar_id: 'author:one', citations: 4 },
    '2611.39487': { scholar_id: 'author:two', citations: 2 },
  },
  dataset: 'author/TC-SSA',
};

const profile = {
  scholar_id: 'author',
  citedby: 6,
  publications: {
    'author:one': { num_citations: 6 },
    'author:new-id': { num_citations: 0, bib: { citation: 'arXiv:2611.39487v2' } },
  },
};

test('matches the conference paper by Scholar ID and a renamed record by arXiv ID', () => {
  const next = scholarStats(previous, profile);
  assert.equal(next.total_citations, 6);
  assert.equal(next.papers['2603.01143'].citations, 6);
  assert.equal(next.papers['2611.39487'].citations, 0);
});

test('rejects incomplete snapshots without partially modifying the old counts', () => {
  const old = structuredClone(previous);
  const partial = structuredClone(profile);
  delete partial.publications['author:new-id'];
  assert.throws(() => scholarStats(previous, partial), /Missing paper/);
  assert.throws(() => scholarStats(previous, { ...profile, citedby: null }), /Invalid count/);
  assert.throws(() => scholarStats(previous, { ...profile, scholar_id: 'other' }), /profile/);
  assert.deepEqual(previous, old);
});

test('uses all-time downloads, including zero, and rejects unrelated or invalid data', () => {
  const read = n => datasetStats(previous, { dataset: previous.dataset, total_downloads: n, downloads_last_30_days: 1 });
  assert.equal(read(12345).total_downloads, '12,345');
  assert.equal(read(0).total_downloads, '0');
  for (const invalid of [null, undefined, -1, 0.5, '234']) assert.throws(() => read(invalid));
  assert.throws(() => datasetStats(previous, { dataset: 'other', total_downloads: 3 }));
});
