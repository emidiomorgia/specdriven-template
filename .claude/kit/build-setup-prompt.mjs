#!/usr/bin/env node
// Rigenera SETUP_PROMPT.md (bundle self-contained e deterministico del kit SDD).
// Uso: node .claude/kit/build-setup-prompt.mjs [--check]   (dalla root del progetto)
//   --check  non scrive; exit 1 se SETUP_PROMPT.md non è aggiornato.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = process.cwd();
const check = process.argv.includes('--check');
const out = join(root, 'SETUP_PROMPT.md');
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const rel = (p) => relative(root, p).split(sep).join('/');
const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
const fail = (m) => { console.error(`✗ ${m}`); process.exit(1); };

const KIT_SKILL = /^\.claude\/skills\/(sdd-[^/]+|backlog-md)\//;
const files = [
  join(root, 'CLAUDE.md'),
  ...walk(join(root, '.claude/agents')),
  ...walk(join(root, '.claude/skills')).filter((p) => KIT_SKILL.test(rel(p))),
  ...walk(join(root, '.claude/kit')),
].sort((a, b) => rel(a).localeCompare(rel(b)));

// Validazione: ogni skill/agent citato in CLAUDE.md deve esistere.
const claude = read(join(root, 'CLAUDE.md'));
const refs = [...new Set(claude.match(/`((?:sdd|backlog)-[a-z-]+)`/g)?.map((m) => m.slice(1, -1)) ?? [])];
const missing = refs.filter((n) => !existsSync(join(root, `.claude/skills/${n}/SKILL.md`)) && !existsSync(join(root, `.claude/agents/${n}.md`)));
if (missing.length) fail(`missing reference in CLAUDE.md: ${missing.join(', ')}`);

// Il bundle è sempre neutro: profilo e override del progetto corrente vengono azzerati.
const neutralize = (path, text) => path !== 'CLAUDE.md' ? text : text
  .replace(/<!-- SDD:PROFILE:BEGIN -->[\s\S]*?<!-- SDD:PROFILE:END -->/,
    '<!-- SDD:PROFILE:BEGIN -->\nstatus: UNSET   # UNSET → il primo plan include il bootstrap (skill sdd-bootstrap)\n<!-- SDD:PROFILE:END -->')
  .replace(/<!-- SDD:OVERRIDES:BEGIN -->[\s\S]*?<!-- SDD:OVERRIDES:END -->/,
    '<!-- SDD:OVERRIDES:BEGIN -->\n_(nessuno)_\n<!-- SDD:OVERRIDES:END -->');

const FENCE = '~'.repeat(6); // costruita a runtime: il generatore stesso è incluso nel bundle
const entries = files.map((p) => {
  const path = rel(p);
  const body = neutralize(path, read(p)).replace(/\n$/, '');
  if (body.includes(FENCE)) fail(`${path} contiene la fence ${FENCE}`);
  return { path, body, hash: sha(body) };
});
const version = existsSync(join(root, '.claude/kit/VERSION')) ? read(join(root, '.claude/kit/VERSION')).trim() : '0.0.0';
const bundleHash = sha(entries.map((e) => e.path + e.hash).join('|'));

const manifest = entries.map((e) => `| \`${e.path}\` | \`${e.hash}\` |`).join('\n');
const blocks = entries.map((e) => `### \`${e.path}\`\n\n${FENCE}text\n${e.body}\n${FENCE}\n`).join('\n');

const header = `# SDD Kit v${version} — Setup Prompt

> Prompt self-contained per **installare o aggiornare** la pipeline Spec-Driven Development in un progetto, agnostica rispetto a stack e architettura.
> **Uso**: apri Claude Code nella root del progetto e scrivi \`Esegui @SETUP_PROMPT.md\`.
> Generato da \`/sdd-setup-prompt\` (\`node .claude/kit/build-setup-prompt.mjs\`). Non modificarlo a mano. Bundle \`${bundleHash}\` · ${entries.length} file.

## Istruzioni per Claude

Determina la modalità: **install** se \`.claude/kit/VERSION\` non esiste, altrimenti **upgrade** (confronta la versione installata con v${version}; se è uguale o superiore, fermati e riporta lo stato). Esegui in ordine, senza plan e senza intervista: il setup di prodotto avviene al primo plan con la skill \`sdd-bootstrap\`.

1. **Preflight**: verifica \`git --version\`, \`node --version\` (>= 18) e \`backlog --version\`. Se la CLI Backlog.md manca, chiedi conferma e installala con \`npm i -g backlog.md\`.
2. **Branch**: in upgrade, se il working tree non è pulito fermati. Lavora su \`kit/upgrade-v${version}\` creato da \`main\`, mai direttamente su \`main\`.
3. **Scrittura**: crea o sovrascrivi **verbatim** ogni file della sezione *Files*. Il contenuto è quello compreso tra le fence \`${FENCE}\`. Eccezioni:
   - \`CLAUDE.md\`: in upgrade **preserva** i blocchi \`SDD:PROFILE\` e \`SDD:OVERRIDES\` esistenti; in install, se esiste già un \`CLAUDE.md\` non-kit, sposta le sue istruzioni in §9 Override.
   - File del kit presenti nel progetto ma assenti dal bundle (es. skill rimosse): elencali e chiedi conferma prima di cancellarli. Non toccare mai skill e agent non \`sdd-*\` né \`backlog-md\`.
4. **Setup**: \`node .claude/kit/setup.mjs\` (idempotente: git, backlog, scheletro docs, .gitignore).
5. **Verifica**: \`node .claude/kit/build-setup-prompt.mjs --check\` deve dare exit 0. Il confronto è esatto perché §2 e §9 vengono neutralizzati.
6. **Commit**:
   - install su \`main\`: \`chore: bootstrap sdd kit\` (unica eccezione al divieto di commit su main);
   - upgrade su branch: \`chore(kit): upgrade to v${version}\`, senza merge.
7. **Report**: tabella dei file \`A/M/D\`, versione da → a, estratto di \`.claude/kit/KIT_CHANGELOG.md\` per le versioni nuove, e il prossimo passo (prima richiesta in plan mode oppure merge manuale del branch di upgrade).

## Manifest

| File | sha256/12 |
|------|-----------|
${manifest}

## Files

`;

const content = header + blocks;
if (check) {
  const cur = existsSync(out) ? read(out) : '';
  if (cur !== content) fail(`stale: SETUP_PROMPT.md non allineato al kit (atteso bundle ${bundleHash})`);
  console.log(`✓ SETUP_PROMPT.md aggiornato · v${version} · ${entries.length} file · ${bundleHash}`);
} else {
  writeFileSync(out, content);
  console.log(`✓ SETUP_PROMPT.md generato · v${version} · ${entries.length} file · ${bundleHash}`);
}
