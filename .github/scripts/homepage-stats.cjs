// The two collectors publish independently. Never replace a valid count with
// missing data, or treat a valid zero as missing.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');

function count(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid count');
  return value;
}

function scholarStats(previous, data) {
  if (data.scholar_id !== previous.scholar_id) throw new Error('Unexpected Scholar profile');
  const publications = Object.values(data.publications);
  const papers = {};
  for (const [arxiv, paper] of Object.entries(previous.papers)) {
    const match = data.publications[paper.scholar_id] || publications.find(pub =>
      pub.bib?.citation?.match(/arXiv:\s*(\d{4}\.\d{4,5})/i)?.[1] === arxiv
    );
    if (!match) throw new Error('Missing paper: ' + arxiv);
    papers[arxiv] = { ...paper, citations: count(match.num_citations) };
  }
  return { total_citations: count(data.citedby), papers };
}

function datasetStats(previous, data) {
  if (data.dataset !== previous.dataset) throw new Error('Unexpected dataset');
  return { total_downloads: count(data.total_downloads).toLocaleString('en-US') };
}

if (require.main === module) {
  const file = '_data/homepage_stats.json';
  const stats = JSON.parse(fs.readFileSync(file, 'utf8'));
  let valid = 0;
  for (const [ref, project] of [
    ['google-scholar-stats:gs_data.json', scholarStats],
    ['huggingface-stats:hf_data.json', datasetStats],
  ]) {
    try {
      const snapshot = execFileSync('git', ['show', 'origin/' + ref], { encoding: 'utf8' });
      Object.assign(stats, project(stats, JSON.parse(snapshot)));
      valid++;
    } catch (error) {
      console.warn('::warning::Keeping previous ' + ref + ': ' + error.message);
    }
  }
  if (!valid) throw new Error('No usable statistics snapshots');
  fs.writeFileSync(file, JSON.stringify(stats, null, 2) + '\n');
}

module.exports = { scholarStats, datasetStats };
