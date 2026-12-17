import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const OWNER = process.env.PROFILE_OWNER || 'Rapeter';
const TOKEN = process.env.GITHUB_TOKEN || '';
const MAX_ITEMS = Number(process.env.MAX_OSS_PRS || 8);
const DRY_RUN = process.argv.includes('--dry-run');
const README_PATH = resolve(process.cwd(), 'README.md');

const START_MARKER = '<!-- OSS_PRS:START -->';
const END_MARKER = '<!-- OSS_PRS:END -->';

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': `${OWNER}-profile-sync`,
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function ghJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

function escapeBackticks(text) {
  return String(text || '').replace(/`/g, "'").replace(/\r?\n/g, ' ').trim();
}

async function main() {
  const query = encodeURIComponent(`author:${OWNER} type:pr is:merged -user:${OWNER}`);
  const search = await ghJson(
    `https://api.github.com/search/issues?q=${query}&sort=updated&order=desc&per_page=20`
  );

  const items = [];
  for (const issue of search.items || []) {
    const prApiUrl = issue.pull_request?.url;
    if (!prApiUrl) continue;
    const pr = await ghJson(prApiUrl);
    if (!pr.merged_at) continue;

    const repoFull = issue.repository_url.replace('https://api.github.com/repos/', '');
    const lang = pr.base?.repo?.language || 'Code';
    const mergedDate = pr.merged_at.slice(0, 10);
    items.push({
      repo: repoFull,
      number: issue.number,
      url: issue.html_url,
      title: escapeBackticks(issue.title),
      lang,
      additions: pr.additions ?? 0,
      deletions: pr.deletions ?? 0,
      mergedAt: pr.merged_at,
      mergedDate,
    });
  }

  items.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));
  const selected = items.slice(0, MAX_ITEMS);

  if (selected.length === 0) {
    console.log('No merged external PRs returned; leaving README.md unchanged.');
    return;
  }

  const lines = selected.map(
    (r) =>
      `- [**${r.repo}#${r.number}**](${r.url}) *(${r.lang} · +${r.additions}/-${r.deletions} · ${r.mergedDate})* — \`${r.title}\``
  );

  const current = readFileSync(README_PATH, 'utf8');
  const startIdx = current.indexOf(START_MARKER);
  const endIdx = current.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error(`Missing ${START_MARKER} / ${END_MARKER} markers in README.md`);
  }

  const next =
    current.slice(0, startIdx + START_MARKER.length) +
    '\n' +
    lines.join('\n') +
    '\n' +
    current.slice(endIdx);

  if (DRY_RUN) {
    console.log(lines.join('\n'));
    return;
  }

  if (next === current) {
    console.log('README.md is already up to date.');
    return;
  }

  writeFileSync(README_PATH, next, 'utf8');
  console.log(`Updated README.md with ${selected.length} merged external PRs.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
