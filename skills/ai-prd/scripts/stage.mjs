#!/usr/bin/env node
// Keeps ai-prd stages in order. Records each one in docs/STAGES.json, with a readable docs/STAGES.md.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const STAGES = [
  { id: 'brief', files: ['docs/design-brief.md', 'docs/DECISIONS.md'] },
  { id: 'prd', files: ['docs/PRD.md'] },
  { id: 'lofi', files: ['design/wireframes/lofi/legend.md'], dir: 'design/wireframes/lofi', min: 3 },
  { id: 'midfi', files: ['tokens.md', 'components.md', 'ui.html'].map((f) => `design/wireframes/midfi/${f}`), dir: 'design/wireframes/midfi/screens', min: 1 },
  { id: 'hifi', files: ['theme.md', 'color-roles.md', 'layout-guidelines.md', 'component-gallery.html', 'accessibility-checklist.md'].map((f) => `design/ui-design/${f}`) },
  { id: 'proto', files: ['app/README-proto.md'], dir: 'app', min: 2 },
];
const LOG = 'docs/STAGES.json';
const [cmd, ...rest] = process.argv.slice(2);

function fail(message) {
  console.error(`ai-prd: ${message}`);
  process.exit(1);
}
function option(name) {
  const i = rest.indexOf(`--${name}`);
  const value = i === -1 ? '' : rest[i + 1];
  return value && !value.startsWith('--') ? value.trim() : '';
}
const isEmpty = (path) => !existsSync(path) || (statSync(path).isFile() && statSync(path).size === 0);
const count = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f !== '.gitkeep').length : 0);

function problems(stage) {
  const out = stage.files.filter(isEmpty).map((f) => `missing or empty: ${f}`);
  if (stage.dir && count(stage.dir) < stage.min) out.push(`${stage.dir} needs at least ${stage.min} file(s)`);
  if (stage.id === 'brief' && !isEmpty('docs/design-brief.md')) {
    const brief = readFileSync('docs/design-brief.md', 'utf8');
    if (/^\W*look\W+not given/im.test(brief)) out.push('the brief has no look; choose one before moving on');
  }
  if (stage.id === 'midfi' && !isEmpty('design/wireframes/midfi/ui.html')) {
    const html = readFileSync('design/wireframes/midfi/ui.html', 'utf8');
    if (/<iframe[^>]+src=["'][^"']*\bapp\//i.test(html)) out.push('ui.html embeds app/; mid-fi needs its own markup');
  }
  return out;
}
function load() {
  if (!existsSync(LOG)) fail('not started. Run: stage.mjs start --mode review|handsoff');
  return JSON.parse(readFileSync(LOG, 'utf8'));
}
function save(log) {
  mkdirSync('docs', { recursive: true });
  writeFileSync(LOG, JSON.stringify(log, null, 2) + '\n');
  const rows = STAGES.map(({ id }) => {
    const s = log.stages[id];
    return `| ${id} | ${s ? s.at : '-'} | ${s ? s.by || 'nobody (handsoff)' : '-'} |`;
  });
  writeFileSync('docs/STAGES.md', `# Stages\n\nMode: **${log.mode}**. Started ${log.started}.${log.existingApp ? ' Feature of an existing app.' : ''}\n\n| Stage | Finished | Approved by |\n|---|---|---|\n${rows.join('\n')}\n`);
}

if (cmd === 'start') {
  if (existsSync(LOG)) fail(`already started; see ${LOG}`);
  const mode = option('mode');
  if (!['review', 'handsoff'].includes(mode)) fail('--mode must be review or handsoff');
  const existingApp = rest.includes('--existing-app');
  if (count('app') && !existingApp) fail('app/ already has files. Design comes first. For a feature of an existing app, add --existing-app');
  save({ mode, existingApp, started: new Date().toISOString(), stages: {} });
  console.log(`Started in ${mode} mode. Next: brief`);
} else if (cmd === 'done') {
  const index = STAGES.findIndex((s) => s.id === rest[0]);
  if (index === -1) fail(`stage must be one of: ${STAGES.map((s) => s.id).join(', ')}`);
  const log = load();
  const stage = STAGES[index];
  const skipped = STAGES.slice(0, index).find((s) => !log.stages[s.id]);
  if (skipped) fail(`${stage.id} is out of order; finish ${skipped.id} first`);
  if (stage.id !== 'proto' && !log.existingApp && count('app')) fail(`app/ has files before ${stage.id} is finished. Design comes before code`);
  const found = problems(stage);
  if (found.length) fail(`${stage.id} is not finished:\n  - ${found.join('\n  - ')}`);
  const by = option('by');
  if (log.mode === 'review' && !by) fail('review mode needs the approver: --by "name". Ask; do not fill it in yourself');
  log.stages[stage.id] = { at: new Date().toISOString(), by: by || null };
  save(log);
  console.log(`${stage.id} recorded. Next: ${STAGES[index + 1]?.id ?? 'report'}`);
} else if (cmd === 'check') {
  const log = load();
  let bad = 0;
  for (const stage of STAGES) {
    const entry = log.stages[stage.id];
    const found = entry ? problems(stage) : [];
    bad += found.length;
    console.log(`${!entry ? 'todo' : found.length ? 'FAIL' : 'ok  '} ${stage.id}${entry ? `  ${entry.at}  ${entry.by ? `approved by ${entry.by}` : 'not approved by anyone'}` : ''}`);
    found.forEach((p) => console.log(`       ${p}`));
  }
  const next = STAGES.find((s) => !log.stages[s.id]);
  console.log(next ? `Next: ${next.id}` : 'All six stages recorded.');
  if (bad) process.exit(1);
} else {
  fail('usage: stage.mjs start --mode review|handsoff [--existing-app] | done <stage> [--by name] | check');
}
