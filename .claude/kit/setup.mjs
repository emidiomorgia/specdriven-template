#!/usr/bin/env node
// SDD Kit · idempotent setup: git, backlog.md, docs skeleton. Does not commit.
// Usage: node .claude/kit/setup.mjs   (from the project root)
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';

const root = process.cwd();
const tpl = join(root, '.claude/kit/templates/project');
const sh = (cmd, opts = {}) => execSync(cmd, { cwd: root, stdio: 'pipe', encoding: 'utf8', shell: true, ...opts }).trim();
const ok = (cmd) => { try { sh(cmd); return true; } catch { return false; } };
const log = (m) => console.log(`• ${m}`);

// 1. git
if (!ok('git rev-parse --is-inside-work-tree')) { sh('git init -b main'); log('git init -b main'); }
const hasRemote = sh('git remote').length > 0;

// 2. backlog.md
if (!ok('backlog --version')) {
  console.error('✗ Backlog.md CLI missing: npm i -g backlog.md'); process.exit(1);
}
const cfg = join(root, 'backlog/config.yml');
if (!existsSync(cfg)) {
  // Backlog.md 2.x: --no-agent-instructions · 1.x: --integration-mode none (both keep the CLI away from CLAUDE.md)
  const flag = sh('backlog init --help').includes('--no-agent-instructions') ? '--no-agent-instructions' : '--integration-mode none';
  sh(`backlog init "${basename(root)}" --defaults ${flag}`);
  log('backlog init');
}
let y = readFileSync(cfg, 'utf8');
y = y.replace(/^statuses:.*$/m, 'statuses: ["Backlog", "To Do", "In Progress", "In Review", "Done"]')
     .replace(/^labels:.*$/m, 'labels: ["rework"]')
     .replace(/^remote_operations:.*$/m, `remote_operations: ${hasRemote}`)
     .replace(/^auto_commit:.*$/m, 'auto_commit: false');
writeFileSync(cfg, y);
log('backlog/config.yml patched (statuses + Backlog, In Review; auto_commit false)');

// 3. docs skeleton (does not overwrite)
const files = {
  'spec.md': 'spec.md',
  'design.md': 'design.md',
  'docs/adr/README.md': 'adr-index.md',
  'README.md': 'README.md',
};
for (const [dst, src] of Object.entries(files)) {
  const d = join(root, dst);
  if (existsSync(d)) { log(`kept existing ${dst}`); continue; }
  mkdirSync(dirname(d), { recursive: true });
  copyFileSync(join(tpl, src), d);
  log(`created ${dst}`);
}
const keep = join(root, 'docs/userstories/.gitkeep');
if (!existsSync(keep)) { mkdirSync(dirname(keep), { recursive: true }); writeFileSync(keep, ''); log('created docs/userstories/'); }

// 4. .gitignore
const gi = join(root, '.gitignore');
const need = ['.claude/settings.local.json'];
const cur = existsSync(gi) ? readFileSync(gi, 'utf8') : '';
const add = need.filter((l) => !cur.split(/\r?\n/).includes(l));
if (add.length) { writeFileSync(gi, (cur && !cur.endsWith('\n') ? cur + '\n' : cur) + add.join('\n') + '\n'); log('.gitignore updated'); }

// 5. ROADMAP.md, root tasks.md, docs/sprints/ (generated)
try { log(sh('node .claude/kit/scripts/sdd-roadmap.mjs sync')); } catch (e) { console.error(e.stderr || e.message); process.exit(1); }

console.log('✓ SDD kit setup complete. Next step: commit "chore: bootstrap sdd kit" on main, then enable plan mode and run /sdd-bootstrap.');
