#!/usr/bin/env node
// SDD Kit · sprint report. Regenerates SPRINTS.md and docs/sprints/S<N>.{md,csv} from Backlog.md.
// Read-only on backlog/ (uses `backlog task list --json` and the milestone files). Never edit the outputs by hand.
//   charts  = per sprint: burndown (line), progress pie (Done vs Open) and bar chart by status; SPRINTS.md repeats the progress charts for the active sprint
// Usage: node .claude/kit/scripts/sdd-sprints.mjs sync [--event "<label>"] [--today YYYY-MM-DD]   (from the project root)
//   sprint  = milestone titled "Sprint <N>" (active) · archived milestone = closed sprint
//   unit    = subtask (task with a parent) whose milestone is the sprint; remaining = status != Done
//   csv     = append-only snapshots (date,event,remaining,total): a row is added when remaining/total change or when --event is given;
//             closed sprints (archived milestone) are frozen
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const argv = process.argv.slice(2);
const arg = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
if (argv[0] !== 'sync') { console.error('usage: sdd-sprints.mjs sync [--event "<label>"] [--today YYYY-MM-DD]'); process.exit(2); }
const event = arg('--event');
const today = arg('--today') ?? new Date().toLocaleDateString('sv-SE');

// ── Backlog.md input ───────────────────────────────────────────────
const run = spawnSync('backlog', ['task', 'list', '--json'], { cwd: root, encoding: 'utf8', shell: process.platform === 'win32' });
if (run.status !== 0) { console.error(`✗ backlog task list --json failed: ${run.stderr || run.error}`); process.exit(1); }
const tasks = JSON.parse(run.stdout).tasks.filter((t) => !t.archived);
const byId = new Map(tasks.map((t) => [t.id, t]));

const front = (txt, key) => (txt.match(new RegExp(`^${key}:\\s*"?([^"\\n]*)"?\\s*$`, 'm')) ?? [])[1];
const readMilestones = (dir, closed) => !existsSync(dir) ? [] : readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
  const txt = readFileSync(join(dir, f), 'utf8');
  return { id: front(txt, 'id'), title: front(txt, 'title'), due: front(txt, 'due_date') || null, closed };
});
const sprints = [
  ...readMilestones(join(root, 'backlog/milestones'), false),
  ...readMilestones(join(root, 'backlog/archive/milestones'), true),
].map((m) => ({ ...m, n: Number((m.title.match(/^Sprint (\d+)$/) ?? [])[1]) })).filter((m) => m.n).sort((a, b) => a.n - b.n);

const idKey = (t) => t.id.split(/[-.]/).slice(1).map(Number);
const natural = (a, b) => {
  const x = idKey(a), y = idKey(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] ?? -1) - (y[i] ?? -1); if (d) return d; }
  return 0;
};
const done = (t) => t.status === 'Done';

// ── csv snapshots ──────────────────────────────────────────────────
const dir = join(root, 'docs/sprints');
mkdirSync(dir, { recursive: true });
const readCsv = (p) => !existsSync(p) ? [] : readFileSync(p, 'utf8').trim().split('\n').slice(1).filter(Boolean).map((l) => {
  const [date, ev, remaining, total] = l.split(',');
  return { date, event: ev, remaining: Number(remaining), total: Number(total) };
});
const writeCsv = (p, rows) => writeFileSync(p, 'date,event,remaining,total\n' + rows.map((r) => `${r.date},${r.event},${r.remaining},${r.total}`).join('\n') + '\n');

const addDays = (d, k) => { const x = new Date(`${d}T00:00:00Z`); x.setUTCDate(x.getUTCDate() + k); return x.toISOString().slice(0, 10); };
const diffDays = (a, b) => Math.round((new Date(`${b}T00:00:00Z`) - new Date(`${a}T00:00:00Z`)) / 864e5);

const view = sprints.map((s) => {
  const subs = tasks.filter((t) => t.parentTaskId && t.milestone === s.id).sort(natural);
  const csvPath = join(dir, `S${s.n}.csv`);
  const rows = readCsv(csvPath);
  const live = { remaining: subs.filter((t) => !done(t)).length, total: subs.length };
  if (!s.closed) {
    const last = rows.at(-1);
    if (event !== undefined || !last || last.remaining !== live.remaining || last.total !== live.total) {
      rows.push({ date: today, event: (event ?? (last ? 'sync' : 'open')).replace(/[,\n]/g, ' '), ...live });
      writeCsv(csvPath, rows);
    }
  }
  const parentIds = new Set([...subs.map((t) => t.parentTaskId), ...tasks.filter((t) => !t.parentTaskId && t.milestone === s.id).map((t) => t.id)]);
  const parents = [...parentIds].map((id) => byId.get(id)).filter(Boolean).sort(natural);
  return { ...s, subs, rows, live, parents };
});

// ── burndown (mermaid xychart-beta + table fallback) ───────────────
const burndown = (s) => {
  if (!s.rows.length) return '_No snapshot yet._\n';
  const start = s.rows[0].date;
  const lastDate = s.rows.at(-1).date;
  const end = s.closed ? lastDate : [s.due, today, lastDate].filter(Boolean).sort().at(-1);
  const days = Math.max(diffDays(start, end), 1);
  const labels = Array.from({ length: days + 1 }, (_, i) => addDays(start, i));
  const upto = s.closed ? lastDate : today;
  const actual = labels.filter((d) => d <= upto).map((d) => s.rows.filter((r) => r.date <= d).at(-1).remaining);
  const total0 = s.rows[0].total;
  const ideal = s.due && s.due > start ? labels.map((d) => Math.max(0, +(total0 * (1 - Math.min(diffDays(start, d) / diffDays(start, s.due), 1))).toFixed(2))) : null;
  const ymax = Math.max(1, total0, ...s.rows.map((r) => r.total));
  const table = '| Date | Event | Remaining | Total |\n|------|-------|-----------|-------|\n' + s.rows.map((r) => `| ${r.date} | ${r.event} | ${r.remaining} | ${r.total} |`).join('\n') + '\n';
  const chart = ['```mermaid', 'xychart-beta', `  title "Sprint ${s.n} burndown · remaining subtasks"`,
    `  x-axis [${labels.map((d) => `"${d.slice(5)}"`).join(', ')}]`, `  y-axis "subtasks" 0 --> ${ymax}`,
    ...(ideal ? [`  line [${ideal.join(', ')}]`] : []), `  line [${actual.join(', ')}]`, '```'].join('\n');
  return `${chart}\n${ideal ? '_Lines: ideal (linear to the end date) · actual._\n' : '_Line: actual (no end date set → no ideal line)._\n'}\n<details><summary>Snapshots</summary>\n\n${table}\n</details>\n`;
};

// ── progress charts (mermaid pie + bar by status) ─────────────────
const STATUSES = ['To Do', 'In Progress', 'In Review', 'Done'];
const counts = (s) => {
  const last = s.rows.at(-1);
  const total = s.closed && last ? last.total : s.live.total;
  const open = s.closed && last ? last.remaining : s.live.remaining;
  return { total, open, done: total - open };
};
const progress = (s) => {
  const c = counts(s);
  if (!c.total) return '_No tasks yet._\n';
  const pie = ['```mermaid', `pie showData title "Sprint ${s.n} · tasks done vs open"`,
    ...(c.done ? [`  "Done" : ${c.done}`] : []), ...(c.open ? [`  "Open" : ${c.open}`] : []), '```'].join('\n');
  const labels = s.closed ? ['Done', 'Carried over'] : STATUSES;
  const values = s.closed ? [c.done, c.open] : STATUSES.map((st) => s.subs.filter((t) => t.status === st).length);
  const bars = ['```mermaid', 'xychart-beta', `  title "Sprint ${s.n} · tasks by status"`,
    `  x-axis [${labels.map((l) => `"${l}"`).join(', ')}]`, `  y-axis "tasks" 0 --> ${Math.max(1, ...values)}`,
    `  bar [${values.join(', ')}]`, '```'].join('\n');
  return `${pie}\n\n${bars}\n`;
};

// ── per-sprint file ────────────────────────────────────────────────
const icon = (t) => (done(t) ? '✅' : t.status === 'In Progress' ? '🔧' : t.status === 'In Review' ? '🔍' : '⬜');
for (const s of view) {
  const tree = s.parents.length ? s.parents.map((p) => {
    const kids = s.subs.filter((t) => t.parentTaskId === p.id);
    return [`- ${icon(p)} **${p.id}** ${p.title} · \`${p.status}\``, ...kids.map((k) => `  - ${icon(k)} ${k.id} ${k.title} · \`${k.status}\``)].join('\n');
  }).join('\n') : '_No stories yet._';
  const last = s.rows.at(-1);
  const carried = s.closed && last ? `\nCarried over to the next sprint: **${last.remaining}** subtasks.\n` : '';
  writeFileSync(join(dir, `S${s.n}.md`), `# Sprint ${s.n}
> Generated by \`.claude/kit/scripts/sdd-sprints.mjs\` from Backlog.md. Do not edit by hand.

| State | Start | End | Stories | Tasks (subtasks) |
|-------|-------|-----|---------|------------------|
| ${s.closed ? 'Closed' : 'Active'} | ${s.rows[0]?.date ?? '—'} | ${s.due ?? '—'}${s.closed && last ? ` (closed ${last.date})` : ''} | ${s.parents.filter(done).length}/${s.parents.length} | ${s.closed && last ? `${last.total - last.remaining}/${last.total}` : `${s.live.total - s.live.remaining}/${s.live.total}`} |
${carried}
## Burndown
${burndown(s)}
## Progress
${progress(s)}
## Stories and tasks
${tree}
`);
}

// ── root index ─────────────────────────────────────────────────────
const ideas = tasks.filter((t) => t.status === 'Backlog' && !t.parentTaskId).sort((a, b) => (a.ordinal ?? 1e9) - (b.ordinal ?? 1e9) || natural(a, b));
const active = view.filter((s) => !s.closed).at(-1);
const idx = view.slice().reverse().map((s) => {
  const last = s.rows.at(-1);
  const tk = s.closed && last ? `${last.total - last.remaining}/${last.total}` : `${s.live.total - s.live.remaining}/${s.live.total}`;
  return `| [Sprint ${s.n}](docs/sprints/S${s.n}.md) | ${s.closed ? 'Closed' : 'Active'} | ${s.rows[0]?.date ?? '—'} | ${s.due ?? '—'} | ${s.parents.filter(done).length}/${s.parents.length} | ${tk} |`;
});
writeFileSync(join(root, 'SPRINTS.md'), `# Sprints & Backlog
> Generated by \`.claude/kit/scripts/sdd-sprints.mjs\` from Backlog.md. Do not edit by hand: manage ideas with \`/sdd-idea\` and sprints with \`/sdd-sprint\`.

## Backlog (ideas, not yet user stories)
${ideas.length ? `| Task | Idea | Priority | Labels |\n|------|------|----------|--------|\n${ideas.map((t) => `| ${t.id} | ${t.title} | ${t.priority ?? '—'} | ${t.labels.join(', ') || '—'} |`).join('\n')}` : '_Empty._'}

## Sprints
${idx.length ? `| Sprint | State | Start | End | Stories done/total | Tasks done/total |\n|--------|-------|-------|-----|--------------------|------------------|\n${idx.join('\n')}` : '_No sprint yet._'}
${active ? `\n## Active sprint · progress (Sprint ${active.n})\n${progress(active)}` : ''}`);

console.log(`✓ sprint docs synced · ${view.length} sprint(s) · ${ideas.length} idea(s) in Backlog`);
