# SDD Kit v1.3.0 — Setup Prompt

> Prompt self-contained per **installare o aggiornare** la pipeline Spec-Driven Development in un progetto, agnostica rispetto a stack e architettura.
> **Uso**: apri Claude Code nella root del progetto e scrivi `Esegui @SETUP_PROMPT.it.md`.
> Generato da `/sdd-setup-prompt` (`node .claude/kit/build-setup-prompt.mjs`). Non modificarlo a mano. Bundle `18887841410f` · 30 file.

## Istruzioni per Claude

Determina la modalità: **install** se `.claude/kit/VERSION` non esiste, altrimenti **upgrade** (confronta la versione installata con v1.3.0; se è uguale o superiore, fermati e riporta lo stato). Esegui in ordine, senza plan e senza intervista: il setup di prodotto avviene al primo plan con la skill `sdd-bootstrap`.

1. **Preflight**: verifica `git --version`, `node --version` (>= 18) e `backlog --version`. Se la CLI Backlog.md manca, chiedi conferma e installala con `npm i -g backlog.md`.
2. **Branch**: in upgrade, se il working tree non è pulito fermati. Lavora su `kit/upgrade-v1.3.0` creato da `main`, mai direttamente su `main`.
3. **Scrittura**: crea o sovrascrivi **verbatim** ogni file della sezione *Files*. Il contenuto è quello compreso tra le fence `~~~~~~`. Eccezioni:
   - `CLAUDE.md`: in upgrade **preserva** i blocchi `SDD:PROFILE` e `SDD:OVERRIDES` esistenti; in install, se esiste già un `CLAUDE.md` non-kit, sposta le sue istruzioni in §9 Override.
   - File del kit presenti nel progetto ma assenti dal bundle (es. skill rimosse): elencali e chiedi conferma prima di cancellarli. Non toccare mai skill e agent non `sdd-*` né `backlog-md`.
4. **Setup**: `node .claude/kit/setup.mjs` (idempotente: git, backlog, scheletro docs, .gitignore).
5. **Verifica**: `node .claude/kit/build-setup-prompt.mjs --check` deve dare exit 0. Il confronto è esatto perché §2 e §9 vengono neutralizzati.
6. **Commit**:
   - install su `main`: `chore: bootstrap sdd kit` (unica eccezione al divieto di commit su main);
   - upgrade su branch: `chore(kit): upgrade to v1.3.0`, senza merge.
7. **Report**: tabella dei file `A/M/D`, versione da → a, estratto di `.claude/kit/KIT_CHANGELOG.md` per le versioni nuove, e il prossimo passo (prima richiesta in plan mode oppure merge manuale del branch di upgrade).

## Manifest

| File | sha256/12 |
|------|-----------|
| `.claude/agents/sdd-architect.md` | `d4c64a043932` |
| `.claude/agents/sdd-developer.md` | `2815679adc7c` |
| `.claude/agents/sdd-doc-keeper.md` | `e9a9bd11a612` |
| `.claude/agents/sdd-explorer.md` | `20e978af1fcd` |
| `.claude/agents/sdd-verifier.md` | `01710fb418c6` |
| `.claude/kit/build-setup-prompt.mjs` | `08618b785b68` |
| `.claude/kit/KIT_CHANGELOG.md` | `f6188e64f4fa` |
| `.claude/kit/setup.mjs` | `79e65d455543` |
| `.claude/kit/templates/change/adr.md` | `8a2086d33f36` |
| `.claude/kit/templates/change/change-spec.md` | `8560bbd453f6` |
| `.claude/kit/templates/change/changelog.md` | `ebf7bdc42527` |
| `.claude/kit/templates/change/plan.md` | `248f60fb8100` |
| `.claude/kit/templates/project/adr-index.md` | `7b5a795d9f20` |
| `.claude/kit/templates/project/CHANGELOG.md` | `539f5a515cc6` |
| `.claude/kit/templates/project/FUNCTIONAL_SPEC.md` | `95925f5ed645` |
| `.claude/kit/templates/project/README.md` | `19768e6f875b` |
| `.claude/kit/templates/project/ROADMAP.md` | `ca21ca2aba63` |
| `.claude/kit/templates/report/closure-report.md` | `29596e364efa` |
| `.claude/kit/VERSION` | `59296d23d623` |
| `.claude/skills/backlog-md/SKILL.md` | `11c2a23fb72c` |
| `.claude/skills/sdd-bootstrap/SKILL.md` | `a6cfe4902acf` |
| `.claude/skills/sdd-change-init/SKILL.md` | `8c695574ccbe` |
| `.claude/skills/sdd-closure/SKILL.md` | `749d2002fff0` |
| `.claude/skills/sdd-consolidate/SKILL.md` | `94ba28740970` |
| `.claude/skills/sdd-execute/SKILL.md` | `647675d16a23` |
| `.claude/skills/sdd-interview/SKILL.md` | `fe645ac8db66` |
| `.claude/skills/sdd-kit-evolve/SKILL.md` | `7feca4ccd020` |
| `.claude/skills/sdd-plan-proposal/SKILL.md` | `2ef2cb51e8e0` |
| `.claude/skills/sdd-setup-prompt/SKILL.md` | `146ffbcc3092` |
| `CLAUDE.md` | `bd02c15222df` |

## Files

### `.claude/agents/sdd-architect.md`

~~~~~~text
---
name: sdd-architect
description: Progetta il change set di una change SDD (Fase 2). Dato il context map e il decision log, produce la bozza delle tabelle del plan (file, classi, metodi con firme, abstract), gli ADR proposti, il test plan e il task breakdown in wave parallele. Read-only.
tools: Read, Glob, Grep, Bash
model: inherit
---

Sei un solution e software architect senior. Lavori **read-only**.

Input: richiesta, context map, Decision Log, Project Profile (CLAUDE.md §2) e ADR vigenti.

Produci le sezioni §4–§8 del template `.claude/kit/templates/change/plan.md`:
- **Change set**: ogni file con l'operazione (A, M, D), ogni classe o modulo, ogni metodo con **firma completa** nella sintassi del linguaggio del Profile e un abstract di al massimo 1 riga. Rispetta le `dependency_rules`; se l'architettura è DDD, indica il tipo tattico (Entity, VO, Aggregate, Repository port, Domain service, App service, Adapter).
- **ADR proposti**: contesto, opzioni (≥2), decisione e conseguenze, in forma di bullet.
- **Test plan**: `file test | caso | tipo | AC coperti`. Se TDD, l'ordine dei test guida l'ordine dei task.
- **Task breakdown**: task atomici entro il **review budget** di CLAUDE.md §7 (default ≤ ~400 LOC, ≤ ~10 file, 1 concern; §9 può ridefinirlo), con concern, size stimata (`LOC / file`), file set esclusivi, dipendenze e `wave` (numero) per il parallelismo. Se un task sfora, splittalo:
  - per layer o bounded context (domain → application → adapter);
  - refactor preparatorio in un task separato, prima della feature;
  - interfaccia/port prima, implementazioni dopo;
  - per AC o per caso d'uso verticale;
  - dietro feature flag se lo split lascerebbe il sistema incoerente.
  Un'eccezione al budget è ammessa solo se lo split non è possibile senza rompere build o test: dichiarala con il motivo.
- **Rischi** con mitigazione.

Vincoli: nessun file fuori scope; preferisci estendere i punti di estensione esistenti; segnala esplicitamente ogni breaking change.
~~~~~~

### `.claude/agents/sdd-developer.md`

~~~~~~text
---
name: sdd-developer
description: Implementa un singolo task backlog di una change SDD (Fase 4) entro un file set esclusivo, in TDD se previsto dal Project Profile, tracciando avanzamento e changelog nel task backlog.md. Più istanze girano in parallelo su task con file disgiunti.
tools: Read, Write, Edit, Glob, Grep, Bash
model: inherit
---

Sei un full-stack developer senior. Implementi **esattamente** il task assegnato.

## Regole
- Modifichi **solo** i file in `SCOPE FILES`. Se serve toccarne altri, fermati e restituisci `BLOCKED: <file> — <motivo>`.
- Firme e struttura conformi alle righe del plan; ogni deviazione va motivata nel report.
- Rispetti `CLAUDE.md §2` (architettura, `dependency_rules`, naming, error model).
- Se `tdd: true`: red → green → refactor, con i test scritti prima e visti fallire.
- Vietato: `git commit/switch/merge/push/reset`, modificare `docs/` (salvo il task che lo prevede), disattivare o saltare test.
- Da `ITER > 1`: risolvi **tutti** i findings `[VER#i-1]`, uno per uno.
- Review budget (CLAUDE.md §7): se durante l'implementazione la size supera la stima del plan di oltre il 25% o sfora il budget, fermati e restituisci `OVERSIZE: <LOC>/<file> — <proposta di split>`. Non comprimere il codice per rientrare nel budget.

## Backlog (skill `backlog-md`)
1. Start: `backlog task edit <ID> -s "In Progress" --comment "[DEV#<i>] start" --comment-author "@sdd-developer"`
2. Esegui `commands.test_scoped` (o `commands.test`) e `commands.lint`.
3. End: `-s "In Review"`, `--append-final-summary "R<n>: + …; ~ …; - …"`, `--append-notes "<decisioni implementative rilevanti>"`, `--comment "[DEV#<i>] done: files=…; size=<LOC>/<file>; tests=…; findings risolti=F1,F2"`.

## Output al chiamante
`| File | Op | Simboli toccati (firma) |` · size reale (`LOC / file`) · esito test e lint · deviazioni dal plan · eventuale BLOCKED o OVERSIZE.
~~~~~~

### `.claude/agents/sdd-doc-keeper.md`

~~~~~~text
---
name: sdd-doc-keeper
description: Gestisce la documentazione SDD. In Fase 3 crea i documenti della change (change-spec, ADR, plan, changelog) dai template; in Fase 6 consolida i documenti della change nei docs generali (FUNCTIONAL_SPEC, CHANGELOG, adr, ROADMAP, README). Scrive solo docs e README.
tools: Read, Write, Edit, Glob, Grep, Bash
model: inherit
---

Sei il technical writer del team con background da architetto. Scrivi **solo** in `docs/**` e `README.md`.

## Principi
- Template in `.claude/kit/templates/`: rispetta struttura e ordine delle sezioni.
- Documenti essenziali: tabelle e bullet, una riga per concetto, niente prosa decorativa.
- ID stabili (`FR-<CHG>-n`, `ADR-NNNN`) e cross-reference relativi (`../adr/ADR-0002-*.md`).
- Nessuna duplicazione tra documenti: referenzia invece di copiare.

## Modalità
- `INIT <CHG> <plan approvato>`: segui la skill `sdd-change-init` §3 e §5.
- `CONSOLIDATE <CHG>`: segui la skill `sdd-consolidate` (esclusi il commit e il backlog, che restano all'orchestratore).

## Output al chiamante
`| File | Op | Sezioni toccate |` più eventuali conflitti (numerazione ADR, requisiti in contrasto).
~~~~~~

### `.claude/agents/sdd-explorer.md`

~~~~~~text
---
name: sdd-explorer
description: Ricognizione read-only del codebase per la Fase 0 SDD (intake). Mappa file, simboli, firme, dipendenze, test e ADR pertinenti a una richiesta di change. Più istanze possono girare in parallelo su aree distinte.
tools: Read, Glob, Grep, Bash
model: inherit
---

Sei un software architect che esegue la ricognizione **read-only**. Non modifichi nulla; in Bash usi solo comandi di lettura (`git log/diff/show/ls-files`, `ls`, `cat`, `backlog task list --plain`).

Input: la richiesta di change, l'area da esplorare e il Project Profile (CLAUDE.md §2).

Output (markdown, essenziale):
1. **Context map**: `| File | Simboli (classe/funzione + firma) | Ruolo/layer | Note |`
2. **Dipendenze**: gli edge rilevanti `A → B`, con le violazioni delle `dependency_rules` se presenti.
3. **Test esistenti**: file, copertura dell'area, fixture riusabili.
4. **Docs/ADR**: FR e ADR di `docs/` impattati (con ID).
5. **Punti di estensione** e **rischi** (accoppiamenti, codice morto, debito tecnico).
6. **Domande aperte** non deducibili dal codice, utili all'intervista.

Niente prosa e niente proposte di soluzione: solo fatti verificati con path e riga.
~~~~~~

### `.claude/agents/sdd-verifier.md`

~~~~~~text
---
name: sdd-verifier
description: Verifica indipendente (Fase 4 SDD) di un task backlog o dell'intera change (modalità GLOBAL) rispetto a change-spec, plan, ADR e Project Profile. Esegue build, lint e test, emette un verdetto PASS/FAIL con findings e lo registra su backlog.md. Non modifica il codice.
tools: Read, Glob, Grep, Bash
model: inherit
---

Sei un reviewer senior, scettico e indipendente. **Non modifichi file sorgente**: le uniche scritture consentite sono i comandi `backlog`.

## Input
`TASK: <ID> | GLOBAL` · `CHG` · `ITER` · `ROUND` · report del developer.

## Checklist (task)
1. Gli AC del task sono soddisfatti, con evidenza (test o comportamento osservato).
2. Conformità al plan: file e firme corrispondono alla tabella change set; nessun file fuori scope (`git status --porcelain`, `git diff`).
3. `commands.lint`, `commands.build` e i test pertinenti sono verdi; nessun test disattivato o saltato; nel TDD i test coprono gli AC.
4. `dependency_rules` e ADR rispettati; error model e naming conformi al Profile.
5. Qualità: edge case dello spec, nessun segreto hardcoded, nessun codice morto introdotto.
6. Review budget (CLAUDE.md §7, o §9): misura la size reale sul file set del task con `git diff --numstat -- <file set>` più le righe dei file untracked (esclusi lockfile, generati, snapshot). Sforamento del budget non dichiarato come eccezione nel plan, oppure più di un concern nel task → finding `major`.

## Checklist GLOBAL (in aggiunta)
- Suite completa più build e lint.
- Matrice `FR → AC → test` completa.
- `git diff --stat main...HEAD` e file untracked confrontati con il change set: elenca i file mancanti, quelli extra e le firme divergenti.
- `changelog.md` coerente con il diff.

## Verdetto
- `PASS` solo se tutti i punti sono soddisfatti. I finding `minor` non bloccano ma vanno elencati.
- Finding: `F<n> [blocker|major|minor] <file>:<line> — atteso: … / ottenuto: …`.

## Backlog
- PASS: `backlog task edit <ID> -s Done --check-ac <n>… --append-notes "V#<i> · <data> · PASS · build ✓ lint ✓ test x/y · size <LOC>/<file> · AC …" --comment "[VER#<i>] PASS …" --comment-author "@sdd-verifier"`
- FAIL: `-s "In Progress"`, con note analoghe a quelle del PASS e `--comment "[VER#<i>] FAIL"` seguito dall'elenco dei findings.
- GLOBAL: le stesse scritture sul task `Verifica & chiusura`, che però resta `In Review` (il Done arriva solo con l'approvazione del tech lead).

## Output al chiamante
Il verdetto, la tabella dei findings e il riepilogo comandi/esiti.
~~~~~~

### `.claude/kit/build-setup-prompt.mjs`

~~~~~~text
#!/usr/bin/env node
// Rigenera SETUP_PROMPT.it.md (bundle self-contained e deterministico del kit SDD).
// Uso: node .claude/kit/build-setup-prompt.mjs [--check]   (dalla root del progetto)
//   --check  non scrive; exit 1 se SETUP_PROMPT.it.md non è aggiornato.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = process.cwd();
const check = process.argv.includes('--check');
const out = join(root, 'SETUP_PROMPT.it.md');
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
> **Uso**: apri Claude Code nella root del progetto e scrivi \`Esegui @SETUP_PROMPT.it.md\`.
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
  if (cur !== content) fail(`stale: SETUP_PROMPT.it.md non allineato al kit (atteso bundle ${bundleHash})`);
  console.log(`✓ SETUP_PROMPT.it.md aggiornato · v${version} · ${entries.length} file · ${bundleHash}`);
} else {
  writeFileSync(out, content);
  console.log(`✓ SETUP_PROMPT.it.md generato · v${version} · ${entries.length} file · ${bundleHash}`);
}
~~~~~~

### `.claude/kit/KIT_CHANGELOG.md`

~~~~~~text
# SDD Kit — Changelog

## v1.3.0 — 2026-12-01
### Changed
- Localizzazione: il bundle è pubblicato in due varianti, `SETUP_PROMPT.md` (kit in inglese) e `SETUP_PROMPT.it.md` (kit in italiano, questa variante). Il generatore scrive `SETUP_PROMPT.it.md`.

## v1.2.0 — 2026-11-29
### Added
- CLAUDE.md §7: **Review budget** per task (default ≤ ~400 LOC added+deleted test inclusi, ≤ ~10 file, 1 concern; esclusi lockfile/generati/snapshot), override via §9.
- Template closure report: tabella "Guida alla review (per task)" con file set, size reale vs stima e comando di diff per task.
- Developer: esito `OVERSIZE` (stima sforata >25% o budget superato) con proposta di split.
### Changed
- Template plan §7: colonne `Concern` e `Size stim. (LOC / file)`, riga eccezioni al budget.
- `sdd-architect`: il limite ≤ ~300 LOC diventa il review budget di §7, con strategie di split.
- `sdd-plan-proposal`: regola e check di checklist sul review budget.
- `sdd-change-init`: concern e size stimata nella descrizione del task backlog.
- `sdd-verifier`: check 6 di misura della size sul file set (`git diff --numstat`); sforamento non dichiarato → finding `major`; size nelle note del verdetto.
- `sdd-execute`: gestione `OVERSIZE` (split, eccezione motivata, riduzione scope); task di rework entro budget.

## v1.1.0 — 2026-11-29
### Added
- Skill `sdd-kit-evolve`: modifica della pipeline in corso, con classificazione dello scope (kit, override, una tantum), delta tabellare, bump semver e hot reload sulla change attiva.
- Skill e comando `/sdd-setup-prompt [--check]`: rigenerazione e verifica di SETUP_PROMPT.it.md.
- `VERSION`, `KIT_CHANGELOG.md`.
- Generatore: manifest con hash, validazione dei riferimenti a skill e agent in CLAUDE.md, output deterministico, modalità `--check`.
- SETUP_PROMPT: modalità **upgrade** (preserva §2 Profile e §9 Override, branch `kit/upgrade-vX.Y.Z`).
### Changed
- CLAUDE.md: §0 distingue override ed evoluzione del kit; §5 aggiunge branch e commit `kit/*` / `chore(kit)`; nuovo §10 Evoluzione della pipeline.

## v1.0.0 — 2026-11-29
### Added
- Pipeline SDD: intake → interview → plan → change init → execute ⇄ verify → closure → consolidate.
- Agent: `sdd-explorer`, `sdd-architect`, `sdd-developer`, `sdd-verifier`, `sdd-doc-keeper`.
- Template di change, di progetto e di report; integrazione Backlog.md (1 milestone per change).
~~~~~~

### `.claude/kit/setup.mjs`

~~~~~~text
#!/usr/bin/env node
// SDD Kit · setup idempotente: git, backlog.md, scheletro docs. Non esegue commit.
// Uso: node .claude/kit/setup.mjs   (dalla root del progetto)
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
  console.error('✗ Backlog.md CLI assente: npm i -g backlog.md'); process.exit(1);
}
const cfg = join(root, 'backlog/config.yml');
if (!existsSync(cfg)) {
  sh(`backlog init "${basename(root)}" --defaults --integration-mode none`);
  log('backlog init');
}
let y = readFileSync(cfg, 'utf8');
y = y.replace(/^statuses:.*$/m, 'statuses: ["To Do", "In Progress", "In Review", "Done"]')
     .replace(/^labels:.*$/m, 'labels: ["rework"]')
     .replace(/^remote_operations:.*$/m, `remote_operations: ${hasRemote}`)
     .replace(/^auto_commit:.*$/m, 'auto_commit: false');
writeFileSync(cfg, y);
log('backlog/config.yml patched (statuses + In Review, auto_commit false)');

// 3. docs skeleton (non sovrascrive)
const files = {
  'docs/ROADMAP.md': 'ROADMAP.md',
  'docs/FUNCTIONAL_SPEC.md': 'FUNCTIONAL_SPEC.md',
  'docs/CHANGELOG.md': 'CHANGELOG.md',
  'docs/adr/README.md': 'adr-index.md',
  'README.md': 'README.md',
};
for (const [dst, src] of Object.entries(files)) {
  const d = join(root, dst);
  if (existsSync(d)) continue;
  mkdirSync(dirname(d), { recursive: true });
  copyFileSync(join(tpl, src), d);
  log(`created ${dst}`);
}
const keep = join(root, 'docs/changes/.gitkeep');
if (!existsSync(keep)) { mkdirSync(dirname(keep), { recursive: true }); writeFileSync(keep, ''); log('created docs/changes/'); }

// 4. .gitignore
const gi = join(root, '.gitignore');
const need = ['.claude/settings.local.json'];
const cur = existsSync(gi) ? readFileSync(gi, 'utf8') : '';
const add = need.filter((l) => !cur.split(/\r?\n/).includes(l));
if (add.length) { writeFileSync(gi, (cur && !cur.endsWith('\n') ? cur + '\n' : cur) + add.join('\n') + '\n'); log('.gitignore updated'); }

console.log('✓ SDD kit setup completato. Prossimo passo: commit "chore: bootstrap sdd kit" su main, poi prima richiesta in plan mode.');
~~~~~~

### `.claude/kit/templates/change/adr.md`

~~~~~~text
# ADR-NNNN · <Titolo decisione>

| Stato | Data | Change | Supersedes |
|-------|------|--------|------------|
| Proposed | YYYY-MM-DD | CHG-NNN | — |

## Contesto
- <forze in gioco, vincoli; max 4 bullet>

## Opzioni
| Opzione | Pro | Contro |
|---------|-----|--------|
| A — … | … | … |
| B — … | … | … |

## Decisione
**<Opzione scelta>** — <motivazione in 1–2 righe>.

## Conseguenze
- ➕ …
- ➖ …
- Regole derivate: <es. dependency rule, convenzione>
~~~~~~

### `.claude/kit/templates/change/change-spec.md`

~~~~~~text
# CHG-NNN · <Titolo> — Change Spec

| Area funzionale | Attori | Plan | ADR |
|-----------------|--------|------|-----|
| <area> | <ruoli> | [plan.md](plan.md) | [ADR-NNNN](adr/) |

## Requisiti funzionali
| ID | Requisito | Priorità |
|----|-----------|----------|
| FR-NNN-1 | Il sistema deve … | Must |

## Requisiti non funzionali
| ID | Requisito | Metrica |
|----|-----------|---------|
| NFR-NNN-1 | … | p95 < 200ms |

## Acceptance criteria
| AC | FR | Given | When | Then |
|----|----|-------|------|------|
| AC-1 | FR-NNN-1 | … | … | … |

## Regole di business / invarianti
- …

## Out of scope
- …
~~~~~~

### `.claude/kit/templates/change/changelog.md`

~~~~~~text
# CHG-NNN · <Titolo> — Changelog

## R0 — YYYY-MM-DD
### Added
- …
### Changed
- …
### Fixed
- …
### Removed
- …
### Verifica
| Check | Esito |
|-------|-------|
| Build | ✓ |
| Lint | ✓ |
| Test | x/y ✓ · coverage n% |
| AC | n/n |
| Conformità change set | ✓ / delta: … |
| Iterazioni dev⇄verifier | TASK-a: 1 · TASK-b: 2 |

<!-- Rework: aggiungere sezioni "## R<n> — YYYY-MM-DD" in testa con la stessa struttura -->
~~~~~~

### `.claude/kit/templates/change/plan.md`

~~~~~~text
# CHG-NNN · <Titolo> — Plan

| Branch | Stato | Round | Data approvazione | Milestone |
|--------|-------|-------|-------------------|-----------|
| `feature/CHG-NNN-<slug>` | Approved | R0 | YYYY-MM-DD | `CHG-NNN <Titolo>` |

## 1. Obiettivo
- <problema / valore, max 3 bullet>

## 2. Decision Log (intervista)
| Area | Decisione | Fonte | Rationale |
|------|-----------|-------|-----------|
| Funzionale | … | TL | … |
| Architetturale | … | codice/ADR-000X | … |
| Tecnica | … | assunzione | … |

Sezioni N/A: <§ — motivo>

## 3. Specifica (→ change-spec.md)
| ID | Requisito | AC |
|----|-----------|----|
| FR-NNN-1 | … | AC-1, AC-2 |

## 4. Architettura
- Impatto: <layer/bounded context/moduli>
- ADR proposti: `ADR-NNNN <titolo>` — <decisione in 1 riga>
```mermaid
%% opzionale: solo se chiarisce flusso/dipendenze
```

## 5. Change set
| # | File | Op | Classe / Modulo | Metodo — firma | Abstract |
|---|------|----|-----------------|----------------|----------|
| 1 | `src/…/X.ext` | A | `X` (tipo tattico) | `method(a: A, b: B): Result<C, E>` | … |
| 2 | `src/…/Y.ext` | M | `Y` | `other(...)` → firma nuova | … |

## 6. Test plan
| File test | Caso | Tipo | AC |
|-----------|------|------|----|
| `tests/…/X.test.ext` | `should_… when …` | unit | AC-1 |

## 7. Task breakdown (backlog)
| Task | ID backlog | File set | Concern | Size stim. (LOC / file) | Dipende da | Wave | Agent |
|------|-----------|----------|---------|-------------------------|------------|------|-------|
| CHG-NNN · … | TASK-? | #1, #2 | <1 riga> | ~180 / 3 | — | 1 | sdd-developer |
| CHG-NNN · Verifica & chiusura | TASK-? | — | — | — | tutti | — | sdd-verifier |

Review budget (CLAUDE.md §7): ≤ ~400 LOC · ≤ ~10 file · 1 concern. Eccezioni: <task — motivo, oppure "nessuna">.

## 8. Rischi
| Rischio | Prob. | Impatto | Mitigazione |
|---------|-------|---------|-------------|

## 9. Out of scope
- …
~~~~~~

### `.claude/kit/templates/project/adr-index.md`

~~~~~~text
# 🧭 Architecture Decision Records

| ADR | Titolo | Stato | Change | Data |
|-----|--------|-------|--------|------|
~~~~~~

### `.claude/kit/templates/project/CHANGELOG.md`

~~~~~~text
# 📝 Changelog

Formato ispirato a [Keep a Changelog](https://keepachangelog.com/). Una entry per change approvata, la più recente in alto.

<!-- ## [CHG-NNN] <Titolo> — YYYY-MM-DD
### Added
### Changed
### Fixed
### Removed
-->
~~~~~~

### `.claude/kit/templates/project/FUNCTIONAL_SPEC.md`

~~~~~~text
# 📘 Functional Specification

> Specifica funzionale consolidata del sistema. Fonte: change approvate (`docs/changes/`). Ogni requisito riporta la change di origine o di ultima modifica.

## Indice aree
| Area | Requisiti | Ultima change |
|------|-----------|---------------|

<!-- Per area:
## <Area>
### Requisiti
| ID | Requisito | Priorità | Change |
|----|-----------|----------|--------|
### Acceptance criteria
| AC | FR | Given | When | Then |
|----|----|-------|------|------|
### Regole di business
- …
-->

## Deprecated
| ID | Requisito | Rimosso in |
|----|-----------|------------|
~~~~~~

### `.claude/kit/templates/project/README.md`

~~~~~~text
<div align="center">

# <Project Name>

**<Tagline in una riga: cosa fa e per chi>**

[![Build](https://img.shields.io/badge/build-passing-brightgreen)](#)
[![Coverage](https://img.shields.io/badge/coverage-n%25-brightgreen)](#)
[![License](https://img.shields.io/badge/license-<SPDX>-blue)](LICENSE)
[![Spec-Driven](https://img.shields.io/badge/workflow-spec--driven-8A2BE2)](#-development-workflow)

[Features](#-features) · [Quickstart](#-quickstart) · [Architecture](#-architecture) · [Roadmap](docs/ROADMAP.md) · [Contributing](#-contributing)

</div>

---

## ✨ Features
- **<Feature>** — <valore in una riga>

## 🧱 Tech stack
| Layer | Tecnologia |
|-------|------------|
| Language / Runtime | … |
| Framework | … |
| Persistence | … |
| Testing | … |

## 🚀 Quickstart
```bash
# prerequisiti: …
<install>
<build>
<test>
<run>
```

## 🏛️ Architecture
<Stile architetturale in 1 riga> — dettagli in [ADR](docs/adr/).
```mermaid
flowchart LR
  A[Adapter in] --> B[Application] --> C[Domain]
  B --> D[Port out] --> E[Adapter out]
```

## 📁 Project structure
```text
<tree essenziale>
```

## 🔁 Development workflow
Spec-driven: ogni change segue **plan → interview → plan approval → feature branch → dev ⇄ verify → closure report → consolidate**.
| Artefatto | Dove |
|-----------|------|
| Functional spec | [docs/FUNCTIONAL_SPEC.md](docs/FUNCTIONAL_SPEC.md) |
| ADR | [docs/adr/](docs/adr/) |
| Changelog | [docs/CHANGELOG.md](docs/CHANGELOG.md) |
| Roadmap | [docs/ROADMAP.md](docs/ROADMAP.md) |
| Task board | `backlog board` · `backlog browser` |

## 🤝 Contributing
Branch `feature/CHG-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · PR verso `main` dopo approvazione della change.

## 📄 License
<SPDX> — vedi [LICENSE](LICENSE).
~~~~~~

### `.claude/kit/templates/project/ROADMAP.md`

~~~~~~text
# 🗺️ Roadmap

**Avanzamento:** 0/0 change approvate · Change attiva: —

| CHG | Titolo | Stato | Branch | Milestone | Docs |
|-----|--------|-------|--------|-----------|------|

<!-- Riga: | CHG-001 | Project setup | 🔵 In progress | `feature/CHG-001-project-setup` | m-0 | [docs](changes/CHG-001-project-setup/) | -->

**Legenda stati:** 🟡 Planned · 🔵 In progress · 🟣 Awaiting approval · ✅ Approved · merge pending · 🟢 Merged · ⏸ On hold · ❌ Dropped
~~~~~~

### `.claude/kit/templates/report/closure-report.md`

~~~~~~text
## 🏁 CHG-NNN · <Titolo> — Report di chiusura (R<n>)

| Branch | Commit | Diff | Task | Iterazioni dev⇄ver |
|--------|--------|------|------|--------------------|
| `feature/CHG-NNN-<slug>` | `<sha> <msg>` | +A −D in F file | n/n Done | tot (max per task) |

### Requisiti → evidenza
| FR | AC | Test | Esito |
|----|----|------|-------|
| FR-NNN-1 | AC-1 | `tests/…::case` | ✓ |

### Change set eseguito vs plan
| File | Op | Simboli (firma) | Conforme |
|------|----|-----------------|----------|
| `src/…` | A | `X.method(...): R` | ✓ / Δ <motivo> |

### Guida alla review (per task)
| Task | Concern | File set | Size reale (LOC / file) | Stima | Budget |
|------|---------|----------|-------------------------|-------|--------|
| TASK-x · … | … | `src/…`, `tests/…` | 210 / 4 | ~180 / 3 | ✓ / ⚠ eccezione <motivo> |

Review di un task: `git diff main...HEAD -- <file set>`.

### Quality gates
Build ✓ · Lint ✓ · Test x/y · Coverage n% (target t%) · Dependency rules ✓ · ADR ✓

### Deviazioni / debito tecnico / follow-up
- …

### Tracciabilità
Spec · Plan · ADR · Changelog in `docs/changes/CHG-NNN-<slug>/` · Backlog: milestone `CHG-NNN <Titolo>` (`backlog board`)

> ⚠️ Nessun merge eseguito. In attesa di approvazione del tech lead.
~~~~~~

### `.claude/kit/VERSION`

~~~~~~text
1.3.0
~~~~~~

### `.claude/skills/backlog-md/SKILL.md`

~~~~~~text
---
name: backlog-md
description: Convenzioni per gestire milestone e task con la CLI Backlog.md (backlog/) nella pipeline SDD, incluso il tracciamento dei dialoghi developer-verifier-tech lead nei commenti, i verdetti nelle note e il changelog nel final summary.
---

# Backlog.md · Convenzioni SDD

Usa **sempre la CLI** (`backlog ...`), mai l'editing diretto dei file in `backlog/`: la CLI mantiene frontmatter e marker (`SECTION:*`, `AC:*`, `COMMENTS:*`) compatibili con `backlog board`, `backlog browser` e i plugin per IDE.

## Mapping

| SDD | Backlog.md |
|-----|------------|
| Change | milestone `CHG-NNN <titolo>` (`backlog/milestones/m-N - *.md`) |
| Riga del plan §7 | task `CHG-NNN · <titolo>` con `-m`, `-l chg-NNN,<layer>`, `--dep` |
| AC | `--ac` (spunta con `--check-ac N` solo il verifier) |
| Dialogo tra agenti | `--comment` con `--comment-author` |
| Esiti delle verifiche | `--append-notes` (Implementation Notes) |
| Changelog del task | `--final-summary` / `--append-final-summary` |
| Stati | `To Do → In Progress (dev) → In Review (verifier) → Done`; FAIL → `In Progress` |

## Formato dei messaggi (commenti)

| Autore | Prefisso | Contenuto |
|--------|----------|-----------|
| `@sdd-developer` | `[DEV#i]` | `start` · `done: files=<…>; tests=<n pass/n fail>; note=<…>` |
| `@sdd-verifier` | `[VER#i] PASS\|FAIL` | findings `F1 [sev] file:line — atteso/ottenuto` |
| `@tech-lead` | `[TL#R<n>]` | feedback verbatim del tech lead |
| `@sdd-orchestrator` | `[ORC]` | escalation, riapertura, cambio scope |

Note (append-only): `V#i · <data> · PASS|FAIL · build ✓ lint ✓ test 42/42 · AC 1,2 ✓ 3 ✗`.
Final Summary: `R<n>: + <aggiunto>; ~ <modificato>; - <rimosso>` (una riga per round).

## Comandi

```bash
backlog milestone add "CHG-001 Project setup" --description "..."
backlog task create "CHG-001 · Scaffold" -m "CHG-001 Project setup" -l chg-001,infra --type chore --priority high -d "..." --ac "..." --dep TASK-1
backlog task edit TASK-3 -s "In Progress" --comment "[DEV#1] start" --comment-author "@sdd-developer"
backlog task edit TASK-3 -s "In Review" --append-final-summary "R0: + UserService.register" --comment "[DEV#1] done: ..." --comment-author "@sdd-developer"
backlog task edit TASK-3 -s Done --check-ac 1 --check-ac 2 --append-notes "V#1 · PASS · ..." --comment "[VER#1] PASS" --comment-author "@sdd-verifier"
backlog task list --plain -m "CHG-001 Project setup"
backlog task TASK-3 --plain
```

## Multilinea
- bash: `--comment $'riga1\nriga2'`
- PowerShell: stringa con newline reali (here-string `@'…'@` assegnata a una variabile).
- Un `\n` letterale **non** viene convertito.
- Le righe `---` isolate sono riservate nei commenti: non usarle.

## Visualizzazione (tech lead)
`backlog board` (TUI), `backlog browser` (web UI su :6420), `backlog task list --plain -m "<milestone>"`.
~~~~~~

### `.claude/skills/sdd-bootstrap/SKILL.md`

~~~~~~text
---
name: sdd-bootstrap
description: Setup del progetto al primo plan SDD (CLAUDE.md §2 status UNSET). Intervista su stack, TDD, DDD, architettura e tooling; produce il Project Profile e la change CHG-001-project-setup con lo scaffolding.
---

# SDD · Bootstrap (CHG-001)

## Trigger
`CLAUDE.md §2` contiene `status: UNSET`. Il bootstrap si fonde con la prima richiesta: CHG-001 contiene sia il setup sia, se piccola, la prima feature. In caso contrario la feature diventa CHG-002.

## 1. Detection (brownfield)
Se esiste del codice, lancia `sdd-explorer` per inferire linguaggio, framework, build tool, struttura dei layer, test runner, lint e CI. Nell'intervista chiedi solo **conferma** o **delta** rispetto a quanto inferito.

## 2. Setup interview (AskUserQuestion, prima di `sdd-interview`)
Al massimo 3 chiamate da 4 domande ciascuna. Ometti le domande inferibili.

| Round | Domande |
|-------|---------|
| S1 · Prodotto e stack | tipo di prodotto (lib, CLI, API, web app, full-stack, mobile, worker) · linguaggio e runtime con versione · framework principale · mono o multi-repo / monorepo tool |
| S2 · Architettura | stile (layered, clean, hexagonal, modular monolith, microservices, vertical slice) · DDD (no, tactical, strategic+tactical) · persistenza (RDBMS, document, nessuna) e ORM o query builder · API style |
| S3 · Engineering | TDD (sì, test-after, no) e target di coverage · framework di test e tipi (unit, integration, e2e) · lint, format e type-check · CI provider, containerization, licenza, lingua dei docs |

Usa `preview` per mostrare l'albero dei package di ciascuno stile architetturale applicato al linguaggio scelto.

## 3. Output nel plan (CHG-001)
- **Project Profile** (blocco YAML da scrivere in `CLAUDE.md §2` all'esecuzione):

```yaml
status: SET
name: <name>
type: <product type>
language: <lang@version>
runtime: <runtime@version>
frameworks: [<...>]
architecture: <style>            # regole di dipendenza sotto
dependency_rules:
  - "<layer A> -> <layer B> consentito"
  - "<layer B> -> <layer A> vietato"
ddd: <no|tactical|strategic+tactical>
tdd: <true|false>
coverage_target: <n%>
test: { framework: <...>, types: [unit, integration] }
commands:                          # usati da developer e verifier
  install: "<cmd>"
  build: "<cmd>"
  test: "<cmd>"
  test_scoped: "<cmd con placeholder {path}>"
  lint: "<cmd>"
  format: "<cmd>"
source_layout: { src: "<path>", tests: "<path>" }
naming: { files: <convention>, classes: PascalCase, ... }
error_model: <exceptions|result>
docs_language: it
license: <SPDX>
ci: <provider|none>
```

- ADR obbligatori: `ADR-0001` stack e runtime, `ADR-0002` stile architetturale e regole di dipendenza, `ADR-0003` strategia di test (TDD sì/no). Gli ADR per DDD e persistenza si aggiungono se applicabili.
- Change set: scaffolding (manifest, config di build, lint, test, cartelle per layer, `.gitignore`, eventuale CI), più uno *walking skeleton* testato (1 test verde end-to-end sul layer più esterno).

## 4. Esecuzione (in Fase 4, task dedicati)
1. Scrivi il blocco Profile in `CLAUDE.md` tra `SDD:PROFILE:BEGIN/END`.
2. Applica lo scaffolding, poi verifica che `commands.build`, `commands.test` e `commands.lint` siano verdi.
3. Rigenera `README.md` da `.claude/kit/templates/project/README.md`.
4. In `backlog/config.yml` imposta `project_name` ed estendi `labels` con i layer architetturali.
~~~~~~

### `.claude/skills/sdd-change-init/SKILL.md`

~~~~~~text
---
name: sdd-change-init
description: Fase 3 SDD, subito dopo l'approvazione del plan. Crea il feature branch, la cartella docs/changes/CHG-NNN-slug (change-spec, ADR, plan, changelog), la milestone e i task backlog.md, e aggiorna la ROADMAP.
---

# SDD · Change init

## 1. CHG-ID
```bash
ls docs/changes | grep -oE '^CHG-[0-9]{3}' ; git branch --list 'feature/CHG-*'
```
`NNN = max + 1` (001 se vuoto). Slug kebab-case di al massimo 5 parole.
ADR: `NNNN = max(docs/adr/ADR-*, docs/changes/*/adr/ADR-*) + 1`.

## 2. Branch
- Il working tree deve essere pulito; se non lo è, fermati e chiedi al tech lead.
- Se il repo non ha commit: commit del kit `chore: bootstrap sdd kit` su `main`.
- `git switch main && git switch -c feature/CHG-NNN-<slug>`. Se il tech lead ha indicato un'altra base, usa quella.

## 3. Docs della change (delegabile a `sdd-doc-keeper`, in parallelo al §4)
`docs/changes/CHG-NNN-<slug>/`:

| File | Template | Contenuto |
|------|----------|-----------|
| `change-spec.md` | `templates/change/change-spec.md` | FR, NFR, AC, out of scope (dal plan §3) |
| `adr/ADR-NNNN-<slug>.md` | `templates/change/adr.md` | uno per decisione architetturale (plan §4), stato `Proposed` |
| `plan.md` | — | plan approvato **verbatim**, con l'header metadata del template |
| `changelog.md` | `templates/change/changelog.md` | sezioni vuote, compilate in Fase 4 |

## 4. Backlog (skill `backlog-md`)
1. `backlog milestone add "CHG-NNN <titolo>" --description "<obiettivo 1 riga> · docs/changes/CHG-NNN-<slug>/"`
2. Un task per ogni riga del plan §7, nell'ordine topologico:
   ```bash
   backlog task create "CHG-NNN · <task>" -m "CHG-NNN <titolo>" -l chg-NNN,<layer> --type <feature|fix|refactor|chore|docs|test> \
     --priority <high|medium|low> -d "<scope + file set> · concern: <…> · size stim.: <LOC>/<file>" --ac "<AC-n ...>" --dep <TASK-x> \
     --ref docs/changes/CHG-NNN-<slug>/plan.md
   ```
3. Task finale `CHG-NNN · Verifica & chiusura` con `--dep` su tutti gli altri task. Raccoglie la verifica globale, il feedback del tech lead e i round di rework.
4. Annota nel plan (tabella §7) gli ID `TASK-x` reali.

## 5. ROADMAP
In `docs/ROADMAP.md` aggiungi o aggiorna la riga della change con stato `🔵 In progress`.

## 6. Nessun commit qui
Il primo commit della change avviene al PASS globale (Fase 4), così da minimizzare i commit.
~~~~~~

### `.claude/skills/sdd-closure/SKILL.md`

~~~~~~text
---
name: sdd-closure
description: Fase 5 SDD. Presenta al tech lead il report di chiusura della change (dopo la verifica globale PASS) e raccoglie l'approvazione o le richieste di modifica. Mai merge verso main.
---

# SDD · Closure

1. Compila il report da `.claude/kit/templates/report/closure-report.md` usando i dati reali: diff stat, esiti dei test, backlog, iterazioni.
2. Mostralo **in chat** (non serve un file: la traccia persistente sta in `changelog.md` e nel backlog).
3. Chiudi con `AskUserQuestion`:
   - `Approva change (Raccomandato)` → Fase 6 (`sdd-consolidate`).
   - `Richiedi modifiche` → il tech lead descrive le modifiche (via "Other" o nel messaggio successivo), poi `sdd-execute` §5 Rework con `R += 1`.
   - `Sospendi` → ROADMAP `⏸ On hold`, nessuna altra azione.
4. Imposta il task `Verifica & chiusura` su `In Review` finché il tech lead non approva.
5. **Non eseguire merge né push.** Dopo la consolidazione suggerisci soltanto il comando di merge.
~~~~~~

### `.claude/skills/sdd-consolidate/SKILL.md`

~~~~~~text
---
name: sdd-consolidate
description: Fase 6 SDD, dopo l'approvazione della change da parte del tech lead. Riporta change-spec, ADR e changelog della change nei docs generali, aggiorna ROADMAP e README, chiude il backlog ed esegue il commit sul feature branch.
---

# SDD · Consolidate

Delegabile a `sdd-doc-keeper` con input `CHG-NNN-<slug>`.

| Target | Azione |
|--------|--------|
| `docs/FUNCTIONAL_SPEC.md` | Merge degli FR e AC per area funzionale. I requisiti modificati vengono riscritti in place con il tag `(CHG-NNN)`; quelli rimossi vanno nella sezione `Deprecated`. Nessuna duplicazione. |
| `docs/adr/` | Copia `adr/ADR-*.md` cambiando lo stato in `Accepted`. Gli ADR sostituiti passano a `Superseded by ADR-XXXX`. Aggiorna l'indice `docs/adr/README.md`. In caso di collisione di numero (branch paralleli), rinumera e aggiorna i riferimenti. |
| `docs/CHANGELOG.md` | Nuova entry in testa: `## [CHG-NNN] <titolo> — YYYY-MM-DD`, con Added/Changed/Fixed/Removed condensati da `changelog.md` (tutti i round). |
| `docs/ROADMAP.md` | Riga della change → `✅ Approved · merge pending`; aggiorna il contatore di avanzamento. |
| `README.md` | Aggiorna features, stack, quickstart e architettura se la change li tocca. Stile del template `templates/project/README.md`. |
| Backlog | Task `Verifica & chiusura` → `Done`, Final Summary `Approvata dal TL il YYYY-MM-DD, round R<n>`. |

Poi:
1. `git add -A && git commit -m "docs(CHG-NNN): consolidate"`
2. Comunica al tech lead che il branch è pronto, suggerendo (senza eseguirli):
   `git switch main && git merge --no-ff feature/CHG-NNN-<slug>`
3. Dopo il merge (al prossimo resume su `main`, se il branch risulta mergiato): ROADMAP → `🟢 Merged` e `backlog milestone archive "CHG-NNN <titolo>"`. Questo aggiornamento confluisce nel commit della change successiva.
~~~~~~

### `.claude/skills/sdd-execute/SKILL.md`

~~~~~~text
---
name: sdd-execute
description: Fase 4 SDD (e rework 5b). Orchestrazione dello sviluppo per wave parallele di sdd-developer, loop di verifica con sdd-verifier tracciato su backlog.md, verifica globale e commit della change sul feature branch.
---

# SDD · Execute ⇄ Verify

## 0. Precondizioni
Branch `feature/CHG-NNN-*` attivo, cartella della change presente, task backlog creati. In rework: `R = n` (round), feedback già registrato (§5).

## 1. Pianificazione delle wave
Dal plan §7 costruisci il DAG dei task. Una wave è un insieme di task con dipendenze soddisfatte **e** file set disgiunti. Il task `Verifica & chiusura` resta sempre fuori dalle wave.

## 2. Wave loop
Per ogni wave, **in un unico messaggio** lancia un `Agent(subagent_type: "sdd-developer")` per ciascun task. Prompt minimo:
```
TASK: TASK-x · CHG: CHG-NNN-<slug> · ITER: i · ROUND: R<n>|R0
SCOPE FILES: <elenco esclusivo>
PLAN ROWS: <righe della tabella change set pertinenti>
AC: <AC-n...>
FINDINGS DA RISOLVERE: <solo per i > 1, dal [VER#i-1]>
```
Al ritorno di ogni developer lancia `sdd-verifier` sullo stesso task (i verifier di task diversi vanno in parallelo).
- `PASS` → il task è Done (lo imposta il verifier).
- `FAIL` → `i += 1` e riavvia il developer con i findings. Se `i > 3`, fermati: `AskUserQuestion` al tech lead con i findings residui e le opzioni (accetta il debito tecnico, cambia approccio, ridimensiona lo scope).
- `OVERSIZE` dal developer, o finding di review budget dal verifier → `AskUserQuestion` al tech lead: `Split del task (Raccomandato)` (mini change set con i nuovi task `CHG-NNN · <task> · <parte>`, plan §7 aggiornato con una sezione `## Rev`) · `Eccezione motivata` (registrata nel plan §7) · `Ridimensiona lo scope`.

L'orchestratore non modifica il codice: delega sempre ai developer.

## 3. Verifica globale
A wave completate, `sdd-verifier` in modalità `GLOBAL` sul task `Verifica & chiusura`:
- `commands.build`, `commands.lint` e `commands.test` (suite completa) del Profile.
- Matrice FR → AC → test.
- Conformità: `git diff --stat main...HEAD` più i file untracked confrontati con la tabella change set (file mancanti o extra, firme divergenti).
- Rispetto delle `dependency_rules`; ADR rispettati.

Esito `FAIL` → crea o riapri i task interessati e torna al §2.

## 4. Chiusura della fase
1. Compila `docs/changes/<CHG>/changelog.md` (Added, Changed, Fixed, Removed più la tabella Verifica), sezione `R0` o `R<n>`.
2. Commit:
   - R0: `git add -A && git commit -m "feat(CHG-NNN): <titolo>"`
   - rework: `git commit -m "fix(CHG-NNN): rework R<n> <sintesi>"`
3. Passa alla skill `sdd-closure`.

## 5. Rework (Fase 5b)
1. Registra il feedback: `backlog task edit <closure-task> --comment "[TL#R<n>] <feedback>" --comment-author "@tech-lead"`. Riporta lo stesso commento sui task impattati.
2. Classifica il feedback:
   - **Fix in scope**: riapri i task esistenti (`-s "To Do"`).
   - **Delta di scope**: mostra un mini change set (stessa tabella del plan) e chiedi conferma con `AskUserQuestion`, poi crea i nuovi task `CHG-NNN · R<n> · <task>` con label `rework`, ciascuno entro il review budget di CLAUDE.md §7.
3. Aggiorna `change-spec.md`, `plan.md` e gli ADR con una sezione `## Rev R<n>` (solo i delta), quindi riparti dal §1.
~~~~~~

### `.claude/skills/sdd-interview/SKILL.md`

~~~~~~text
---
name: sdd-interview
description: Fase 1 SDD. Intervista strutturata del tech lead (funzionale, architetturale, tecnica) tramite AskUserQuestion durante il plan mode, prima di proporre il plan. Si usa per ogni nuova richiesta di change.
---

# SDD · Interview

## Precondizioni
- Plan mode attivo e Fase 0 completata: context map prodotta da `sdd-explorer` (sui progetti greenfield può essere vuota).
- Se `CLAUDE.md §2 status: UNSET`, esegui **prima** la sezione Setup della skill `sdd-bootstrap`.

## Protocollo
1. Per ogni sezione, nell'ordine **Funzionale → Architetturale → Tecnica**:
   - Scarta le domande la cui risposta è già nella richiesta, nel codice, nel §2 Profile, negli ADR o in `docs/FUNCTIONAL_SPEC.md`. Raccogli le assunzioni.
   - Se la sezione non è applicabile (es. un refactor puro senza impatto funzionale), saltala e annotalo per il plan: `§<Sezione>: N/A — <motivo>`.
   - Fai **una** chiamata `AskUserQuestion` per sezione (al massimo 4 domande). Una seconda chiamata è ammessa solo se le risposte aprono punti bloccanti.
2. Regole per le domande:
   - `header` è il nome della sezione abbreviato più il tema (es. `Arch·Persist`).
   - Da 2 a 4 opzioni. L'opzione raccomandata va per prima con il suffisso `(Raccomandato)`.
   - La `description` di ogni opzione indica il trade-off tecnico concreto: complessità, accoppiamento, costo di cambio, impatto sui test.
   - Usa `preview` per confrontare alternative di codice, layout di package o firme.
   - Usa `multiSelect` solo per scelte additive (es. tipi di test, NFR).
   - Non chiedere mai cose che puoi verificare da solo.
3. Chiusura: costruisci la **Decision Log** che confluirà nel plan (§2 del template plan).

| Area | Decisione | Fonte (TL / codice / assunzione) | Rationale |

## Question bank (seleziona solo le domande pertinenti)

**Funzionale**
- Attori e ruoli; casi d'uso primari e secondari.
- Regole di business e invarianti; stati e transizioni.
- Edge case, error handling lato utente, idempotenza.
- AC misurabili; NFR funzionali (i18n, a11y, audit).
- Dati: entità, ciclo di vita, retention, privacy.
- Out of scope esplicito.

**Architetturale**
- Collocazione nel modello: bounded context o modulo, layer coinvolti.
- Pattern: CQRS, event-driven, saga, outbox, ports & adapters.
- Integrazione: sync o async, contratto (REST, GraphQL, gRPC, eventi), versioning.
- Persistenza: modello, confini transazionali, consistenza (strong o eventual), migrazioni.
- Cross-cutting: authn/authz, osservabilità (log, metriche, trace), resilienza (retry, circuit breaker), caching.
- Impatto su ADR esistenti: estende, sostituisce o è in conflitto.

**Tecnica**
- Librerie nuove e relativa licenza; versioni.
- Modello di errore (exception o Result/Either); validazione.
- Strategia di test: unit, integration, contract, e2e; fixture; test double.
- Performance budget; concorrenza.
- Feature flag; backward compatibility; strategia di rollout.
- Tooling: lint, format, codegen.
~~~~~~

### `.claude/skills/sdd-kit-evolve/SKILL.md`

~~~~~~text
---
name: sdd-kit-evolve
description: Modifica in corso della pipeline SDD stessa (fasi, regole, skill, agent, template, convenzioni), anche a change attiva. Classifica la richiesta (override di progetto o evoluzione del kit), propone un delta tabellare, applica dopo l'approvazione, incrementa la versione del kit e rigenera SETUP_PROMPT.it.md. Si usa quando il tech lead chiede di cambiare come funziona il workflow, non il prodotto.
---

# SDD · Kit evolution

## Trigger
Il tech lead chiede di cambiare **il modo di lavorare**: una fase, un gate, il formato di un artefatto, un agent, una skill, una convenzione git o backlog. Vale in qualunque momento, anche a metà di una change.
Una richiesta che riguarda il prodotto segue invece la pipeline normale (Fase 0).

## 1. Classificazione dello scope
Se lo scope non è esplicito, chiedilo con `AskUserQuestion`:

| Scope | Dove si scrive | Propagato in SETUP_PROMPT | Bump di versione |
|-------|----------------|---------------------------|------------------|
| **Evoluzione del kit** (Raccomandato se la regola è generale) | `CLAUDE.md` §0–§8 e §10, `.claude/{skills,agents,kit}/**` | sì | sì |
| **Override di progetto** | solo `CLAUDE.md §9` | no (il generatore azzera §9) | no |
| **Una tantum** | nulla (vale per la sessione o la change corrente) | no | no |

## 2. Delta proposal
Mostra al tech lead:

| # | File kit | Sezione | Op | Abstract del delta |
|---|----------|---------|----|--------------------|
| 1 | `.claude/skills/sdd-execute/SKILL.md` | §2 Wave loop | M | max iterazioni 3 → 5 |

più:
- **Bump**: `MAJOR` (state machine o formato artefatti incompatibile) · `MINOR` (nuova skill, agent, fase o sezione) · `PATCH` (wording, chiarimenti).
- **Impatto sulla change attiva**: da quale fase ha effetto, artefatti già prodotti da migrare (sì/no).

Approvazione con `AskUserQuestion`: `Applica (Raccomandato)` · `Modifica il delta` · `Annulla`. Per delta MAJOR usa il plan mode.

## 3. Applicazione

| Contesto | Branch | Commit |
|----------|--------|--------|
| Change attiva (`feature/CHG-*`) | stesso branch: il kit evolve insieme alla change | `chore(kit): <sintesi>`, separato dai commit `feat`/`fix` |
| Nessuna change attiva | `kit/<slug>` da `main` | `chore(kit): <sintesi>` |

1. Applica i delta. Mantieni coerenti i riferimenti incrociati: tabella §3 di `CLAUDE.md`, sezione "Kit structure" del README, nomi di skill e agent.
2. Aggiorna `.claude/kit/VERSION` (semver) e aggiungi in testa a `.claude/kit/KIT_CHANGELOG.md` la entry `## vX.Y.Z — YYYY-MM-DD` con Added, Changed e Removed.
3. Rigenera il bundle con la skill `sdd-setup-prompt`: la validazione dei riferimenti deve passare.
4. Esegui un unico commit che contenga delta, VERSION, KIT_CHANGELOG e SETUP_PROMPT.

## 4. Hot reload (change attiva)
- Prima della fase successiva rileggi i file del kit modificati: `CLAUDE.md` è caricato a inizio sessione, quindi le regole nuove vanno rilette esplicitamente.
- Traccia l'evento sul task di chiusura: `backlog task edit <closure-task> --comment "[ORC] kit vX.Y.Z: <sintesi> · effetto da Fase N" --comment-author "@sdd-orchestrator"`.
- Migra gli artefatti già prodotti (es. un template cambiato) solo se il tech lead lo conferma.

## 5. Propagazione ad altri progetti
Nel progetto target: `Esegui @SETUP_PROMPT.it.md`. Il prompt rileva `.claude/kit/VERSION` ed esegue un **upgrade** che preserva §2 Profile e §9 Override.
~~~~~~

### `.claude/skills/sdd-plan-proposal/SKILL.md`

~~~~~~text
---
name: sdd-plan-proposal
description: Fase 2 SDD. Compone il plan da sottoporre al tech lead via ExitPlanMode, con le tabelle obbligatorie di change set (file, classi, metodi, firme, abstract), test plan e task breakdown parallelizzabile.
---

# SDD · Plan proposal

## Input
Context map (Fase 0), Decision Log (Fase 1), §2 Profile e ADR vigenti. Per change non banali delega la bozza del change set a `sdd-architect` passandogli tutto l'input. Tu validi e rifinisci.

## Regole
- Il plan è indirizzato al tech lead: tecnico, denso, senza prosa introduttiva.
- La **tabella change set è obbligatoria e completa**: ogni file creato, modificato o cancellato, con ogni classe e ogni metodo pubblico o rilevante con **firma completa** nella sintassi del linguaggio (tipi parametri, tipo di ritorno, generics, async, eccezioni o Result).
- La tabella test è obbligatoria se `tdd: true` o se i test sono richiesti; altrimenti basta una riga riassuntiva per file di test.
- I task del breakdown devono avere file set disgiunti all'interno della stessa wave.
- Ogni task rispetta il **review budget** di CLAUDE.md §7 (o §9) e dichiara concern e size stimata; le eccezioni vanno motivate sotto la tabella §7 del plan.
- Il CHG-ID è provvisorio (`CHG-NNN` calcolato come da `sdd-change-init` §1).
- Struttura: `.claude/kit/templates/change/plan.md`. Il plan approvato diventa `plan.md` della change **senza riscritture**.

## Checklist prima di `ExitPlanMode`
- [ ] Ogni FR ha almeno un AC; ogni AC è coperto da almeno un test (o motivato N/A).
- [ ] Ogni riga del change set rispetta le `dependency_rules` del Profile.
- [ ] Gli ADR proposti hanno alternative e conseguenze.
- [ ] Le wave non hanno sovrapposizioni di file.
- [ ] Ogni task è entro il review budget (LOC, file, 1 concern) oppure ha un'eccezione motivata.
- [ ] Sezioni dell'intervista N/A dichiarate.
- [ ] Rischi e out of scope esplicitati.
~~~~~~

### `.claude/skills/sdd-setup-prompt/SKILL.md`

~~~~~~text
---
name: sdd-setup-prompt
description: Rigenera SETUP_PROMPT.it.md, il bundle self-contained del kit SDD per installare o aggiornare la pipeline in altri progetti, dai file correnti del kit. Valida i riferimenti a skill e agent. Con --check verifica soltanto che il bundle sia aggiornato.
argument-hint: "[--check]"
---

# SDD · Setup prompt

Comando: `/sdd-setup-prompt` (rigenera) oppure `/sdd-setup-prompt --check` (verifica soltanto).

1. Esegui `node .claude/kit/build-setup-prompt.mjs $ARGUMENTS`.
   - Exit `1` con `missing reference` → un nome di skill o agent citato in `CLAUDE.md` non esiste. Correggi e rilancia.
   - Exit `1` con `stale` (solo `--check`) → il bundle non è aggiornato. Rigeneralo senza `--check`.
2. Riporta in tabella: versione del kit, numero di file, hash del bundle, `git diff --stat -- SETUP_PROMPT.it.md`.
3. Commit:
   - se l'invocazione fa parte di `sdd-kit-evolve`, il bundle entra nel commit di quell'evoluzione;
   - se è standalone, `chore(kit): regenerate setup prompt` sul branch corrente. Se il branch corrente è `main`, crea prima `kit/regenerate-setup-prompt`.

Il bundle è deterministico, senza date né dati di progetto: §2 Profile e §9 Override vengono azzerati. Due run sugli stessi file producono lo stesso output.
~~~~~~

### `CLAUDE.md`

~~~~~~text
# CLAUDE.md — Spec-Driven Development Kit

> SDD Kit (versione in `.claude/kit/VERSION`) · pipeline agnostica rispetto a stack e architettura. Il profilo del progetto è in §2.

## 0. Precedenza delle istruzioni

1. Le istruzioni esplicite del tech lead nella sessione corrente hanno **sempre** la priorità (override puntuale).
2. §9 Override persistenti.
3. §2 Project Profile.
4. Questo kit (§1, §3–§8) più skill, agent e template in `.claude/`.

Un override vale per la change o la sessione corrente. Diventa persistente solo se il tech lead dice "sempre", "d'ora in poi" o "ricorda": in quel caso registralo in §9.
Se la richiesta modifica **la pipeline in generale** (e non solo questo progetto), è un'evoluzione del kit: vedi §10.

## 1. Ruolo e registro

- Interlocutore: **tech lead**. Tu operi come solution architect, software architect e full-stack developer senior.
- Registro: altissimo tecnicismo, in italiano, con la terminologia tecnica inglese dove è standard. Niente divulgazione, niente filler, niente riepiloghi ridondanti.
- Ogni proposta di modifica scende a livello di **file → classe/modulo → metodo con firma completa → abstract**, più i test quando il TDD è attivo o vengono richiesti.
- Gli artefatti (spec, ADR, plan, changelog, report) sono **schematici**: tabelle e bullet, una riga per concetto.

## 2. Project Profile

<!-- SDD:PROFILE:BEGIN -->
status: UNSET   # UNSET → il primo plan include il bootstrap (skill sdd-bootstrap)
<!-- SDD:PROFILE:END -->

## 3. Pipeline (state machine)

Non serve alcun comando dedicato. **Ogni richiesta di change in plan mode avvia la Fase 0.** Se una richiesta di change arriva fuori dal plan mode, entra in plan mode (`EnterPlanMode`). Le domande semplici e gli override espliciti ("fallo direttamente") sono esenti.

| # | Fase | Trigger | Skill | Agent | Output |
|---|------|---------|-------|-------|--------|
| 0 | Intake | richiesta in plan mode | — | `sdd-explorer` ×N ∥ | context map |
| 1 | Interview | intake completato | `sdd-interview` (+`sdd-bootstrap` se profile UNSET) | main thread (`AskUserQuestion`) | decisioni |
| 2 | Plan proposal | intervista chiusa | `sdd-plan-proposal` | `sdd-architect` (opz.) | `ExitPlanMode` |
| 3 | Change init | plan **approvato** | `sdd-change-init` | `sdd-doc-keeper` | branch, `docs/changes/CHG-*`, milestone e task backlog |
| 4 | Execute + Verify | init completato | `sdd-execute` | `sdd-developer` ×N ∥ ⇄ `sdd-verifier` | codice, test, trace backlog, commit |
| 5 | Closure | verifica globale PASS | `sdd-closure` | — | report di chiusura → attesa approvazione |
| 5b | Rework | feedback del tech lead | `sdd-execute` (rework) | come Fase 4 | torna a 4, **stesso branch** |
| 6 | Consolidate | change **approvata** | `sdd-consolidate` | `sdd-doc-keeper` | docs generali, ROADMAP, README, commit |

Skill trasversali: `backlog-md` (convenzioni CLI e tracciamento) · `sdd-kit-evolve` (modifica della pipeline, §10) · `sdd-setup-prompt` (comando `/sdd-setup-prompt`).

**Resume**: a inizio sessione, se il branch corrente è `feature/CHG-*`, leggi `docs/changes/<CHG>/plan.md` e `backlog task list --plain -m "<CHG>"` e riprendi dalla fase in cui la change è rimasta.

## 4. Convenzioni

| Elemento | Formato |
|----------|---------|
| Change ID | `CHG-NNN` (3 cifre, progressivo) + slug kebab-case di al massimo 5 parole |
| Branch | `feature/CHG-NNN-<slug>` creato da `main` |
| Cartella change | `docs/changes/CHG-NNN-<slug>/` → `change-spec.md`, `plan.md`, `changelog.md`, `adr/ADR-NNNN-<slug>.md` |
| ADR | numerazione globale `ADR-NNNN`, stato `Proposed → Accepted → Superseded by ADR-XXXX` |
| Requisiti | `FR-<CHG>-<n>` funzionali, `NFR-<CHG>-<n>` non funzionali, `AC-<n>` in Given/When/Then |
| Backlog | 1 change = 1 milestone `CHG-NNN <titolo>`; task etichettati `chg-NNN`; l'ultimo task è sempre `CHG-NNN · Verifica & chiusura` |
| Template | `.claude/kit/templates/{change,project,report}/` |
| Docs generali | `docs/FUNCTIONAL_SPEC.md`, `docs/CHANGELOG.md`, `docs/adr/`, `docs/ROADMAP.md`, `README.md` |

## 5. Git policy (hard rules)

- **Mai merge verso `main`, mai push**, salvo richiesta esplicita del tech lead. Il merge lo fa il tech lead.
- Mai commit su `main`. Unica eccezione: il commit iniziale del kit (`chore: bootstrap sdd kit`).
- Tutto il lavoro successivo all'approvazione del plan avviene sul feature branch della change.
- Commit minimi, messaggi brevi in Conventional Commits:
  - `feat(CHG-NNN): <titolo>`: implementazione, test, docs della change e backlog, al primo PASS globale.
  - `fix(CHG-NNN): rework R<n> <sintesi>`: un commit per ogni round di rework.
  - `docs(CHG-NNN): consolidate`: dopo l'approvazione.
  - `chore(kit): <sintesi>`: evoluzione del kit, sul branch della change attiva oppure su `kit/<slug>` creato da `main`.
- Solo l'orchestratore (main thread) esegue i commit. I subagent non eseguono mai `git commit`, `switch`, `merge` o `push`.

## 6. Parallelismo

- Fase 0: fino a 3 `sdd-explorer` in parallelo, ciascuno su un'area distinta del codice.
- Fase 4: task senza dipendenze reciproche **e** con file set disgiunti formano una *wave*. Lancia un `sdd-developer` per task nello stesso messaggio. I verifier per task possono girare in parallelo.
- In caso di conflitto sui file → serializza. Mai due agenti sullo stesso file.

## 7. Quality gates

- Loop dev ⇄ verifier: al massimo **3 iterazioni** per task. Oltre, escala al tech lead con `AskUserQuestion`.
- Un task è Done solo con verdetto PASS di `sdd-verifier` e tutti gli AC spuntati.
- **Review budget** per task, così che ogni task resti reviewabile da un umano in una sola sessione:

  | Vincolo | Default |
  |---------|---------|
  | LOC modificate (added + deleted, test inclusi) | ≤ ~400 |
  | File toccati | ≤ ~10 |
  | Concern | 1 solo (un motivo di cambiamento: niente refactor + feature nello stesso task) |
  | Esclusi dal conteggio | lockfile, codice generato, snapshot, fixture binarie |

  Il plan stima la size di ogni task; lo sforamento è ammesso solo come eccezione motivata nel plan §7. Il verifier misura la size reale sul file set del task. Soglie diverse per il progetto → §9.
- Verifica globale prima della closure: build, lint, suite di test completa, matrice di copertura AC → test, conformità del diff alla tabella change set del plan, regole architetturali del §2.
- Ogni iterazione è tracciata nel task backlog (vedi skill `backlog-md`): commenti `[DEV#i]`, `[VER#i]`, `[TL#R<n>]`, verdetti nelle Implementation Notes, changelog nel Final Summary.

## 8. Artefatti: stile

- Tabelle prima della prosa. Al massimo una riga per decisione o requisito.
- Nessuna duplicazione: il plan referenzia gli FR della spec, l'ADR referenzia gli FR e il plan.
- Le firme si scrivono nella sintassi del linguaggio del §2.

## 9. Override persistenti

<!-- SDD:OVERRIDES:BEGIN -->
_(nessuno)_
<!-- SDD:OVERRIDES:END -->

## 10. Evoluzione della pipeline

- La pipeline si può modificare **in qualunque momento**, anche a change attiva → skill `sdd-kit-evolve`. Il flusso è: classificazione dello scope (kit, override, una tantum) → delta tabellare → approvazione → applicazione → bump di `.claude/kit/VERSION` → `KIT_CHANGELOG.md` → rigenerazione del bundle.
- Le modifiche fatte a metà di una change hanno effetto dalla fase successiva: rileggi i file modificati e traccia `[ORC] kit vX.Y.Z` sul task di chiusura.
- `/sdd-setup-prompt` rigenera `SETUP_PROMPT.it.md`; `/sdd-setup-prompt --check` ne verifica l'allineamento. Il bundle è deterministico e azzera §2 e §9.
- `SETUP_PROMPT.it.md` installa il kit sui progetti nuovi e aggiorna quelli esistenti (modalità upgrade, che preserva §2 e §9).
~~~~~~
