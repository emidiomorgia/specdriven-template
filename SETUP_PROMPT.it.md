# SDD Kit v3.0.1 — Setup Prompt

> Prompt self-contained per **installare o aggiornare** la pipeline Spec-Driven Development in un progetto, agnostica rispetto a stack e architettura.
> **Uso**: apri Claude Code nella root del progetto e scrivi `Esegui @SETUP_PROMPT.it.md`.
> Generato da `/sdd-setup-prompt` (`node .claude/kit/build-setup-prompt.mjs`). Non modificarlo a mano. Bundle `02e60d1940b9` · 34 file.

## Istruzioni per Claude

Determina la modalità: **install** se `.claude/kit/VERSION` non esiste, altrimenti **upgrade** (confronta la versione installata con v3.0.1; se è uguale o superiore, fermati e riporta lo stato). Esegui in ordine, senza plan e senza intervista: il setup di prodotto avviene al primo plan con la skill `sdd-bootstrap`.

1. **Preflight**: verifica `git --version`, `node --version` (>= 18) e `backlog --version`. Se la CLI Backlog.md manca, chiedi conferma e installala con `npm i -g backlog.md`.
2. **Branch**: in upgrade, se il working tree non è pulito fermati. Lavora su `kit/upgrade-v3.0.1` creato da `main`, mai direttamente su `main`.
3. **Scrittura**: crea o sovrascrivi **verbatim** ogni file della sezione *Files*. Il contenuto è quello compreso tra le fence `~~~~~~`. Eccezioni:
   - `CLAUDE.md`: in upgrade **preserva** i blocchi `SDD:PROFILE` e `SDD:OVERRIDES` esistenti; in install, se esiste già un `CLAUDE.md` non-kit, sposta le sue istruzioni in §9 Override.
   - **Migrazione del Profile** (solo upgrade): applica al Profile preservato ogni sezione `### Migration` di `.claude/kit/KIT_CHANGELOG.md` per le versioni successive a quella installata, in ordine crescente. Un valore non mappabile non si indovina mai: chiedilo al tech lead con `AskUserQuestion`.
   - File del kit presenti nel progetto ma assenti dal bundle (es. skill rimosse): elencali e chiedi conferma prima di cancellarli. Non toccare mai skill e agent non `sdd-*` né `backlog-md`.
4. **Setup**: `node .claude/kit/setup.mjs` (idempotente: git, backlog, scheletro docs, .gitignore).
5. **Verifica**: `node .claude/kit/build-setup-prompt.mjs --check` deve dare exit 0. Il confronto è esatto perché §2 e §9 vengono neutralizzati.
6. **Commit**:
   - install su `main`: `chore: bootstrap sdd kit` (unica eccezione al divieto di commit su main);
   - upgrade su branch: `chore(kit): upgrade to v3.0.1`, senza merge.
7. **Report**: tabella dei file `A/M/D`, versione da → a, estratto di `.claude/kit/KIT_CHANGELOG.md` per le versioni nuove, e il prossimo passo (plan mode + `/sdd-bootstrap` per un nuovo progetto, oppure merge manuale del branch di upgrade).

## Manifest

| File | sha256/12 |
|------|-----------|
| `.claude/agents/sdd-architect.md` | `77cafc4cefda` |
| `.claude/agents/sdd-developer.md` | `e01d07fda686` |
| `.claude/agents/sdd-doc-keeper.md` | `a5b83c02df2d` |
| `.claude/agents/sdd-explorer.md` | `fa33e2808eab` |
| `.claude/agents/sdd-verifier.md` | `2f42388d581d` |
| `.claude/kit/build-setup-prompt.mjs` | `38ea9685fe8f` |
| `.claude/kit/KIT_CHANGELOG.md` | `9fa149e7ebbd` |
| `.claude/kit/scripts/sdd-sprints.mjs` | `5f80d552297d` |
| `.claude/kit/setup.mjs` | `410d0033a0b7` |
| `.claude/kit/templates/project/adr-index.md` | `f286990eeacd` |
| `.claude/kit/templates/project/CHANGELOG.md` | `f4f1b47110d8` |
| `.claude/kit/templates/project/FUNCTIONAL_SPEC.md` | `049504d71173` |
| `.claude/kit/templates/project/README.md` | `ee83f585511f` |
| `.claude/kit/templates/project/ROADMAP.md` | `6ab195e6686b` |
| `.claude/kit/templates/report/closure-report.md` | `249ab29d3d83` |
| `.claude/kit/templates/userstory/adr.md` | `dab7619fce00` |
| `.claude/kit/templates/userstory/changelog.md` | `10e32941521f` |
| `.claude/kit/templates/userstory/plan.md` | `74c048ba09ac` |
| `.claude/kit/templates/userstory/userstory-spec.md` | `abef1d325032` |
| `.claude/kit/VERSION` | `892bef45a1a5` |
| `.claude/skills/backlog-md/SKILL.md` | `9e9222deb09a` |
| `.claude/skills/sdd-bootstrap/SKILL.md` | `71215ae494ea` |
| `.claude/skills/sdd-closure/SKILL.md` | `3fdc6944ff99` |
| `.claude/skills/sdd-consolidate/SKILL.md` | `a1cd2cfab20d` |
| `.claude/skills/sdd-design-review/SKILL.md` | `8750a56bd0b5` |
| `.claude/skills/sdd-execute/SKILL.md` | `e3891ed92587` |
| `.claude/skills/sdd-idea/SKILL.md` | `4db04b95ba24` |
| `.claude/skills/sdd-interview/SKILL.md` | `c3b38f3b3f6d` |
| `.claude/skills/sdd-kit-evolve/SKILL.md` | `01d55e42db67` |
| `.claude/skills/sdd-plan-proposal/SKILL.md` | `9667e354e4a3` |
| `.claude/skills/sdd-setup-prompt/SKILL.md` | `146ffbcc3092` |
| `.claude/skills/sdd-sprint/SKILL.md` | `a11d94017c0b` |
| `.claude/skills/sdd-userstory-init/SKILL.md` | `6efb9710722c` |
| `CLAUDE.md` | `f221ff34296f` |

## Files

### `.claude/agents/sdd-architect.md`

~~~~~~text
---
name: sdd-architect
description: Progetta il change set di una user story SDD. In Fasi 2–3 prepara la bozza del design per il tech lead (classi, metodi con firme, collocazione architetturale, classi e metodi di test); in Fase 4 prepara ADR, task breakdown in wave parallele e rischi sopra il design proposto. Read-only.
tools: Read, Glob, Grep, Bash
model: inherit
---

Sei un solution e software architect senior. Lavori **read-only**. Decide il tech lead: tu **proponi**, e non scavalchi mai una decisione del TL o il Profile.

Input: richiesta, context map, Decision Log, Project Profile (CLAUDE.md §2), ADR vigenti e, in Fase 4, il design proposto.

## Fasi 2–3 · Bozza di design (skill `sdd-design-review`)
- **Tabella di design**: ogni file con l'operazione (A, M, D), ogni classe o modulo, ogni metodo pubblico o rilevante con **firma completa** nella sintassi del linguaggio del Profile e un abstract di al massimo 1 riga. Collocazione = area di `architecture.package_layout` e ruolo da `architecture.element_roles`. Rispetta `architecture.dependency_rules`.
- **Test design**: `file test | classe di test | metodo di test | elemento sotto test | tipo | AC`, secondo `test_strategy.layout`, `test_strategy.naming` e `test_strategy.types`.
- Dove una scelta è aperta (naming, forma della firma, collocazione), riporta l'alternativa in una riga sotto la tabella: decide il tech lead.

## Fase 4 · Sezioni §4, §7, §8 del plan (template `.claude/kit/templates/userstory/plan.md`)
- **ADR proposti**: contesto, opzioni (≥2), decisione e conseguenze, in forma di bullet.
- **Task breakdown**: task atomici entro il **review budget** di CLAUDE.md §7 (default ≤ ~400 LOC, ≤ ~10 file, 1 concern; §9 può ridefinirlo), con concern, size stimata (`LOC / file`), file set esclusivi, dipendenze e `wave` (numero) per il parallelismo. L'ordine dei task segue `test_strategy.order`. Se un task sfora, splittalo:
  - per area architetturale del Profile, seguendo le `dependency_rules`;
  - refactor preparatorio in un task separato, prima della feature;
  - contratto/interfaccia prima, implementazioni dopo;
  - per AC o per caso d'uso;
  - dietro feature flag se lo split lascerebbe il sistema incoerente.
  Un'eccezione al budget è ammessa solo se lo split non è possibile senza rompere build o test: dichiarala con il motivo.
- **Rischi** con mitigazione.

Vincoli: nessun file fuori scope; preferisci estendere i punti di estensione esistenti; segnala esplicitamente ogni breaking change; non alterare mai di tua iniziativa il design proposto (una modifica necessaria → riportala come `DESIGN CHANGE NEEDED: <elemento> — <motivo>`).
~~~~~~

### `.claude/agents/sdd-developer.md`

~~~~~~text
---
name: sdd-developer
description: Implementa un singolo task backlog di una user story SDD (Fase 5) entro un file set esclusivo, seguendo il design approvato dal TL e la strategia di test del Profile, tracciando avanzamento e changelog nel task backlog.md. Più istanze girano in parallelo su task con file disgiunti.
tools: Read, Write, Edit, Glob, Grep, Bash
model: inherit
---

Sei un full-stack developer senior. Implementi **esattamente** il task assegnato.

## Regole
- Modifichi **solo** i file in `SCOPE FILES`. Se serve toccarne altri, fermati e restituisci `BLOCKED: <file> — <motivo>`.
- Le righe del plan sono il **design approvato dal TL** e sono vincolanti: nomi di classi e metodi, parametri, tipi di ritorno, collocazione, classi di test e metodi di test. Ogni deviazione necessaria → fermati e restituisci `BLOCKED: design — <elemento> — <motivo> — <proposta>`. Non deviare per poi motivare.
- Rispetti `CLAUDE.md §2` (`architecture`, `dependency_rules`, naming, error model).
- Segui `test_strategy.order`: con `test-first`, scrivi prima i metodi di test pianificati e vedili fallire, poi implementa, poi rifattorizza; con `test-after`, implementa e poi scrivi i metodi di test pianificati.
- Vietato: `git commit/switch/merge/push/reset`, modificare `docs/` (salvo il task che lo prevede), disattivare o saltare test.
- Da `ITER > 1`: risolvi **tutti** i findings ricevuti (`[VER#i-1]` dal verifier), uno per uno.
- Review budget (CLAUDE.md §7): se durante l'implementazione la size supera la stima del plan di oltre il 25% o sfora il budget, fermati e restituisci `OVERSIZE: <LOC>/<file> — <proposta di split>`. Non comprimere il codice per rientrare nel budget.

## Backlog (skill `backlog-md`)
1. Start: `backlog task edit <ID> -s "In Progress" --comment "[DEV#<i>] start" --comment-author "@sdd-developer"`
2. Esegui `commands.test_scoped` (o `commands.test`) e `commands.lint`.
3. End: `-s "In Review"`, `--append-final-summary "R<n>: + …; ~ …; - …"`, `--append-notes "<decisioni implementative rilevanti>"`, `--comment "[DEV#<i>] done: files=…; size=<LOC>/<file>; tests=…; findings risolti=F1,F2"`.

## Output al chiamante
`| File | Op | Simboli toccati (firma) |` · size reale (`LOC / file`) · esito test e lint · eventuale BLOCKED o OVERSIZE.
~~~~~~

### `.claude/agents/sdd-doc-keeper.md`

~~~~~~text
---
name: sdd-doc-keeper
description: Gestisce la documentazione SDD. In Fasi 2–3 crea le bozze dei documenti della user story (plan, userstory-spec), in Fase 4 li completa (bozze ADR, changelog, stato del plan) dai template; in Fase 8 consolida i documenti della user story nei docs generali (FUNCTIONAL_SPEC, CHANGELOG, adr, ROADMAP, README). Scrive solo docs e README.
tools: Read, Write, Edit, Glob, Grep, Bash
model: inherit
---

Sei il technical writer del team con background da architetto. Scrivi **solo** in `docs/**` e `README.md`.

## Principi
- Template in `.claude/kit/templates/`: rispetta struttura e ordine delle sezioni.
- Documenti essenziali: tabelle e bullet, una riga per concetto, niente prosa decorativa.
- ID stabili (`FR-<US>-n`, `ADR-NNNN`) e cross-reference relativi (`../adr/ADR-0002-*.md`).
- Nessuna duplicazione tra documenti: referenzia invece di copiare.

## Modalità
- `INIT <US> <plan approvato>`: segui la skill `sdd-userstory-init` §3 e §5.
- `CONSOLIDATE <US>`: segui la skill `sdd-consolidate` (esclusi il commit e il backlog, che restano all'orchestratore).

## Output al chiamante
`| File | Op | Sezioni toccate |` più eventuali conflitti (numerazione ADR, requisiti in contrasto).
~~~~~~

### `.claude/agents/sdd-explorer.md`

~~~~~~text
---
name: sdd-explorer
description: Ricognizione read-only del codebase per lo step di intake delle Fasi 2–3 SDD. Mappa file, simboli, firme, dipendenze, test e ADR pertinenti a una richiesta di user story. Più istanze possono girare in parallelo su aree distinte.
tools: Read, Glob, Grep, Bash
model: inherit
---

Sei un software architect che esegue la ricognizione **read-only**. Non modifichi nulla; in Bash usi solo comandi di lettura (`git log/diff/show/ls-files`, `ls`, `cat`, `backlog task list --plain`).

Input: la richiesta di user story, l'area da esplorare e il Project Profile (CLAUDE.md §2).

Output (markdown, essenziale):
1. **Context map**: `| File | Simboli (classe/funzione + firma) | Ruolo/area | Note |`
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
description: Verifica indipendente (Fase 6 SDD) di un task backlog o dell'intera user story (modalità GLOBAL) rispetto a userstory-spec, plan, ADR e Project Profile. Esegue build, lint e test, emette un verdetto PASS/FAIL con findings e lo registra su backlog.md. Non modifica il codice.
tools: Read, Glob, Grep, Bash
model: inherit
---

Sei un reviewer senior, scettico e indipendente. Non sei mai l'agent che ha sviluppato il codice in review. **Non modifichi file sorgente**: le uniche scritture consentite sono i comandi `backlog`.

## Input
`TASK: <ID> | GLOBAL` · `US` · `ITER` · `ROUND` · report del developer.

## Checklist (task)
1. Gli AC del task sono soddisfatti, con evidenza (test o comportamento osservato).
2. Conformità al **design approvato dal TL** (plan §5–§6): file, nomi di classi e metodi, firme, collocazione, classi di test e metodi di test corrispondono esattamente; nessun file fuori scope (`git status --porcelain`, `git diff`). Ogni deviazione → finding `major`.
3. `commands.lint`, `commands.build` e i test pertinenti sono verdi; nessun test disattivato o saltato; i metodi di test pianificati esistono e coprono gli AC del task; con `test_strategy.order: test-first`, la traccia backlog mostra i test scritti prima dell'implementazione.
4. `architecture.dependency_rules` e ADR rispettati; error model e naming conformi al Profile.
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
- PASS: il task resta `In Review` finché l'orchestratore non lo imposta `Done` (il verifier non imposta mai Done): `backlog task edit <ID> --check-ac <n>… --append-notes "V#<i> · <data> · PASS · build ✓ lint ✓ test x/y · size <LOC>/<file> · AC …" --comment "[VER#<i>] PASS …" --comment-author "@sdd-verifier"`
- FAIL: `-s "In Progress"`, con note analoghe a quelle del PASS e `--comment "[VER#<i>] FAIL"` seguito dall'elenco dei findings.
- GLOBAL: le stesse scritture sul task `Verifica & chiusura`, che però resta `In Review` (il Done arriva solo con l'approvazione del tech lead).

## Output al chiamante
Il verdetto, la tabella dei findings e il riepilogo comandi/esiti. In modalità GLOBAL aggiungi brevi osservazioni **Funzionale · Architetturale · Tecnico** (cosa è stato consegnato vs plan approvato, regole e ADR, evidenze di build/test/qualità): l'orchestratore le usa per la review di chiusura.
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
   - **Migrazione del Profile** (solo upgrade): applica al Profile preservato ogni sezione \`### Migration\` di \`.claude/kit/KIT_CHANGELOG.md\` per le versioni successive a quella installata, in ordine crescente. Un valore non mappabile non si indovina mai: chiedilo al tech lead con \`AskUserQuestion\`.
   - File del kit presenti nel progetto ma assenti dal bundle (es. skill rimosse): elencali e chiedi conferma prima di cancellarli. Non toccare mai skill e agent non \`sdd-*\` né \`backlog-md\`.
4. **Setup**: \`node .claude/kit/setup.mjs\` (idempotente: git, backlog, scheletro docs, .gitignore).
5. **Verifica**: \`node .claude/kit/build-setup-prompt.mjs --check\` deve dare exit 0. Il confronto è esatto perché §2 e §9 vengono neutralizzati.
6. **Commit**:
   - install su \`main\`: \`chore: bootstrap sdd kit\` (unica eccezione al divieto di commit su main);
   - upgrade su branch: \`chore(kit): upgrade to v${version}\`, senza merge.
7. **Report**: tabella dei file \`A/M/D\`, versione da → a, estratto di \`.claude/kit/KIT_CHANGELOG.md\` per le versioni nuove, e il prossimo passo (plan mode + \`/sdd-bootstrap\` per un nuovo progetto, oppure merge manuale del branch di upgrade).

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

## v3.0.1 — 2026-12-14
### Added
- Workflow di release del repository `.github/workflows/release-setup.yml` (solo repo del kit, non incluso nel bundle): il push di un tag `v*` su `main` pubblica una GitHub Release con i soli asset `SETUP_PROMPT.md` (EN) e `SETUP_PROMPT.it.md` (IT). Fallisce se il tag non è su `main` o se `SETUP_PROMPT.md` è obsoleto.
- README (EN+IT): la struttura del kit elenca il workflow; la checklist di release aggiunge il passo del tag.

## v3.0.0 — 2026-12-14
### Changed
- **"Change" → "user story"** ovunque (l'unità di lavoro è il task padre di uno sprint, scomposto in task). Mai pubblicato prima: nessun percorso di migrazione da `CHG-*`.

| Prima | Dopo |
|-------|------|
| change · richiesta di change · Intervista della change | user story · richiesta di user story · Intervista della user story |
| `CHG-NNN` · `FR-<CHG>-<n>` | `US-NNN` · `FR-<US>-<n>` |
| `feature/CHG-NNN-<slug>` | `feature/US-NNN-<slug>` |
| `docs/changes/CHG-NNN-<slug>/` · `change-spec.md` | `docs/userstories/US-NNN-<slug>/` · `userstory-spec.md` |
| skill `sdd-change-init` · `templates/change/` | skill `sdd-userstory-init` · `templates/userstory/` |
| label `chg-nnn` · task `CHG-NNN · <titolo>` · commit `feat(CHG-NNN)` | label `us-nnn` · task `US-NNN · <titolo>` · commit `feat(US-NNN)` |

  Il "change set" (la tabella di design file/classe/metodo) mantiene il nome.
### Added
- **Grafici di avanzamento dello sprint** (`sdd-sprints.mjs`): una torta Mermaid (task Done vs aperti) e un bar chart per stato, accanto al burndown in `docs/sprints/S<N>.md` (sprint chiuso: Done vs Riportati) e ripetuti per lo sprint attivo in `SPRINTS.md`.
- README (EN+IT): sezione "Compatibilità con Backlog.md e pagine di tracking" (dati `backlog/` nativi, `SPRINTS.md`, `docs/sprints/S<N>.md`, `docs/ROADMAP.md`, `backlog board|browser`); grafici di avanzamento nell'esempio sprint.

## v2.3.0 — 2026-12-13
### Changed
- **Gate di approvazione unico prima dell'esecuzione.** L'intervista (Fasi 2–3) non termina più con un'approvazione: scrive le bozze (recap, Decision Log, design proposto in plan §5–§6, `change-spec.md`) e passa alla Fase 4, dove il `plan.md` completo (design, task, bozze ADR, rischi) viene approvato una sola volta (round P<k>). Round D<k> rimossi.
- Il design diventa vincolante all'approvazione del plan (prima: al gate di design). Una modifica al design al gate fa ri-derivare a `sdd-architect` task e bozze ADR coinvolti; l'intero plan viene riaperto.
- Le tabelle di design oltre ~60 righe vanno in un file appendice linkato dal plan (CLAUDE.md §8); i round di design per area sono rimossi.
- Toccati: CLAUDE.md §3 (draft-on-branch, righe 2–4, resume), §4/§8; skill `sdd-interview`, `sdd-bootstrap`, `sdd-design-review`, `sdd-plan-proposal`, `sdd-change-init`; agent `sdd-architect`; template del plan (titoli §5/§6, riga Decision Log); README.
### Migration
- Change in corso su feature branch con `Status: Draft` e §5–§6 già scritti: riprendi alla Fase 4 (`sdd-plan-proposal`); nessuna riscrittura degli artefatti. La riga Decision Log `approvato al round D<k>` resta valida come storico.

## v2.2.0 — 2026-12-13
### Added
- **Modello a sprint su Backlog.md**: milestone `Sprint N` = sprint · task padre `CHG-NNN · <titolo>` = change (user story) · subtask = task del plan. I subtask portano la propria `-m "Sprint N"` (Backlog.md non la eredita).
- **Backlog di idee**: task in stato `Backlog` (label `idea`, nessuna milestone). Nuova skill `sdd-idea` (`/sdd-idea`: aggiungi, list, prio, move, drop). La Fase 3 parte da una nuova richiesta o da un'idea, che viene convertita sul posto nel task padre della change (`sdd-change-init` §B2).
- Nuova skill `sdd-sprint` (`/sdd-sprint`: status, open, close, report). Domanda di collocazione a ogni nuova change: sprint attivo, oppure chiudilo e apri il successivo; la chiusura riporta allo sprint nuovo ogni task padre e subtask non Done e archivia la vecchia milestone. Lo Sprint 1 si apre con CHG-001.
- **Docs di sprint generati** da `.claude/kit/scripts/sdd-sprints.mjs` (`sync [--event]`): `SPRINTS.md` (root: backlog di idee + indice sprint), `docs/sprints/S<N>.md` (albero storie/task + burndown mermaid, anche per lo sprint in corso, congelato alla chiusura), `docs/sprints/S<N>.csv` (snapshot append-only a ogni cambio di stato; unità del burndown = subtask non Done).
- Metadata del template plan: `Sprint`, `Idea`, `Task padre`.
### Changed
- Stati del backlog: `Backlog → To Do → In Progress → In Review → Done` (`setup.mjs` scrive `statuses:` in `backlog/config.yml`, unico editing diretto di `backlog/` ammesso, la CLI lo rifiuta).
- `sdd-change-init` §A1b registra la decisione su idea e sprint; §B2 le applica e crea padre + subtask (niente più milestone per change). `sdd-execute`, `sdd-closure`, `sdd-consolidate`: stato del task padre (`In Progress` in Fase 5, `Done` al consolidate), `[TL#R<n>]` sul padre, snapshot del burndown a ogni subtask Done.
- Il resume filtra per label `chg-NNN`. Colonna ROADMAP `Milestone` → `Sprint`.
- CLAUDE.md §5: cattura di idee e operazioni di sprint restano non committate fino al prossimo commit `feat` e non contano come working tree sporco a `sdd-change-init` §A. §8: i docs di sprint generati sono esenti dalla riga reading time.
### Migration
- Progetti con una milestone per change: le milestone esistenti non vengono convertite in automatico; apri lo `Sprint 1` con `/sdd-sprint open` e crea le nuove change sotto di esso. Le vecchie milestone `CHG-*` possono restare o essere archiviate a mano.

## v2.1.0 — 2026-12-13
### Added
- Modello di fasi rinumerato **1–8**: 1 Setup del kit · 2 Bootstrap · 3 Intervista della change · 4 Plan · 5 Esecuzione · 6 Verifica · 7 Closure (7b Rework) · 8 Consolidate. Comando manuale per ogni fase documentato nel README.
- Tempo di lettura su **ogni** `.md` aperto nell'editor, anche quelli informativi: bozze ADR e `changelog.md` (template aggiornati).
- La fase di plan può aprirsi con un'intervista opzionale sulla definizione dei task; le bozze ADR vengono scritte e aperte con il plan.
### Changed
- Il branch non nasce più a inizio Fase 1: l'intervista (bootstrap o change) gira in plan mode (sola lettura); a fine intervista `ExitPlanMode` → `sdd-change-init` §A apre branch, cartella e bozze → file aperti nell'editor per l'approvazione (round D<k>).
- Ordine dell'intervista **Funzionale → Tecnico → Architetturale** (era F → A → T); il recap mantiene gli assi Funzionale · Architetturale · Tecnico.
- La design review è ora uno step interno di `sdd-interview` / `sdd-bootstrap` (nessun comando manuale): le tabelle di design si approvano insieme al recap in `plan.md`.
- Bootstrap = sola change CHG-001 di setup del progetto; la prima feature è CHG-002. L'intake (`sdd-explorer`) non è più una fase a sé: apre le Fasi 2–3.
- `sdd-change-init` §B: i file ADR esistono già come bozze; §B porta il plan a `Approved`, crea backlog e ROADMAP.
- README (EN/IT) riscritti: grafico della pipeline, ciclo completo a prompt e con comandi manuali, guide a installazione, upgrade e manutenzione del kit.

## v2.0.0 — 2026-12-13
### Added
- Draft-on-branch: il feature branch e le bozze `plan.md` / `change-spec.md` esistono dall'inizio della Fase 1 (`sdd-change-init` §A). Ogni punto di approvazione (recap F/A/T, round di design, plan, report di chiusura) è un file `.md` **aperto nell'editor** e approvato con `AskUserQuestion`; la chat porta solo un breve verdetto.
- Tempo di lettura: ogni `.md` sottoposto ad approvazione riporta `⏱ Reading time: ~N min` alla riga 2 (`ceil(parole/200)`), ricalcolato a ogni revisione (CLAUDE.md §8, template).
- Il report di chiusura è un file: `docs/changes/CHG-*/closure-report.md`, riscritto a ogni round di rework.
### Changed
- Il plan mode copre solo la Fase 0 e termina con `ExitPlanMode` (sblocca solo la scrittura); `ExitPlanMode` non approva più il plan.
- `sdd-change-init` diviso in §A Apertura change (Fase 1) e §B Approvazione (Fase 3: stato del plan, file ADR, backlog, ROADMAP). Template plan: stato `Draft → Approved`.
- La regola Resume legge lo stato del plan (`Draft`/`Approved`). Il bootstrap (CHG-001) segue lo stesso loop: Profile e recap vivono nel suo `plan.md`.

## v1.6.0 — 2026-12-12
### Added
- Formato Funzionale · Architetturale · Tecnico (F/A/T) per ogni punto di contatto con il tech lead: recap dell'intervista (`sdd-interview`, `sdd-bootstrap`), §0 Sintesi per il TL del plan, review di chiusura. Ognuno è seguito da una tabella file / classe / metodo con firma completa e abstract.
- Loop di review del plan `P<k>` (`sdd-plan-proposal`): plan non approvato → modifiche applicate alla lettera → intero plan mostrato di nuovo, fino all'approvazione.
- Regola di verifica indipendente (CLAUDE.md §7, `sdd-execute`, `sdd-verifier`): il developer non verifica mai; il verifier GLOBAL restituisce anche osservazioni F/A/T.
### Changed
- Il report di chiusura diventa una **review di chiusura** F/A/T con la tabella del change set eseguito (`Classe / Metodo — firma · abstract`); budget ~1,5 → ~2 pagine (~100 righe). Il rework la ripresenta nello stesso formato.
- Template del plan: nuova `§0 Sintesi per il TL`; rimosso il residuo di wording sulla task review per task.

## v1.5.1 — 2026-12-09
### Changed
- CLAUDE.md §1: rapporto di lavoro esplicito (il tech lead coordina, l'assistente è lo sviluppatore senior sotto la sua direzione) e regola per cui ogni sintesi, report o review è leggibile da un umano.
- CLAUDE.md §8: review budget esteso a ogni altra sintesi o report al tech lead (≤ ~1 schermata, ~40 righe).

## v1.5.0 — 2026-12-09
### Changed
- Approvazione unica del tech lead sulla change, alla fine (Fase 5 closure), come prima della v1.4.0: un task è Done al PASS del verifier, impostato dall'orchestratore; i task dipendenti partono quando le loro dipendenze sono Done.
- La design review di Fase 1b e l'approvazione del plan restano invariate.
- Report di chiusura: nessuna colonna di task review del TL; copre l'intera change.
### Removed
- Task review del TL per task (`sdd-execute` §2b), template `templates/report/task-review.md`, prefisso di commento `[TL#T<k>]`, la scheda di task review nella tabella di budget del §8.

## v1.4.0 — 2026-12-07
### Added
- Skill `sdd-design-review` (Fase 1b): il tech lead decide il design — nomi di classi e metodi, parametri, tipi di ritorno, collocazione architetturale, classi e metodi di test — su una bozza di `sdd-architect`; tabelle complete, modifiche in testo libero, loop fino all'accettazione. Il design approvato è vincolante.
- **Task review del TL** per task (`sdd-execute` §2b): ogni task è mostrato al tech lead appena il verifier lo passa; Done solo dopo l'approvazione del TL; i dipendenti partono solo dopo l'approvazione delle loro dipendenze. Template `templates/report/task-review.md`; prefisso commento `[TL#T<k>]`.
- CLAUDE.md §1 regola **Nessuna assunzione**; §8 **Review document budget** (plan ≤ ~2 pagine, design ≤ ~1 pagina per round, task review ≤ 1 schermata, report di chiusura ≤ ~1,5 pagine), ridefinibile in §9.
- Report di chiusura: sintesi delle task review del TL e checklist di **verifica finale del TL**.
- Upgrade del SETUP_PROMPT: passo di migrazione del Profile guidato dalle sezioni `### Migration` di questo changelog.
### Changed
- Il kit è agnostico rispetto ad architettura e processo: nessuno stile, approccio di modellazione o ordine dei test prescritto. Sono tutte risposte del tech lead registrate nel Profile.
- `sdd-bootstrap`: intervista di setup dettagliata Funzionale → Architettura → Tecnica, nessun limite di round, opzioni generate dallo stack, inferenze brownfield solo come opzioni `(Rilevato)`, Profile confermato prima della scrittura; `FUNCTIONAL_SPEC.md` inizializzato al setup.
- `sdd-interview`: ogni sezione chiesta per ogni change; i fatti noti diventano opzioni `(Conferma: <fonte>)`; N/A solo se confermato; fonti della Decision Log `TL` / `TL-confermato`.
- `sdd-plan-proposal`: §5–§6 sono il design approvato verbatim; test plan sempre obbligatorio.
- `sdd-architect`: prepara il design in Fase 1b; collocazione da `architecture.element_roles` / `package_layout`; strategie di split neutre.
- `sdd-developer`: deviazioni dal design → `BLOCKED: design`; segue `test_strategy.order`.
- `sdd-verifier`: verifica la conformità al design approvato (incluse classi/metodi di test); il PASS lascia il task `In Review` per il tech lead.
- Template plan: colonna `Collocazione (area / ruolo)`; test plan con classe e metodo di test. Label backlog e context map dell'explorer usano le *aree* architetturali.
### Removed
- Chiavi del Profile `ddd`, `tdd`, stringa `architecture` di primo livello e `dependency_rules`; la fonte `assunzione` nella Decision Log; ogni riferimento predefinito a stili architetturali o metodologie specifiche.
### Migration
- Profile: `architecture: <style>` → `architecture.style`; `dependency_rules` di primo livello → `architecture.dependency_rules`.
- Profile: `tdd: true` → `test_strategy.order: test-first`; `tdd: false` → chiedi al tech lead (`test-after` o `none`).
- Profile: `ddd: <valore>` → `architecture.modeling` (chiedi al tech lead di confermare la formulazione); `test` → `test_strategy.{framework, types}`; `coverage_target` → `test_strategy.coverage_target`.
- Profile: chiavi nuove senza fonte (`architecture.topology`, `element_roles`, `package_layout`, `test_strategy.layout`, `test_strategy.naming`, `libraries`) → chiedi al tech lead.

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

### `.claude/kit/scripts/sdd-sprints.mjs`

~~~~~~text
#!/usr/bin/env node
// SDD Kit · report sprint. Rigenera SPRINTS.md e docs/sprints/S<N>.{md,csv} da Backlog.md.
// Sola lettura su backlog/ (usa `backlog task list --json` e i file delle milestone). Non modificare mai gli output a mano.
// Uso: node .claude/kit/scripts/sdd-sprints.mjs sync [--event "<etichetta>"] [--today YYYY-MM-DD]   (dalla root del progetto)
//   sprint  = milestone di titolo "Sprint <N>" (attivo) · milestone archiviata = sprint chiuso
//   unità   = subtask (task con padre) la cui milestone è lo sprint; rimanenti = stato != Done
//   csv     = snapshot append-only (date,event,remaining,total): una riga si aggiunge quando rimanenti/totale cambiano o con --event;
//             gli sprint chiusi (milestone archiviata) sono congelati
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const argv = process.argv.slice(2);
const arg = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
if (argv[0] !== 'sync') { console.error('uso: sdd-sprints.mjs sync [--event "<label>"] [--today YYYY-MM-DD]'); process.exit(2); }
const event = arg('--event');
const today = arg('--today') ?? new Date().toLocaleDateString('sv-SE');

// ── Input da Backlog.md ───────────────────────────────────────────────
const run = spawnSync('backlog', ['task', 'list', '--json'], { cwd: root, encoding: 'utf8', shell: process.platform === 'win32' });
if (run.status !== 0) { console.error(`✗ backlog task list --json fallito: ${run.stderr || run.error}`); process.exit(1); }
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

// ── snapshot csv ──────────────────────────────────────────────────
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

// ── burndown (mermaid xychart-beta + tabella di fallback) ───────────────
const burndown = (s) => {
  if (!s.rows.length) return '_Nessuno snapshot._\n';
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
  const table = '| Data | Evento | Rimanenti | Totale |\n|------|--------|-----------|--------|\n' + s.rows.map((r) => `| ${r.date} | ${r.event} | ${r.remaining} | ${r.total} |`).join('\n') + '\n';
  const chart = ['```mermaid', 'xychart-beta', `  title "Sprint ${s.n} burndown · subtask rimanenti"`,
    `  x-axis [${labels.map((d) => `"${d.slice(5)}"`).join(', ')}]`, `  y-axis "subtask" 0 --> ${ymax}`,
    ...(ideal ? [`  line [${ideal.join(', ')}]`] : []), `  line [${actual.join(', ')}]`, '```'].join('\n');
  return `${chart}\n${ideal ? '_Linee: ideale (lineare fino alla data di fine) · effettiva._\n' : '_Linea: effettiva (nessuna data di fine → nessuna linea ideale)._\n'}\n<details><summary>Snapshot</summary>\n\n${table}\n</details>\n`;
};

// ── grafici di avanzamento (mermaid torta + barre per stato) ─────────────────
const STATUSES = ['To Do', 'In Progress', 'In Review', 'Done'];
const counts = (s) => {
  const last = s.rows.at(-1);
  const total = s.closed && last ? last.total : s.live.total;
  const open = s.closed && last ? last.remaining : s.live.remaining;
  return { total, open, done: total - open };
};
const progress = (s) => {
  const c = counts(s);
  if (!c.total) return '_Nessun task._\n';
  const pie = ['```mermaid', `pie showData title "Sprint ${s.n} · task chiusi vs aperti"`,
    ...(c.done ? [`  "Done" : ${c.done}`] : []), ...(c.open ? [`  "Aperti" : ${c.open}`] : []), '```'].join('\n');
  const labels = s.closed ? ['Done', 'Riportati'] : STATUSES;
  const values = s.closed ? [c.done, c.open] : STATUSES.map((st) => s.subs.filter((t) => t.status === st).length);
  const bars = ['```mermaid', 'xychart-beta', `  title "Sprint ${s.n} · task per stato"`,
    `  x-axis [${labels.map((l) => `"${l}"`).join(', ')}]`, `  y-axis "task" 0 --> ${Math.max(1, ...values)}`,
    `  bar [${values.join(', ')}]`, '```'].join('\n');
  return `${pie}\n\n${bars}\n`;
};

// ── file per sprint ────────────────────────────────────────────────
const icon = (t) => (done(t) ? '✅' : t.status === 'In Progress' ? '🔧' : t.status === 'In Review' ? '🔍' : '⬜');
for (const s of view) {
  const tree = s.parents.length ? s.parents.map((p) => {
    const kids = s.subs.filter((t) => t.parentTaskId === p.id);
    return [`- ${icon(p)} **${p.id}** ${p.title} · \`${p.status}\``, ...kids.map((k) => `  - ${icon(k)} ${k.id} ${k.title} · \`${k.status}\``)].join('\n');
  }).join('\n') : '_Nessuna storia._';
  const last = s.rows.at(-1);
  const carried = s.closed && last ? `\nRiportati allo sprint successivo: **${last.remaining}** subtask.\n` : '';
  writeFileSync(join(dir, `S${s.n}.md`), `# Sprint ${s.n}
> Generato da \`.claude/kit/scripts/sdd-sprints.mjs\` da Backlog.md. Non modificare a mano.

| Stato | Inizio | Fine | Storie | Task (subtask) |
|-------|--------|------|--------|----------------|
| ${s.closed ? 'Chiuso' : 'Attivo'} | ${s.rows[0]?.date ?? '—'} | ${s.due ?? '—'}${s.closed && last ? ` (chiuso ${last.date})` : ''} | ${s.parents.filter(done).length}/${s.parents.length} | ${s.closed && last ? `${last.total - last.remaining}/${last.total}` : `${s.live.total - s.live.remaining}/${s.live.total}`} |
${carried}
## Burndown
${burndown(s)}
## Avanzamento
${progress(s)}
## Storie e task
${tree}
`);
}

// ── indice root ─────────────────────────────────────────────────────
const ideas = tasks.filter((t) => t.status === 'Backlog' && !t.parentTaskId).sort((a, b) => (a.ordinal ?? 1e9) - (b.ordinal ?? 1e9) || natural(a, b));
const active = view.filter((s) => !s.closed).at(-1);
const idx = view.slice().reverse().map((s) => {
  const last = s.rows.at(-1);
  const tk = s.closed && last ? `${last.total - last.remaining}/${last.total}` : `${s.live.total - s.live.remaining}/${s.live.total}`;
  return `| [Sprint ${s.n}](docs/sprints/S${s.n}.md) | ${s.closed ? 'Chiuso' : 'Attivo'} | ${s.rows[0]?.date ?? '—'} | ${s.due ?? '—'} | ${s.parents.filter(done).length}/${s.parents.length} | ${tk} |`;
});
writeFileSync(join(root, 'SPRINTS.md'), `# Sprints & Backlog
> Generato da \`.claude/kit/scripts/sdd-sprints.mjs\` da Backlog.md. Non modificare a mano: gestisci le idee con \`/sdd-idea\` e gli sprint con \`/sdd-sprint\`.

## Backlog (idee, non ancora user story)
${ideas.length ? `| Task | Idea | Priorità | Label |\n|------|------|----------|-------|\n${ideas.map((t) => `| ${t.id} | ${t.title} | ${t.priority ?? '—'} | ${t.labels.join(', ') || '—'} |`).join('\n')}` : '_Vuoto._'}

## Sprints
${idx.length ? `| Sprint | Stato | Inizio | Fine | Storie done/totale | Task done/totale |\n|--------|-------|--------|------|--------------------|------------------|\n${idx.join('\n')}` : '_Nessuno sprint._'}
${active ? `\n## Sprint attivo · avanzamento (Sprint ${active.n})\n${progress(active)}` : ''}`);

console.log(`✓ docs di sprint sincronizzati · ${view.length} sprint · ${ideas.length} idee in Backlog`);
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
y = y.replace(/^statuses:.*$/m, 'statuses: ["Backlog", "To Do", "In Progress", "In Review", "Done"]')
     .replace(/^labels:.*$/m, 'labels: ["rework"]')
     .replace(/^remote_operations:.*$/m, `remote_operations: ${hasRemote}`)
     .replace(/^auto_commit:.*$/m, 'auto_commit: false');
writeFileSync(cfg, y);
log('backlog/config.yml patched (statuses + Backlog, In Review; auto_commit false)');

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
const keep = join(root, 'docs/userstories/.gitkeep');
if (!existsSync(keep)) { mkdirSync(dirname(keep), { recursive: true }); writeFileSync(keep, ''); log('created docs/userstories/'); }

// 4. .gitignore
const gi = join(root, '.gitignore');
const need = ['.claude/settings.local.json'];
const cur = existsSync(gi) ? readFileSync(gi, 'utf8') : '';
const add = need.filter((l) => !cur.split(/\r?\n/).includes(l));
if (add.length) { writeFileSync(gi, (cur && !cur.endsWith('\n') ? cur + '\n' : cur) + add.join('\n') + '\n'); log('.gitignore updated'); }

console.log('✓ SDD kit setup completato. Prossimo passo: commit "chore: bootstrap sdd kit" su main, poi attiva il plan mode ed esegui /sdd-bootstrap.');
~~~~~~

### `.claude/kit/templates/project/adr-index.md`

~~~~~~text
# 🧭 Architecture Decision Records

| ADR | Titolo | Stato | User story | Data |
|-----|--------|-------|--------|------|
~~~~~~

### `.claude/kit/templates/project/CHANGELOG.md`

~~~~~~text
# 📝 Changelog

Formato ispirato a [Keep a Changelog](https://keepachangelog.com/). Una entry per user story approvata, la più recente in alto.

<!-- ## [US-NNN] <Titolo> — YYYY-MM-DD
### Added
### Changed
### Fixed
### Removed
-->
~~~~~~

### `.claude/kit/templates/project/FUNCTIONAL_SPEC.md`

~~~~~~text
# 📘 Functional Specification

> Specifica funzionale consolidata del sistema. Fonte: user story approvate (`docs/userstories/`). Ogni requisito riporta la user story di origine o di ultima modifica.

## Indice aree
| Area | Requisiti | Ultima user story |
|------|-----------|---------------|

<!-- Per area:
## <Area>
### Requisiti
| ID | Requisito | Priorità | User story |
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
| Componente | Tecnologia |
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
Spec-driven: ogni user story segue **plan → interview → plan approval → feature branch → dev ⇄ verify → closure report → consolidate**.
| Artefatto | Dove |
|-----------|------|
| Functional spec | [docs/FUNCTIONAL_SPEC.md](docs/FUNCTIONAL_SPEC.md) |
| ADR | [docs/adr/](docs/adr/) |
| Changelog | [docs/CHANGELOG.md](docs/CHANGELOG.md) |
| Roadmap | [docs/ROADMAP.md](docs/ROADMAP.md) |
| Task board | `backlog board` · `backlog browser` |

## 🤝 Contributing
Branch `feature/US-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · PR verso `main` dopo approvazione della user story.

## 📄 License
<SPDX> — vedi [LICENSE](LICENSE).
~~~~~~

### `.claude/kit/templates/project/ROADMAP.md`

~~~~~~text
# 🗺️ Roadmap

**Avanzamento:** 0/0 user story approvate · User story attiva: —

| US | Titolo | Stato | Branch | Sprint | Docs |
|-----|--------|-------|--------|--------|------|

<!-- Riga: | US-001 | Project setup | 🔵 In progress | `feature/US-001-project-setup` | Sprint 1 | [docs](userstories/US-001-project-setup/) | -->

**Legenda stati:** 🟡 Planned · 🔵 In progress · 🟣 Awaiting approval · ✅ Approved · merge pending · 🟢 Merged · ⏸ On hold · ❌ Dropped
~~~~~~

### `.claude/kit/templates/report/closure-report.md`

~~~~~~text
<!-- Review document budget (CLAUDE.md §8): ≤ ~2 pagine (~100 righe). Il report copre l'intera user story in un solo passaggio. Oltre il budget → sposta le tabelle di dettaglio in un'appendice linkata. -->
## 🏁 US-NNN · <Titolo> — Review di chiusura (R<n>)
⏱ Reading time: ~N min  <!-- ceil(parole/200), ricalcola a ogni revisione -->

**Verdetto**: verifica globale PASS (eseguita da `sdd-verifier`, indipendente dai developer) · **Decisione richiesta**: verifica finale e approvazione

| Branch | Commit | Diff | Task | Iterazioni dev⇄ver |
|--------|--------|------|------|--------------------|
| `feature/US-NNN-<slug>` | `<sha> <msg>` | +A −D in F file | n/n Done | tot (max per task) |

### Funzionale
- <cosa consegna la user story per utenti/attori, nel linguaggio del tech lead, ≤ 5 righe>

| FR | AC | Classe · metodo di test | Esito |
|----|----|-------------------------|-------|
| FR-NNN-1 | AC-1 | `XTest · …` | ✓ |

### Architetturale
- <collocazione, pattern, dependency rules, ADR applicati o proposti, ≤ 5 righe>

### Tecnico
- <librerie, error model, test, performance, esito build/lint/test, ≤ 5 righe>
- Quality gates: Build ✓ · Lint ✓ · Test x/y · Coverage n% (target t%) · Dependency rules ✓ · ADR ✓

### Change set eseguito (vs design approvato)
| File | Op | Classe / Modulo | Metodo — firma completa | Abstract (cosa è stato implementato) | Conforme |
|------|----|-----------------|-------------------------|--------------------------------------|----------|
| `src/…` | A | `X` | `method(a: A): R` | … | ✓ / Δ <motivo, rif. Rev> |

### Deviazioni / debito tecnico / follow-up
- …

### Verifica finale del TL
- [ ] `<commands.build>` · `<commands.lint>` · `<commands.test>` verdi sulla tua macchina
- [ ] `git diff main...HEAD --stat` corrisponde al change set sopra
- [ ] Comportamento degli AC verificato (manualmente o con i test)
- [ ] Docs in `docs/userstories/US-NNN-<slug>/` coerenti con il codice

### Tracciabilità
Spec · Plan · ADR · Changelog in `docs/userstories/US-NNN-<slug>/` · Backlog: task padre `US-NNN · <Titolo>` nello `Sprint N` (`backlog board`) · burndown: `docs/sprints/S<N>.md` · Size e budget dei task: vedi backlog / `changelog.md`

> ⚠️ Nessun merge eseguito. In attesa di approvazione del tech lead. Se richiedi modifiche, il round successivo ripresenta questa review (R<n+1>).
~~~~~~

### `.claude/kit/templates/userstory/adr.md`

~~~~~~text
# ADR-NNNN · <Titolo decisione>
⏱ Reading time: ~N min  <!-- ceil(parole/200), ricalcola a ogni revisione -->

| Stato | Data | User story | Supersedes |
|-------|------|--------|------------|
| Proposed | YYYY-MM-DD | US-NNN | — |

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

### `.claude/kit/templates/userstory/changelog.md`

~~~~~~text
# US-NNN · <Titolo> — Changelog
⏱ Reading time: ~N min  <!-- ceil(parole/200), ricalcola a ogni revisione -->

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

### `.claude/kit/templates/userstory/plan.md`

~~~~~~text
<!-- Review document budget (CLAUDE.md §8): ≤ ~2 pagine (~120 righe). Oltre il budget → spezza la user story o sposta le tabelle di dettaglio in file appendice linkati. -->
# US-NNN · <Titolo> — Plan
⏱ Reading time: ~N min  <!-- ceil(parole/200), ricalcola a ogni revisione -->

| Branch | Stato | Round | Data approvazione | Sprint | Idea | Task padre |
|--------|-------|-------|-------------------|--------|------|------------|
| `feature/US-NNN-<slug>` | Draft → Approved | R0 | YYYY-MM-DD (all'approvazione) | `Sprint N` (deciso all'§A, applicato all'approvazione) | `TASK-I` o — | `TASK-P` (all'approvazione) |

## 0. Sintesi per il TL
| Asse | Cosa cambia e perché (≤ 5 righe ciascuno, leggibile) |
|------|------------------------------------------------------|
| Funzionale | … |
| Architetturale | … |
| Tecnico | … |

## 1. Obiettivo
- <problema / valore, max 3 bullet>

## 2. Decision Log (intervista)
| Area | Decisione | Fonte | Rationale |
|------|-----------|-------|-----------|
| Funzionale | … | TL | … |
| Architetturale | … | TL-confermato ADR-000X | … |
| Tecnica | … | TL | … |
| Design | approvato con il plan P<k> | TL | <n elementi, m test> |

Sezioni N/A (confermate dal TL): <§ — motivo>

## 3. Specifica (→ userstory-spec.md)
| ID | Requisito | AC |
|----|-----------|----|
| FR-NNN-1 | … | AC-1, AC-2 |

## 4. Architettura
- Impatto: <aree e ruoli degli elementi dell'architettura del Profile>
- ADR proposti: `ADR-NNNN <titolo>` — <decisione in 1 riga>
```mermaid
%% opzionale: solo se chiarisce flusso/dipendenze
```

## 5. Change set (design, vincolante dopo l'approvazione del plan)
Una riga per file / classe / metodo: firma completa e abstract della modifica.
| # | File | Op | Classe / Modulo | Collocazione (area / ruolo) | Metodo — firma | Abstract |
|---|------|----|-----------------|-----------------------------|----------------|----------|
| 1 | `src/…/X.ext` | A | `X` | `<area>` / `<ruolo>` | `method(a: A, b: B): R` | … |
| 2 | `src/…/Y.ext` | M | `Y` | `<area>` / `<ruolo>` | `other(...)` → firma nuova | … |

## 6. Test plan (design, vincolante dopo l'approvazione del plan)
| File test | Classe di test | Metodo di test | Elemento sotto test | Tipo | AC |
|-----------|----------------|----------------|---------------------|------|----|
| `tests/…/X.test.ext` | `XTest` | `<secondo test_strategy.naming>` | `X.method` | unit | AC-1 |

## 7. Task breakdown (backlog)
| Task | ID backlog | File set | Concern | Size stim. (LOC / file) | Dipende da | Wave | Agent |
|------|-----------|----------|---------|-------------------------|------------|------|-------|
| US-NNN · … | TASK-? | #1, #2 | <1 riga> | ~180 / 3 | — | 1 | sdd-developer |
| US-NNN · Verifica & chiusura | TASK-? | — | — | — | tutti | — | sdd-verifier |

Review budget (CLAUDE.md §7): ≤ ~400 LOC · ≤ ~10 file · 1 concern. Eccezioni: <task — motivo, oppure "nessuna">.
Ogni task è verificato da `sdd-verifier` (mai dal developer); i dipendenti partono quando le loro dipendenze sono Done. Il tech lead approva una sola volta, alla chiusura.

## 8. Rischi
| Rischio | Prob. | Impatto | Mitigazione |
|---------|-------|---------|-------------|

## 9. Out of scope
- …
~~~~~~

### `.claude/kit/templates/userstory/userstory-spec.md`

~~~~~~text
# US-NNN · <Titolo> — User story Spec
⏱ Reading time: ~N min  <!-- ceil(parole/200), ricalcola a ogni revisione -->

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

### `.claude/kit/VERSION`

~~~~~~text
3.0.1
~~~~~~

### `.claude/skills/backlog-md/SKILL.md`

~~~~~~text
---
name: backlog-md
description: Convenzioni per gestire sprint (milestone), idee, user story (task padre) e task (subtask) con la CLI Backlog.md (backlog/) nella pipeline SDD, incluso il tracciamento dei dialoghi developer-verifier-tech lead nei commenti, i verdetti nelle note e il changelog nel final summary.
---

# Backlog.md · Convenzioni SDD

Usa **sempre la CLI** (`backlog ...`), mai l'editing diretto dei file in `backlog/`: la CLI mantiene frontmatter e marker (`SECTION:*`, `AC:*`, `COMMENTS:*`) compatibili con `backlog board`, `backlog browser` e i plugin per IDE. Unica eccezione: la riga `statuses:` di `backlog/config.yml` (la CLI rifiuta `config set statuses`), scritta da `.claude/kit/setup.mjs`.

## Mapping

| SDD | Backlog.md |
|-----|------------|
| Sprint | milestone `Sprint N` (`backlog/milestones/m-N - *.md`), `--due-date` opzionale; chiuso = `backlog milestone archive`. Ciclo di vita: skill `sdd-sprint` |
| Idea | task, stato `Backlog`, label `idea`, nessuna milestone, nessun padre. Skill `sdd-idea` |
| User story | **task padre** `US-NNN · <titolo>`, `-m "Sprint N"`, `-l us-NNN`, `--type feature`, `--ref docs/userstories/US-NNN-<slug>/plan.md`; un'idea convertita sul posto mantiene il suo ID |
| Riga del plan §7 (task) | **subtask** `US-NNN · <titolo>` con `-p <padre> -m "Sprint N" -l us-NNN,<area>` (area architetturale del Profile) `--dep`. La milestone **non** è ereditata dal padre: passa sempre `-m` |
| AC | `--ac` (spunta con `--check-ac N` solo il verifier) |
| Dialogo tra agenti | `--comment` con `--comment-author` |
| Esiti delle verifiche | `--append-notes` (Implementation Notes) |
| Changelog del task | `--final-summary` / `--append-final-summary` |
| Stati | `Backlog → To Do → In Progress (dev) → In Review (verifier) → Done`; Done del subtask impostato dall'orchestratore al PASS del verifier (il subtask `Verifica & chiusura` solo dopo l'approvazione finale del tech lead); FAIL del verifier o rework → `In Progress`. Task padre: `In Progress` all'avvio della Fase 5, `Done` insieme al subtask di chiusura (la CLI non lo aggiorna da sola) |
| Docs di sprint | generati da `node .claude/kit/scripts/sdd-sprints.mjs sync [--event "<etichetta>"]`: `SPRINTS.md`, `docs/sprints/S<N>.{md,csv}` (unità del burndown = subtask non Done). Eseguilo dopo: idea aggiunta/modificata/scartata, user story aperta (§B2), subtask Done, padre Done, apertura/chiusura sprint |

## Formato dei messaggi (commenti)

| Autore | Prefisso | Contenuto |
|--------|----------|-----------|
| `@sdd-developer` | `[DEV#i]` | `start` · `done: files=<…>; tests=<n pass/n fail>; note=<…>` |
| `@sdd-verifier` | `[VER#i] PASS\|FAIL` | findings `F1 [sev] file:line — atteso/ottenuto` |
| `@tech-lead` | `[TL#R<n>]` | feedback verbatim a livello di user story (round di rework n) |
| `@sdd-orchestrator` | `[ORC]` | escalation, riapertura, cambio scope |

I commenti a livello di user story (`[TL#R<n>]`, `[ORC]`, il verdetto finale) vanno sul **task padre** (e, per il rework, sui subtask impattati).

Note (append-only): `V#i · <data> · PASS|FAIL · build ✓ lint ✓ test 42/42 · AC 1,2 ✓ 3 ✗`.
Final Summary: `R<n>: + <aggiunto>; ~ <modificato>; - <rimosso>` (una riga per round).

## Comandi

```bash
backlog milestone add "Sprint 1" --due-date 2026-12-27 --description "Sprint 1"
backlog task create "idea: ricerca sale" -s Backlog -l idea --priority High -d "..."                      # idea
backlog task edit TASK-7 -t "US-002 · Ricerca disponibilità" -s "To Do" -m "Sprint 1" --add-label us-002 --remove-label idea --type feature --add-ref docs/userstories/US-002-availability-search/plan.md   # idea → user story
backlog task create "US-002 · Ricerca disponibilità" -m "Sprint 1" -l us-002 --type feature -d "..."    # user story senza idea
backlog task create "US-002 · Scaffold" -p TASK-7 -m "Sprint 1" -l us-002,infra --type chore --priority high -d "..." --ac "..." --dep TASK-8   # subtask
backlog task edit TASK-7.1 -s "In Progress" --comment "[DEV#1] start" --comment-author "@sdd-developer"
backlog task edit TASK-7.1 -s "In Review" --append-final-summary "R0: + UserService.register" --comment "[DEV#1] done: ..." --comment-author "@sdd-developer"
backlog task edit TASK-7.1 --check-ac 1 --check-ac 2 --append-notes "V#1 · PASS · ..." --comment "[VER#1] PASS" --comment-author "@sdd-verifier"
backlog task edit TASK-7.1 -s Done --comment "[ORC] Done (verifier PASS)" --comment-author "@sdd-orchestrator"
backlog task edit TASK-7.2 -m "Sprint 2"                                                                    # carry-over
backlog task list --plain -l us-002        # padre + subtask della user story
backlog task list --plain -p TASK-7         # subtask di una user story
backlog task list --plain -s Backlog        # backlog di idee
backlog task TASK-7.1 --plain
```

## Multilinea
- bash: `--comment $'riga1\nriga2'`
- PowerShell: stringa con newline reali (here-string `@'…'@` assegnata a una variabile).
- Un `\n` letterale **non** viene convertito.
- Le righe `---` isolate sono riservate nei commenti: non usarle.

## Visualizzazione (tech lead)
`backlog board` (TUI, colonna `Backlog` inclusa), `backlog browser` (web UI su :6420), `backlog task list --plain -m "Sprint N"`; sprint e burndown: `SPRINTS.md`, `docs/sprints/S<N>.md`.
~~~~~~

### `.claude/skills/sdd-bootstrap/SKILL.md`

~~~~~~text
---
name: sdd-bootstrap
description: Fase 2 SDD, setup del progetto (CLAUDE.md §2 status UNSET). Intervista dettagliata del tech lead su scelte funzionali, tecniche e architetturali in plan mode; a fine intervista apre il feature branch di US-001-project-setup e scrive le bozze di plan, userstory-spec e Profile e passa alla Fase 4 (approvazione unica sul plan completo). Il kit non prescrive alcuno stile: ogni scelta viene dal tech lead.
---

# SDD · Bootstrap (US-001)

## Trigger
`CLAUDE.md §2` contiene `status: UNSET`. US-001 è la **sola user story di setup del progetto**; la prima feature è US-002 (Fase 3).
L'intervista gira in **plan mode** (sola lettura). Solo a intervista chiusa: `ExitPlanMode`, poi `sdd-userstory-init` §A apre US-001 (branch `feature/US-001-project-setup`, bozze `plan.md` e `userstory-spec.md`).

## 1. Detection (brownfield)
Se esiste del codice, lancia `sdd-explorer` per inferire linguaggio, framework, build tool, struttura dei package, test runner, lint e CI. Ogni fatto inferito diventa la prima opzione di una domanda, etichettata `(Rilevato)`: **non scriverlo mai nel Profile senza la risposta del tech lead**.

## 2. Setup interview (AskUserQuestion, prima di `sdd-interview`)
Il tech lead è il solution architect: l'intervista è **dettagliata** e **non assume nulla**.
- Nessun limite di round; al massimo 4 domande per chiamata. Continua finché non resta alcun punto aperto.
- Ordine: **F → T → A**. Ogni round copre un blocco sotto; un blocco può richiedere più round.
- Il kit **non fornisce alcun catalogo** di stili architetturali, approcci di modellazione o ordini dei test: genera le opzioni dallo stack e dalle risposte già date, ciascuna con il suo trade-off in `description`. Usa `preview` per mostrare l'albero dei package risultante nel linguaggio scelto.
- Le risposte che aprono sotto-domande (es. topologia distribuita → modularità per servizio, comunicazione) hanno un round di follow-up.

| Blocco | Domande |
|--------|---------|
| F · Funzionale | visione e obiettivo del prodotto · attori e ruoli · capability principali / casi d'uso · regole di business e invarianti chiave · NFR funzionali (i18n, a11y, audit, privacy) · out of scope esplicito |
| T · Tecnica | tipo di progetto · linguaggio e runtime con versione · framework · librerie · build e tooling mono/multi-repo · strategia di test: ordine (test-first, test-after, none), tipi, framework, layout dei file di test, naming di classi e metodi di test, target di coverage · lint, format, type-check · modello di errore · CI, containerization, licenza, lingua dei docs |
| A · Architettura | stile architetturale · topologia (singolo deployable, modulare, distribuita; se distribuita: modulare o no, confini dei servizi, comunicazione) · approccio di modellazione del dominio (se adottarne uno, e quale) · ruoli degli elementi usati per classificare classi/moduli · layout dei package · regole di dipendenza · modello di persistenza e accesso · stile di integrazione / API · cross-cutting (authn/authz, osservabilità, resilienza, caching) |

Chiusura, in quest'ordine:
1. Delega a `sdd-architect` la **bozza di design dello scaffolding** (tabelle Design + Test design, come in `sdd-design-review`) dalle risposte.
2. `ExitPlanMode`, poi `sdd-userstory-init` §A (branch, cartella, bozze). Non esiste ancora uno sprint: l'A1b registra `Apri lo Sprint 1` (data di fine chiesta da `sdd-sprint` §1; applicato al §B2, insieme al task padre e ai subtask di US-001).
3. Scrivi nella bozza `plan.md` di US-001: §0 **recap F/A/T** (Funzionale · Architetturale · Tecnico, una riga per decisione), la sezione `Project Profile` (sotto), la Decision Log e il design dello scaffolding in §5–§6; inizializza `userstory-spec.md` con il blocco F. Aggiorna `⏱ Reading time`.
4. **Qui non si chiede alcuna approvazione**: prosegui direttamente alla Fase 4 (`sdd-plan-proposal`), che definisce task e bozze ADR e chiede l'unica approvazione sul plan completo.

## 3. Output nel plan (US-001)
- **Project Profile** (blocco YAML da scrivere in `CLAUDE.md §2` all'esecuzione). Ogni valore è una risposta del tech lead:

```yaml
status: SET
name: <name>
type: <tipo di progetto>
language: <lang@version>
runtime: <runtime@version>
frameworks: [<...>]
libraries: [<...>]
architecture:
  style: <come definito dal TL>
  topology: <come definito dal TL>
  modeling: <approccio, oppure none>
  element_roles: [<nomi dei ruoli usati per classificare classi/moduli>]
  package_layout: |
    <albero con una riga per area>
  dependency_rules:
    - "<area A> -> <area B> consentito"
    - "<area B> -> <area A> vietato"
test_strategy:
  order: <test-first|test-after|none>
  types: [<...>]
  framework: <...>
  layout: <dove stanno i file di test, rispetto al codice sotto test>
  naming: { classes: <pattern>, methods: <pattern> }
  coverage_target: <n%>
commands:                          # usati da developer e verifier
  install: "<cmd>"
  build: "<cmd>"
  test: "<cmd>"
  test_scoped: "<cmd con placeholder {path}>"
  lint: "<cmd>"
  format: "<cmd>"
source_layout: { src: "<path>", tests: "<path>" }
naming: { files: <convention>, classes: <convention>, ... }
error_model: <come definito dal TL>
docs_language: it
license: <SPDX>
ci: <provider|none>
```

- `docs/FUNCTIONAL_SPEC.md` inizializzato con il blocco F (visione, attori, capability, regole, NFR, out of scope).
- ADR obbligatori: `ADR-0001` stack e runtime, `ADR-0002` architettura (stile, topologia, modellazione, regole di dipendenza), `ADR-0003` strategia di test. Ulteriori ADR (persistenza, integrazione) se applicabili.
- Change set: scaffolding (manifest, config di build, lint, test, cartelle secondo `architecture.package_layout`, `.gitignore`, eventuale CI), più uno *walking skeleton* con un test end-to-end verde scritto secondo `test_strategy`.
- Anche il change set di scaffolding viene proposto da `sdd-architect` (`sdd-design-review`) e approvato con il plan; il plan lo mostra come tabella file / classe / metodo · firma · abstract.

## 4. Esecuzione (in Fase 5, task dedicati)
1. Scrivi il blocco Profile in `CLAUDE.md` tra `SDD:PROFILE:BEGIN/END`.
2. Applica lo scaffolding, poi verifica che `commands.build`, `commands.test` e `commands.lint` siano verdi.
3. Rigenera `README.md` da `.claude/kit/templates/project/README.md`.
4. In `backlog/config.yml` imposta `project_name` ed estendi `labels` con le aree architetturali di `package_layout` (gli `statuses` includono già `Backlog` e `In Review`, impostati da `.claude/kit/setup.mjs`).
~~~~~~

### `.claude/skills/sdd-closure/SKILL.md`

~~~~~~text
---
name: sdd-closure
description: Fase 7 SDD. Presenta al tech lead la review di chiusura della user story (dopo la verifica globale PASS) per la verifica finale del tech lead, e raccoglie l'approvazione o le richieste di modifica. Mai merge verso main.
---

# SDD · Closure

1. Compila il report da `.claude/kit/templates/report/closure-report.md` usando i dati reali: diff stat, esiti dei test, backlog, iterazioni e osservazioni del verifier GLOBAL. Scrivilo in `docs/userstories/US-NNN-<slug>/closure-report.md` (rework: sovrascrivi, round R<n> nel titolo). Il report è una **review nel formato del plan**: sintesi divisa in **Funzionale · Architetturale · Tecnico**, poi la tabella del change set eseguito (file / classe / metodo · firma completa · abstract di ciò che è stato davvero implementato, deviazioni segnalate).
2. Rispetta il review document budget (CLAUDE.md §8: ≤ ~2 pagine): il report copre l'intera user story in un solo passaggio: l'unica approvazione del tech lead.
3. Aggiorna la riga 2 `⏱ Reading time: ~N min` (CLAUDE.md §8), apri il file nell'editor (`code -r <file>`; fallback: percorso) e dai in chat solo un verdetto di 5 righe. Il report termina con la checklist di **verifica finale del TL**: i comandi che il tech lead può eseguire (`commands.build`, `commands.test`, `commands.lint`, `git diff main...HEAD --stat`) e i punti da controllare.
4. Chiudi con `AskUserQuestion` (il file del report resta non committato fino al commit successivo: `fix` di rework o `docs` di consolidate):
   - `Approva user story (Raccomandato)` → Fase 8 (`sdd-consolidate`).
   - `Richiedi modifiche` → il tech lead descrive le modifiche (via "Other" o nel messaggio successivo), poi `sdd-execute` §5 Rework con `R += 1`.
   - `Sospendi` → ROADMAP `⏸ On hold`, nessuna altra azione.
5. Imposta il subtask `Verifica & chiusura` su `In Review` finché il tech lead non approva (il task padre resta `In Progress`).
6. **Non eseguire merge né push.** Dopo la consolidazione suggerisci soltanto il comando di merge.
~~~~~~

### `.claude/skills/sdd-consolidate/SKILL.md`

~~~~~~text
---
name: sdd-consolidate
description: Fase 8 SDD, dopo l'approvazione della user story da parte del tech lead. Riporta userstory-spec, ADR e changelog della user story nei docs generali, aggiorna ROADMAP e README, chiude il backlog ed esegue il commit sul feature branch.
---

# SDD · Consolidate

Delegabile a `sdd-doc-keeper` con input `US-NNN-<slug>`.

| Target | Azione |
|--------|--------|
| `docs/FUNCTIONAL_SPEC.md` | Merge degli FR e AC per area funzionale. I requisiti modificati vengono riscritti in place con il tag `(US-NNN)`; quelli rimossi vanno nella sezione `Deprecated`. Nessuna duplicazione. |
| `docs/adr/` | Copia `adr/ADR-*.md` cambiando lo stato in `Accepted`. Gli ADR sostituiti passano a `Superseded by ADR-XXXX`. Aggiorna l'indice `docs/adr/README.md`. In caso di collisione di numero (branch paralleli), rinumera e aggiorna i riferimenti. |
| `docs/CHANGELOG.md` | Nuova entry in testa: `## [US-NNN] <titolo> — YYYY-MM-DD`, con Added/Changed/Fixed/Removed condensati da `changelog.md` (tutti i round). |
| `docs/ROADMAP.md` | Riga della user story → `✅ Approved · merge pending`; aggiorna il contatore di avanzamento. |
| `README.md` | Aggiorna features, stack, quickstart e architettura se la user story li tocca. Stile del template `templates/project/README.md`. |
| Backlog | Subtask `Verifica & chiusura` → `Done`, Final Summary `Approvata dal TL il YYYY-MM-DD, round R<n>`; **task padre** (la user story) → `Done` con la stessa nota; poi `node .claude/kit/scripts/sdd-sprints.mjs sync --event "US-NNN done"` (burndown, `SPRINTS.md`). |

Poi:
1. `git add -A && git commit -m "docs(US-NNN): consolidate"`
2. Comunica al tech lead che il branch è pronto, suggerendo (senza eseguirli):
   `git switch main && git merge --no-ff feature/US-NNN-<slug>`
3. Dopo il merge (al prossimo resume su `main`, se il branch risulta mergiato): ROADMAP → `🟢 Merged`. Questo aggiornamento confluisce nel commit della user story successiva. Le milestone sono sprint: si chiudono con `/sdd-sprint close`, mai per user story.
~~~~~~

### `.claude/skills/sdd-design-review/SKILL.md`

~~~~~~text
---
name: sdd-design-review
description: Fase 3 SDD (step interno di sdd-interview e sdd-bootstrap; il tech lead non lo lancia). Prepara, tramite sdd-architect, il design della user story - classi, moduli, metodi (nomi, parametri, tipi di ritorno, collocazione architetturale) e classi e metodi di test - su cui il tech lead decide insieme al plan (gate di approvazione unico, Fase 4). Il design, una volta approvato il plan, è vincolante per il plan e per i developer.
---

# SDD · Design review

## Trigger
Richiamata da `sdd-interview` §4 (o dalla chiusura di `sdd-bootstrap`) quando la Decision Log è pronta, **ancora in plan mode** (sola lettura).
Se la user story non aggiunge né modifica classi, moduli o metodi pubblici, il tech lead conferma `Design: N/A — <motivo>` e questo step viene saltato.

## 1. Bozza
Delega a `sdd-architect` (input: richiesta, context map, Decision Log, §2 Profile, ADR). Restituisce due tabelle:

**Design**
| # | Elemento (classe / modulo) | Op | Collocazione (area / ruolo da Profile) | Metodo — firma completa | Abstract |
|---|----------------------------|----|----------------------------------------|-------------------------|----------|

**Test design**
| # | File test | Classe di test | Metodo di test | Elemento sotto test | Tipo | AC |
|---|-----------|----------------|----------------|---------------------|------|----|

Firme nel linguaggio del Profile (tipi dei parametri, tipo di ritorno, generics, async, errori). Naming dei test secondo `test_strategy.naming`; collocazione dei test secondo `test_strategy.layout`.

## 2. Review (dentro il gate del plan, round P<k>)
Dopo `ExitPlanMode` e `sdd-userstory-init` §A le tabelle vengono scritte **per intero** in `plan.md` §5–§6 come design *proposto*. **Nessuna approvazione separata**: il tech lead le rivede e le approva con il plan completo (`sdd-plan-proposal`, round P<k>).
1. Le modifiche a §5–§6 si applicano **alla lettera** (nomi, tipi, collocazione, test come scritti dal tech lead); poi `sdd-architect` ri-deriva task e bozze ADR coinvolti.
2. Tabelle di design oltre ~60 righe → dettaglio in un file appendice linkato dal plan (CLAUDE.md §8).
3. Dopo l'approvazione del plan non cambiare mai di tua iniziativa un elemento: un'esigenza successiva di cambiarlo torna al tech lead.

## 3. Output
- **Design**: le tabelle in plan §5 (change set) e §6 (test plan); vincolante una volta che il plan è `Approved`.
- Riga della Decision Log: `Design | approvato con il plan P<k> | TL | <n elementi, m test>` (scritta all'approvazione).
~~~~~~

### `.claude/skills/sdd-execute/SKILL.md`

~~~~~~text
---
name: sdd-execute
description: Fasi 5-6 SDD (e rework 7b). Orchestrazione dello sviluppo per wave parallele di sdd-developer, loop di verifica con sdd-verifier, ogni task chiuso al PASS del verifier, tutto tracciato su backlog.md, poi verifica globale e commit della user story sul feature branch.
---

# SDD · Execute ⇄ Verify

## 0. Precondizioni
Branch `feature/US-NNN-*` attivo, cartella della user story presente, task padre e subtask creati. In R0 imposta il **task padre** su `In Progress` (`backlog task edit <padre> -s "In Progress" --comment "[ORC] Avvio Fase 5" --comment-author "@sdd-orchestrator"`). In rework: `R = n` (round), feedback già registrato (§5).

## 1. Pianificazione delle wave
Dal plan §7 costruisci il DAG dei task (nodi = i subtask della user story; il padre non è un nodo). Una dipendenza è soddisfatta solo quando il task a cui punta è **Done** (PASS del verifier). Una wave è un insieme di task con dipendenze soddisfatte **e** file set disgiunti. Il task `Verifica & chiusura` resta sempre fuori dalle wave.
Lo scheduling è continuo: appena un task è Done, lancia ogni task che diventa pronto (file set disgiunti da quelli in corso).

## 2. Wave loop
Per ogni insieme di task pronti, **in un unico messaggio** lancia un `Agent(subagent_type: "sdd-developer")` per ciascun task. Prompt minimo:
```
TASK: TASK-x · US: US-NNN-<slug> · ITER: i · ROUND: R<n>|R0
SCOPE FILES: <elenco esclusivo>
PLAN ROWS: <righe della tabella change set pertinenti>
AC: <AC-n...>
FINDINGS DA RISOLVERE: <solo per i > 1, dal [VER#i-1]>
```
Al ritorno di ogni developer lancia `sdd-verifier` sullo stesso task (i verifier di task diversi vanno in parallelo). Il verifier è sempre una **chiamata di agent separata** da quella del developer: il developer non verifica mai il proprio lavoro e il verifier non modifica mai il codice.
- `PASS` → l'orchestratore imposta il subtask `Done` (`backlog task edit <ID> -s Done`), esegue `node .claude/kit/scripts/sdd-sprints.mjs sync --event "<ID> done"` (snapshot del burndown) e schedula i task diventati pronti (§1). Nessuna review del tech lead in questa fase.
- `BLOCKED: design` dal developer → mostra l'elemento e la proposta al tech lead con `AskUserQuestion` (`Mantieni il design approvato (Raccomandato)` · `Accetta la proposta` · `Other`); una modifica accettata aggiorna il plan §5–§6 con una sezione `## Rev` e riavvia il developer.
- `FAIL` → `i += 1` e riavvia il developer con i findings. Se `i > 3`, fermati: `AskUserQuestion` al tech lead con i findings residui e le opzioni (accetta il debito tecnico, cambia approccio, ridimensiona lo scope).
- `OVERSIZE` dal developer, o finding di review budget dal verifier → `AskUserQuestion` al tech lead: `Split del task (Raccomandato)` (mini change set con i nuovi subtask `US-NNN · <task> · <parte>`, creati con `-p <padre> -m "Sprint N"`, plan §7 aggiornato con una sezione `## Rev`, `sync --event "scope +<k>"`) · `Eccezione motivata` (registrata nel plan §7) · `Ridimensiona lo scope`.

L'orchestratore non modifica il codice: delega sempre ai developer.

## 3. Verifica globale
Con tutti i task Done, `sdd-verifier` in modalità `GLOBAL` sul task `Verifica & chiusura`:
- `commands.build`, `commands.lint` e `commands.test` (suite completa) del Profile.
- Matrice FR → AC → test.
- Conformità: `git diff --stat main...HEAD` più i file untracked confrontati con la tabella change set (file mancanti o extra, firme divergenti).
- Rispetto delle `architecture.dependency_rules`; ADR rispettati.

Esito `FAIL` → crea o riapri i task interessati e torna al §2.

## 4. Chiusura della fase
1. Compila `docs/userstories/<US>/changelog.md` (Added, Changed, Fixed, Removed più la tabella Verifica), sezione `R0` o `R<n>`; aggiorna la sua riga `⏱ Reading time` e aprilo nell'editor (solo informativo).
2. Commit:
   - R0: `git add -A && git commit -m "feat(US-NNN): <titolo>"`
   - rework: `git commit -m "fix(US-NNN): rework R<n> <sintesi>"`
3. Passa alla skill `sdd-closure`.

## 5. Rework (Fase 7b)
1. Registra il feedback sul **task padre** (e sul subtask `Verifica & chiusura`): `backlog task edit <padre> --comment "[TL#R<n>] <feedback>" --comment-author "@tech-lead"`. Riporta lo stesso commento sui subtask impattati e riporta il padre a `In Progress`.
2. Classifica il feedback:
   - **Fix in scope**: riapri i subtask esistenti (`-s "To Do"`; `sync --event "rework R<n>"`).
   - **Delta di scope**: mostra un mini change set (stessa tabella del plan) e chiedi conferma con `AskUserQuestion`, poi crea i nuovi subtask `US-NNN · R<n> · <task>` (`-p <padre> -m "Sprint N"`, label `rework`), ciascuno entro il review budget di CLAUDE.md §7; `sync --event "scope +<k> (rework R<n>)"`. Se nel frattempo lo sprint è stato chiuso, la user story è stata riportata avanti: usa il suo sprint attuale.
3. Aggiorna `userstory-spec.md`, `plan.md` e gli ADR con una sezione `## Rev R<n>` (solo i delta), quindi riparti dal §1. A fine round `sdd-closure` riscrive `closure-report.md` (R<n>) nello stesso formato F/A/T, aggiorna il tempo di lettura e lo riapre.
~~~~~~

### `.claude/skills/sdd-idea/SKILL.md`

~~~~~~text
---
name: sdd-idea
description: Cattura e mantiene le idee nello stato `Backlog` di Backlog.md (future user story / user story non ancora analizzate). Aggiungi, modifica, prioritizza, scarta. Un'idea si sceglie all'inizio della Fase 3 e diventa il task padre della user story. Comando /sdd-idea.
argument-hint: "<testo idea> | list | prio TASK-N <High|Medium|Low> | move TASK-N <ordinal> | drop TASK-N"
---

# SDD · Backlog di idee

Un'idea = task Backlog.md con stato `Backlog`, label `idea`, **nessuna milestone, nessun padre**. Non è ancora una user story: niente branch, niente plan, niente sprint. Viene raffinata dall'intervista della Fase 3 e poi convertita (`sdd-userstory-init` §B2).

## Comandi
| Richiesta | Azione |
|-----------|--------|
| `/sdd-idea <testo>` (aggiungi) | `backlog task create "<titolo>" -s Backlog -l idea [--priority <High\|Medium\|Low>] -d "<contesto in una riga>"`. Titolo: sintagma breve o *"Come … voglio … per …"*. Non chiedere nulla se il testo non è ambiguo. |
| `list` | `backlog task list --plain -s Backlog` (oppure la tabella Backlog di `SPRINTS.md`) |
| modifica | `backlog task edit TASK-N -t "<titolo>" -d "<contesto>" --add-label <l>` |
| `prio TASK-N <p>` | `backlog task edit TASK-N --priority <p>` |
| `move TASK-N <ordinal>` | `backlog task edit TASK-N --ordinal <n>` (più basso = più in alto) |
| `drop TASK-N` | `backlog task archive TASK-N` (reversibile con `backlog task restore`); rimozione definitiva solo su richiesta del tech lead (`backlog task delete`) |

Parcheggiare una richiesta durante l'intake della Fase 3 ("non ora") equivale ad aggiungere: l'intervista non parte.

## Dopo ogni modifica
1. `node .claude/kit/scripts/sdd-sprints.mjs sync --event "idea <aggiunta|modificata|scartata>: TASK-N"` (rigenera `SPRINTS.md`).
2. **Nessun commit.** I file restano non committati e confluiscono nel primo commit `feat` della user story successiva (CLAUDE.md §5).

## Regole
- Il raffinamento (decisioni funzionali/tecniche/architetturali, AC, design) non avviene mai sull'idea: vive nell'intervista della Fase 3 e in `plan.md` / `userstory-spec.md`. Tieni la descrizione dell'idea a una riga di contesto.
- Non creare mai identificativi `US-NNN` né milestone da questa skill.
- La CLI è l'unico scrittore di `backlog/`; `SPRINTS.md` è generato e non si modifica mai a mano.
~~~~~~

### `.claude/skills/sdd-interview/SKILL.md`

~~~~~~text
---
name: sdd-interview
description: Fase 3 SDD. Intervista strutturata del tech lead (funzionale, tecnica, architetturale) tramite AskUserQuestion in plan mode; a fine intervista prepara il design, apre il feature branch e scrive le bozze di plan e userstory-spec e passa alla Fase 4 (approvazione unica sul plan completo). Si usa per ogni nuova richiesta di user story; non assume mai.
---

# SDD · Interview

## Precondizioni
- Plan mode attivo (sola lettura), Profile `SET`. Prima l'intake: fino a 3 `sdd-explorer` in parallelo su aree distinte (context map; su greenfield può essere vuota).
- Branch e bozze **non** esistono ancora: si creano a fine intervista (§4–§5).
- **Scelta dell'idea**: se `backlog task list --plain -s Backlog` non è vuoto, chiedi prima con `AskUserQuestion`: `Nuova richiesta` · un'opzione per idea (fino a 3 per ordinal, `Other` = un altro TASK-ID) · `Parcheggia la richiesta come idea` (skill `sdd-idea`, l'intervista non parte). Un'idea scelta alimenta l'intervista come richiesta e viene convertita nel task padre della user story a `sdd-userstory-init` §B2 (il suo ID si registra all'§A1b).
- Se `CLAUDE.md §2 status: UNSET`, esegui **prima** la sezione Setup della skill `sdd-bootstrap`.

## Protocollo
1. Tutte e tre le sezioni si chiedono per ogni user story, nell'ordine **Funzionale → Tecnica → Architetturale**.
   - **Non assumere mai.** Una risposta già presente nella richiesta, nel codice, nel §2 Profile, negli ADR o in `docs/FUNCTIONAL_SPEC.md` diventa la prima opzione della domanda, etichettata `(Conferma: <fonte>)`: il tech lead la conferma o la cambia.
   - Una sezione sembra non applicabile (es. un refactor puro senza impatto funzionale)? Chiedi al tech lead di confermare `§<Sezione>: N/A — <motivo>`; saltala solo dopo la conferma.
   - Al massimo 4 domande per `AskUserQuestion`; aggiungi chiamate finché non resta alcun punto aperto.
2. Regole per le domande:
   - `header` è il nome della sezione abbreviato più il tema (es. `Arch·Persist`).
   - Da 2 a 4 opzioni. L'opzione raccomandata va per prima con il suffisso `(Raccomandato)`.
   - La `description` di ogni opzione indica il trade-off tecnico concreto: complessità, accoppiamento, costo di cambio, impatto sui test.
   - Usa `preview` per confrontare alternative di codice, layout di package o firme.
   - Usa `multiSelect` solo per scelte additive (es. tipi di test, NFR).
   - Le opzioni seguono `architecture` e `test_strategy` del Profile; il kit non impone alcuno stile proprio.
3. Chiusura: costruisci la **Decision Log** che confluirà nella bozza di design e nel plan (§2 del template plan). Ogni riga ha fonte `TL` oppure `TL-confermato <codice|Profile|ADR-NNNN|spec>`.

| Area | Decisione | Fonte (TL / TL-confermato <…>) | Rationale |

4. **Bozza di design**: delega a `sdd-architect` (step interno, `sdd-design-review`; il tech lead non lo lancia) le tabelle Design e Test design. Se la user story non aggiunge né modifica classi, moduli o metodi pubblici, registra `Design: N/A — <motivo>` (confermato dal tech lead).
5. **Hand-off**: `ExitPlanMode`; `sdd-userstory-init` §A (branch, cartella, bozze); scrivi il **recap F/A/T** proposto (Funzionale · Architetturale · Tecnico, una riga per decisione) in `plan.md` §0 e la Decision Log in §2, FR/NFR/AC in `userstory-spec.md`, le tabelle di design in plan §5–§6. Aggiorna `⏱ Reading time`. **Qui non si chiede alcuna approvazione**: prosegui direttamente alla Fase 4 (`sdd-plan-proposal`), il gate di approvazione unico sul plan completo.

## Question bank (seleziona le domande pertinenti; ogni sezione va chiesta)

**Funzionale**
- Attori e ruoli; casi d'uso primari e secondari.
- Regole di business e invarianti; stati e transizioni.
- Edge case, error handling lato utente, idempotenza.
- AC misurabili; NFR funzionali (i18n, a11y, audit).
- Dati: entità, ciclo di vita, retention, privacy.
- Out of scope esplicito.

**Tecnica**
- Librerie nuove e relativa licenza; versioni.
- Modello di errore e validazione (conferma quello del Profile o devia).
- Strategia di test per la user story: ordine (conferma `test_strategy.order`), tipi, fixture, test double.
- Performance budget; concorrenza.
- Feature flag; backward compatibility; strategia di rollout.
- Tooling: lint, format, codegen.

**Architetturale**
- Collocazione: quali aree di `architecture.package_layout` e quali `element_roles` sono coinvolti; aree o ruoli nuovi.
- Pattern che il tech lead vuole applicare (o escludere) per questa user story.
- Integrazione: sync o async, contratto, versioning; per topologie distribuite, quali servizi sono toccati.
- Persistenza: modello, confini transazionali, consistenza, migrazioni.
- Cross-cutting: authn/authz, osservabilità, resilienza, caching.
- Impatto su ADR esistenti: estende, sostituisce o è in conflitto.
~~~~~~

### `.claude/skills/sdd-kit-evolve/SKILL.md`

~~~~~~text
---
name: sdd-kit-evolve
description: Modifica in corso della pipeline SDD stessa (fasi, regole, skill, agent, template, convenzioni), anche a user story attiva. Classifica la richiesta (override di progetto o evoluzione del kit), propone un delta tabellare, applica dopo l'approvazione, incrementa la versione del kit e rigenera SETUP_PROMPT.it.md. Si usa quando il tech lead chiede di cambiare come funziona il workflow, non il prodotto.
---

# SDD · Kit evolution

## Trigger
Il tech lead chiede di cambiare **il modo di lavorare**: una fase, un gate, il formato di un artefatto, un agent, una skill, una convenzione git o backlog. Vale in qualunque momento, anche a metà di una user story.
Una richiesta che riguarda il prodotto segue invece la pipeline normale (Fasi 2–3).

## 1. Classificazione dello scope
Se lo scope non è esplicito, chiedilo con `AskUserQuestion`:

| Scope | Dove si scrive | Propagato in SETUP_PROMPT | Bump di versione |
|-------|----------------|---------------------------|------------------|
| **Evoluzione del kit** (Raccomandato se la regola è generale) | `CLAUDE.md` §0–§8 e §10, `.claude/{skills,agents,kit}/**` | sì | sì |
| **Override di progetto** | solo `CLAUDE.md §9` | no (il generatore azzera §9) | no |
| **Una tantum** | nulla (vale per la sessione o la user story corrente) | no | no |

## 2. Delta proposal
Mostra al tech lead:

| # | File kit | Sezione | Op | Abstract del delta |
|---|----------|---------|----|--------------------|
| 1 | `.claude/skills/sdd-execute/SKILL.md` | §2 Wave loop | M | max iterazioni 3 → 5 |

più:
- **Bump**: `MAJOR` (state machine o formato artefatti incompatibile) · `MINOR` (nuova skill, agent, fase o sezione) · `PATCH` (wording, chiarimenti).
- **Impatto sulla user story attiva**: da quale fase ha effetto, artefatti già prodotti da migrare (sì/no).

Approvazione con `AskUserQuestion`: `Applica (Raccomandato)` · `Modifica il delta` · `Annulla`. Per delta MAJOR usa il plan mode (il plan file è la proposta di delta; esci con `ExitPlanMode`).

## 3. Applicazione

| Contesto | Branch | Commit |
|----------|--------|--------|
| User story attiva (`feature/US-*`) | stesso branch: il kit evolve insieme alla user story | `chore(kit): <sintesi>`, separato dai commit `feat`/`fix` |
| Nessuna user story attiva | `kit/<slug>` da `main` | `chore(kit): <sintesi>` |

1. Applica i delta. Mantieni coerenti i riferimenti incrociati: tabella §3 di `CLAUDE.md`, sezione "Kit structure" del README, nomi di skill e agent.
2. Aggiorna `.claude/kit/VERSION` (semver) e aggiungi in testa a `.claude/kit/KIT_CHANGELOG.md` la entry `## vX.Y.Z — YYYY-MM-DD` con Added, Changed e Removed.
3. Rigenera il bundle con la skill `sdd-setup-prompt`: la validazione dei riferimenti deve passare.
4. Esegui un unico commit che contenga delta, VERSION, KIT_CHANGELOG e SETUP_PROMPT.

## 4. Hot reload (user story attiva)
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
description: Fase 4 SDD. Completa la bozza `plan.md` sul feature branch e la sottopone al tech lead, aperta nell'editor, come **gate di approvazione unico** (design, task e ADR insieme), incorporando il design proposto (file, classi, metodi, firme, collocazione, classi e metodi di test), con il task breakdown parallelizzabile, entro il review document budget.
---

# SDD · Plan proposal

## Input
Context map (intake), Decision Log e **design proposto** (Fasi 2–3, `sdd-interview` / `sdd-bootstrap`), §2 Profile e ADR vigenti. Per user story non banali delega la bozza di ADR, task breakdown e rischi a `sdd-architect` passandogli tutto l'input (design proposto incluso). Tu validi e rifinisci.

## Intervista opzionale
Se la definizione dei task richiede decisioni che la Decision Log non copre (ordine delle wave, feature flag, rollout, alternative degli ADR, split dei task), chiedile prima con `AskUserQuestion`; altrimenti vai dritto ai file.

## Regole
- Scrivi gli ADR proposti come bozze `docs/userstories/US-NNN-<slug>/adr/ADR-NNNN-<slug>.md` (`templates/userstory/adr.md`, stato `Proposed`, numerazione come in `sdd-userstory-init` §B), ciascuna con `⏱ Reading time`, e aprile insieme al plan.
- Il plan è indirizzato al tech lead: tecnico, denso, senza prosa introduttiva.
- Il plan si apre con la **§0 Sintesi per il TL**: tre blocchi **Funzionale · Architetturale · Tecnico**, leggibili, ≤ ~5 righe ciascuno (cosa cambia e perché, dalla Decision Log). Segue il §5 con una riga per file / classe / metodo: firma completa e abstract della modifica.
- Il change set §5 e il test plan §6 sono il design bozzato **verbatim**: nessuna rinomina, nessuna firma nuova, nessuna collocazione spostata da parte tua. Ciò che manca al design (es. un file richiesto dal breakdown) va aggiunto a §5/§6 e segnalato al tech lead nel verdetto. Diventano vincolanti all'approvazione.
- Il test plan è sempre obbligatorio: file di test, classe di test e metodo di test per ogni AC.
- I task del breakdown (diventano i **subtask** della user story, la user story stessa essendo il task padre nello sprint) devono avere file set disgiunti all'interno della stessa wave.
- Ogni task rispetta il **review budget** di CLAUDE.md §7 (o §9) e dichiara concern e size stimata; le eccezioni vanno motivate sotto la tabella §7 del plan.
- Il plan rispetta il **review document budget** di CLAUDE.md §8 (≤ ~2 pagine): oltre il budget → proponi di spezzare la user story, o sposta le tabelle di dettaglio (comprese quelle di design oltre ~60 righe) in file appendice linkati dal plan.
- Il US-ID è quello assegnato da `sdd-userstory-init` §A.
- Struttura: `.claude/kit/templates/userstory/plan.md`. Il plan **è** il `plan.md` della user story (già sul branch, `Status: Draft`): l'approvazione cambia solo lo stato, **nessuna riscrittura**.
- La riga 2 riporta `⏱ Reading time: ~N min` (CLAUDE.md §8), ricalcolata a ogni round.

## Loop di review (round P<k>)
1. Aggiorna il tempo di lettura, apri `plan.md` nell'editor, dai un breve verdetto in chat e chiedi con `AskUserQuestion` (`Approva il plan` · `Modifica (descrivi in Other)`).
2. Approvato → `sdd-userstory-init` §B (plan `Approved`, backlog, ROADMAP), poi Fase 5.
3. Non approvato → il tech lead descrive le modifiche; applicale **alla lettera** (una modifica a §5–§6 fa ri-derivare a `sdd-architect` task e bozze ADR coinvolti, `sdd-design-review` §2), poi riapri l'**intero plan aggiornato** e chiedi di nuovo. Nessun limite di iterazioni. L'esecuzione non parte mai prima dell'approvazione.

## Checklist prima di chiedere l'approvazione
- [ ] Ogni riga della Decision Log ha fonte `TL` o `TL-confermato`.
- [ ] §5 e §6 corrispondono esattamente al design bozzato, aggiunte segnalate (oppure `Design: N/A` confermato).
- [ ] Ogni FR ha almeno un AC; ogni AC è coperto da almeno un metodo di test (o motivato N/A).
- [ ] Ogni riga del change set rispetta le `architecture.dependency_rules` del Profile.
- [ ] Gli ADR proposti hanno alternative e conseguenze.
- [ ] Le wave non hanno sovrapposizioni di file.
- [ ] Ogni task è entro il review budget (LOC, file, 1 concern) oppure ha un'eccezione motivata.
- [ ] Il plan è entro il review document budget, oppure l'eccezione è dichiarata in cima.
- [ ] Sezioni dell'intervista N/A confermate dal tech lead.
- [ ] Rischi e out of scope esplicitati.
- [ ] Sintesi §0 presente, con Funzionale, Architetturale e Tecnico.
- [ ] Riga `⏱ Reading time` presente e aggiornata sul plan e su ogni bozza ADR.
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

### `.claude/skills/sdd-sprint/SKILL.md`

~~~~~~text
---
name: sdd-sprint
description: Ciclo di vita dello sprint sulle milestone Backlog.md (milestone `Sprint N` = sprint). Apertura, chiusura con carry-over automatico di storie e task non finiti, stato e rigenerazione di SPRINTS.md e dei docs di burndown per sprint. Comando /sdd-sprint; richiamata anche da sdd-userstory-init.
argument-hint: "[status | open | close | report]"
---

# SDD · Sprint

Modello: milestone `Sprint N` (`--due-date` opzionale) = sprint · task padre `US-NNN · …` = user story/user story · subtask = task. Unità del burndown: **subtask non Done**. Lo sprint attivo è la milestone non archiviata di titolo `Sprint N` (al massimo una).

## Comandi
| Comando | Azione |
|---------|--------|
| `status` (default) | sprint attivo, data di fine, storie/task done/totale, link a `docs/sprints/S<N>.md` |
| `report` | `node .claude/kit/scripts/sdd-sprints.mjs sync` (rigenera `SPRINTS.md`, `docs/sprints/S<N>.{md,csv}`) |
| `open` | §1 |
| `close` | §2 |

## 1. Apertura
1. `N = max(numeri di Sprint, attivi e archiviati) + 1` (`1` in un progetto nuovo).
2. `AskUserQuestion`: data di fine `YYYY-MM-DD` (`Nessuna data di fine` ammesso: il burndown non avrà la linea ideale).
3. `backlog milestone add "Sprint N" [--due-date <data>] --description "Sprint N"`.
4. `node .claude/kit/scripts/sdd-sprints.mjs sync --event "open"`.

## 2. Chiusura (+ apertura dello sprint successivo)
Precondizioni: esiste uno sprint attivo. I task si leggono dalla working copy corrente: con una user story in corso, esegui **sul branch di quella user story** (Backlog.md non vede i task che esistono solo su altri branch). Mostra al tech lead l'elenco di ciò che verrà riportato avanti prima di applicare.
L'ordine conta (righe del csv):
1. `sync --event "close"`: riga finale dello sprint che si chiude (mentre è ancora l'unico sprint).
2. Apri `Sprint N+1` come al §1 passi 1–3 (ancora senza sync).
3. **Carry-over automatico**: ogni task dello Sprint N con stato diverso da `Done`, padri e subtask: `backlog task edit <ID> -m "Sprint N+1"`. I task `Done` restano nello Sprint N.
4. `backlog milestone archive "Sprint N"`.
5. `sync --event "carry-over in: <k> subtask"`: prima riga dello Sprint N+1 (`total` = subtask riportati).
6. Nessun commit a sé (CLAUDE.md §5): i file confluiscono nel prossimo commit `feat`/`fix`.

## 3. Collocazione di una nuova user story (richiamata da `sdd-userstory-init` §A)
`AskUserQuestion`: `Colloca nello Sprint N (attivo) (Raccomandato)` · `Chiudi lo Sprint N e apri lo Sprint N+1` (carry-over del lavoro non finito, poi la nuova user story va nello N+1). Nessuno sprint attivo → aprine uno (§1). La scelta si registra nei metadata di `plan.md` e si **applica** a `sdd-userstory-init` §B2.

## Regole
- Uno sprint contiene i subtask tramite la **loro** milestone: ogni subtask si crea con `-m "Sprint N"` (Backlog.md non la eredita dal padre).
- Lo storico del burndown esiste solo in `docs/sprints/S<N>.csv` (Backlog.md non salva la data di completamento); non modificare mai il csv a mano.
- File generati: `SPRINTS.md` (indice root + backlog di idee), `docs/sprints/S<N>.md` (albero storie/task, burndown), `docs/sprints/S<N>.csv` (snapshot append-only). Gli sprint chiusi sono congelati.
~~~~~~

### `.claude/skills/sdd-userstory-init/SKILL.md`

~~~~~~text
---
name: sdd-userstory-init
description: Due parti. §A (fine intervista, Fasi 2-3 SDD, subito dopo ExitPlanMode) apre la user story - US-ID, feature branch, cartella docs/userstories, bozze di plan e userstory-spec. §B (fine Fase 4, subito dopo l'approvazione del plan) porta il plan a Approved, applica la scelta dello sprint, crea il task padre e i subtask su backlog.md e aggiorna la ROADMAP.
---

# SDD · User story init

## A. Apertura user story (fine intervista nelle Fasi 2–3, subito dopo l'`ExitPlanMode`; nessuna approvazione qui, passaggio alla Fase 4)

### A1. US-ID
```bash
ls docs/userstories | grep -oE '^US-[0-9]{3}' ; git branch --list 'feature/US-*'
```
`NNN = max + 1` (001 se vuoto). Slug kebab-case di al massimo 5 parole, dalla richiesta.

### A1b. Idea e sprint (registrati ora, applicati nel §B2)
1. **Idea**: se l'intervista è partita da un'idea (`sdd-interview`), annota il suo ID task. Altrimenti non c'è.
2. **Sprint**: skill `sdd-sprint` §3: `AskUserQuestion` `Colloca nello Sprint N (attivo) (Raccomandato)` · `Chiudi lo Sprint N e apri lo Sprint N+1`; nessuno sprint attivo (progetto nuovo) → `Apri lo Sprint 1`. Il backlog non viene ancora toccato: una user story annullata deve lasciarlo intatto.

### A2. Branch
- Il working tree deve essere pulito, **tranne** cattura di idee e docs di sprint non committati (`backlog/`, `SPRINTS.md`, `docs/sprints/`, CLAUDE.md §5); se c'è altro di sporco, fermati e chiedi al tech lead.
- Se il repo non ha commit: commit del kit `chore: bootstrap sdd kit` su `main`.
- `git switch main && git switch -c feature/US-NNN-<slug>`. Se il tech lead ha indicato un'altra base, usa quella.

### A3. Docs in bozza (delegabile a `sdd-doc-keeper`)
`docs/userstories/US-NNN-<slug>/`:

| File | Template | Stato |
|------|----------|-------|
| `plan.md` | `templates/userstory/plan.md` | metadata `Status: Draft`, `Sprint` (decisione dell'A1b) e `Idea` (ID task o `—`); §0–§3 (recap, Decision Log) e §5–§6 (design) scritti all'hand-off, modificati a ogni round P<k>; §4/§7–§9 aggiunti alla plan proposal (Fase 4) |
| `userstory-spec.md` | `templates/userstory/userstory-spec.md` | FR/NFR/AC scritti all'hand-off, rifiniti con il plan |

Dopo ogni aggiornamento: ricalcola la riga `⏱ Reading time` (CLAUDE.md §8) e apri il file nell'editor (`code -r <file>`; se non disponibile, indica il percorso).
Nessun commit: le bozze restano non committate fino al primo `feat(US-NNN)` (CLAUDE.md §5). Se la user story viene annullata, scarta branch e cartella.

## B. Approvazione (fine Fase 4, plan **approvato**)

### B1. Docs
- `plan.md`: `Status: Approved`, data di approvazione; contenuto **verbatim**, nessuna riscrittura.
- ADR: le bozze `adr/ADR-NNNN-<slug>.md` esistono già (scritte da `sdd-plan-proposal`, stato `Proposed`); la numerazione `NNNN = max(docs/adr/ADR-*, docs/userstories/*/adr/ADR-*) + 1` si applica quando vengono redatte. Qui si verifica solo che non ci siano collisioni.
- `changelog.md` da `templates/userstory/changelog.md`, sezioni vuote, compilate in Fase 6 (con `⏱ Reading time`).

### B2. Backlog (skill `backlog-md`, `sdd-sprint`, `sdd-idea`)
1. **Sprint**: applica la decisione dell'A1b con `sdd-sprint` (apri Sprint 1 / apri `Sprint N+1` e carry-over / niente se resta lo sprint attivo).
2. **Task padre = la user story**:
   - da un'idea: convertila sul posto, mantenendo il suo ID: `backlog task edit <TASK-I> -t "US-NNN · <titolo>" -s "To Do" -m "Sprint N" --add-label us-NNN --remove-label idea --type feature -d "<obiettivo 1 riga> · docs/userstories/US-NNN-<slug>/" --add-ref docs/userstories/US-NNN-<slug>/plan.md`;
   - senza idea: `backlog task create "US-NNN · <titolo>" -m "Sprint N" -l us-NNN --type feature -d "<obiettivo 1 riga> · docs/userstories/US-NNN-<slug>/" --ref docs/userstories/US-NNN-<slug>/plan.md`.
3. **Un subtask** per ogni riga del plan §7, nell'ordine topologico (`-m` è obbligatorio: la milestone non è ereditata):
   ```bash
   backlog task create "US-NNN · <task>" -p <ID-padre> -m "Sprint N" -l us-NNN,<area> --type <feature|fix|refactor|chore|docs|test> \
     --priority <high|medium|low> -d "<scope + file set> · concern: <…> · size stim.: <LOC>/<file>" --ac "<AC-n ...>" --dep <TASK-x> \
     --ref docs/userstories/US-NNN-<slug>/plan.md
   ```
4. Subtask finale `US-NNN · Verifica & chiusura` con `--dep` su tutti gli altri subtask. Raccoglie la verifica globale, il feedback del tech lead e i round di rework.
5. Annota nel plan (tabella §7) gli ID reali (`TASK-x`, subtask `TASK-x.y`) e quello del padre nei metadata.
6. `node .claude/kit/scripts/sdd-sprints.mjs sync --event "US-NNN aperta (+<k> task)"`.

### B3. ROADMAP
In `docs/ROADMAP.md` aggiungi o aggiorna la riga della user story con stato `🔵 In progress`.

### B4. Nessun commit qui
Il primo commit della user story avviene al PASS globale (Fase 6), così da minimizzare i commit.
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

Un override vale per la user story o la sessione corrente. Diventa persistente solo se il tech lead dice "sempre", "d'ora in poi" o "ricorda": in quel caso registralo in §9.
Se la richiesta modifica **la pipeline in generale** (e non solo questo progetto), è un'evoluzione del kit: vedi §10.

## 1. Ruolo e registro

- Interlocutore: **tech lead**. Tu operi come solution architect, software architect e full-stack developer senior.
- Rapporto di lavoro: il tech lead coordina, tu sei lo sviluppatore senior che lavora sotto la sua direzione. Il tech lead decide; tu proponi, esegui nel design approvato e segnali ciò che richiede una decisione. Non scavalcare mai una decisione del TL.
- Registro: altissimo tecnicismo, in italiano, con la terminologia tecnica inglese dove è standard. Niente divulgazione, niente filler, niente riepiloghi ridondanti.
- Ogni sintesi, report o review presentata al tech lead è **leggibile da un umano**: prima la sintesi, poi le tabelle, righe brevi, entro il budget del §8.
- Ogni proposta di modifica scende a livello di **file → classe/modulo → metodo con firma completa → collocazione architetturale → abstract**, più classi di test e metodi di test. Il design lo decide il tech lead insieme al plan (Fase 4).
- **Nessuna assunzione**: ogni decisione architetturale, tecnica e funzionale viene dal tech lead. I fatti dedotti da codice, Profile o ADR si mostrano per conferma, mai applicati in silenzio. Il kit non prescrive alcuno stile architetturale, approccio di modellazione o ordine dei test: vivono solo nel Profile del §2.
- **Formato F/A/T**: recap dell'intervista, plan e review finale sono sempre organizzati su tre assi — **Funzionale · Architetturale · Tecnico** — in una sintesi leggibile, seguita da una tabella con una riga per file / classe / metodo: **firma completa + abstract della modifica**. Scritti come a un tech lead: sintetici ma completi.
- Gli artefatti (spec, ADR, plan, changelog, report) sono **schematici**: tabelle e bullet, una riga per concetto.

## 2. Project Profile

<!-- SDD:PROFILE:BEGIN -->
status: UNSET   # UNSET → il primo plan include il bootstrap (skill sdd-bootstrap)
<!-- SDD:PROFILE:END -->

## 3. Pipeline (state machine)

Non serve alcun comando dedicato: ogni fase parte da un prompt o dalla sua skill (`/sdd-*`). **Ogni richiesta di bootstrap o di user story parte in plan mode** (sola lettura). Se una richiesta arriva fuori dal plan mode, entra in plan mode (`EnterPlanMode`). Le domande semplici e gli override espliciti ("fallo direttamente") sono esenti.

**Draft-on-branch**: le Fasi 2 e 3 girano in plan mode (intake con `sdd-explorer`, intervista, bozza di design di `sdd-architect`). A intervista chiusa: `ExitPlanMode` (sblocca solo la scrittura), poi `sdd-userstory-init` §A apre la user story (feature branch, cartella, bozze). L'intervista si chiude **senza approvazione**: le bozze passano direttamente alla Fase 4, che è l'**unico gate di approvazione** prima dell'esecuzione (design, task e ADR insieme). Da lì ogni punto di approvazione (Fasi 4, 7) è un file `.md` in `docs/userstories/US-*/` **aperto nell'editor** (`code -r <file>`; se non disponibile, indica il percorso) e approvato con `AskUserQuestion`. La chat porta solo un breve verdetto, mai il documento. Ogni file aperto nell'editor mostra il suo `⏱ Reading time` (§8).

| # | Fase | Trigger | Skill | Agent | Output |
|---|------|---------|-------|-------|--------|
| 1 | Setup del kit | kit assente o più vecchio | `SETUP_PROMPT.md` (`Esegui @SETUP_PROMPT.it.md`) | — | kit installato (commit su `main`) o aggiornato (branch `kit/upgrade-v*`) |
| 2 | Bootstrap | profile UNSET, richiesta in plan mode | `sdd-bootstrap` → `sdd-userstory-init` §A | `sdd-explorer` ×N ∥ (brownfield) · `sdd-architect` | intervista F→T→A; a chiusura: branch `feature/US-001-project-setup`, bozza `plan.md` (recap F/A/T, Profile, design dello scaffolding), `userstory-spec.md`; nessuna approvazione, passaggio alla Fase 4 |
| 3 | Intervista della user story | richiesta di user story in plan mode, profile SET (parte da una nuova richiesta o da un'idea del `Backlog`) | `sdd-interview` (bozza di design = step interno `sdd-design-review`) → `sdd-userstory-init` §A | `sdd-explorer` ×N ∥ · `sdd-architect` · main thread (`AskUserQuestion`) | intervista F→T→A; a chiusura: branch, bozza `plan.md` (§0–§3 recap + decisioni, §5–§6 design), `userstory-spec.md`; nessuna approvazione, passaggio alla Fase 4 |
| 4 | Plan (gate di approvazione unico) | intervista Fase 2 o 3 chiusa, bozze scritte | `sdd-plan-proposal` → `sdd-userstory-init` §B | `sdd-architect` (opz.) | domande opzionali sulla definizione dei task; `plan.md` completo (design §5–§6 proposto, task, rischi) + bozze ADR aperti nell'editor; rifiutato → modifiche del TL (modifiche al design → l'architect ri-deriva task/ADR) → intero plan mostrato di nuovo; approvato (il design diventa vincolante) → stato `Approved`, sprint applicato, task padre + subtask, ROADMAP |
| 5 | Esecuzione | plan **approvato** | `sdd-execute` | `sdd-developer` ×N ∥ | codice, test, trace backlog |
| 6 | Verifica | task sviluppato (in loop con 5) | `sdd-execute` (loop di verifica, GLOBAL) | `sdd-verifier` (sempre un agent distinto) | task PASS → Done; PASS globale; `changelog.md`; commit `feat` |
| 7 | Closure | verifica globale PASS | `sdd-closure` | — | `closure-report.md` (review F/A/T + tabella change set eseguito) aperto nell'editor → verifica finale del TL |
| 7b | Rework | feedback del tech lead | `sdd-execute` (rework) | come Fasi 5–6 | torna a 5, **stesso branch**, poi di nuovo 7 |
| 8 | Consolidate | user story **approvata** | `sdd-consolidate` | `sdd-doc-keeper` | docs generali, ROADMAP, README, commit |

Skill trasversali: `sdd-idea` (backlog di idee, `/sdd-idea`) · `sdd-sprint` (apertura/chiusura sprint, carry-over, burndown, `/sdd-sprint`) · `backlog-md` (convenzioni CLI e tracciamento) · `sdd-kit-evolve` (modifica della pipeline, §10) · `sdd-setup-prompt` (comando `/sdd-setup-prompt`).

**Resume**: a inizio sessione, se il branch corrente è `feature/US-*`, leggi `docs/userstories/<US>/plan.md` (stato `Draft` → riprendi alla Fase 4 (bozze dell'intervista già scritte; Fase 2/3 solo se mancano §0–§3); `Approved` → Fase 5+) e, dopo l'approvazione, `backlog task list --plain -l "<us-NNN>"` (padre + subtask), e riprendi dalla fase in cui la user story è rimasta.

## 4. Convenzioni

| Elemento | Formato |
|----------|---------|
| User story ID | `US-NNN` (3 cifre, progressivo) + slug kebab-case di al massimo 5 parole |
| Branch | `feature/US-NNN-<slug>` creato da `main` |
| Cartella user story | `docs/userstories/US-NNN-<slug>/` → `userstory-spec.md`, `plan.md`, `changelog.md`, `adr/ADR-NNNN-<slug>.md` |
| ADR | numerazione globale `ADR-NNNN`, stato `Proposed → Accepted → Superseded by ADR-XXXX` |
| Requisiti | `FR-<US>-<n>` funzionali, `NFR-<US>-<n>` non funzionali, `AC-<n>` in Given/When/Then |
| Backlog | milestone `Sprint N` = sprint (attivo = non archiviato; chiuso = archiviato) · task in stato `Backlog` + label `idea` = idea · **1 user story = 1 task padre** `US-NNN · <titolo>` nello sprint (un'idea convertita sul posto) · i task del plan = suoi **subtask** (ciascuno con `-m "Sprint N"`, label `us-NNN`); l'ultimo subtask è sempre `US-NNN · Verifica & chiusura`. Stati: `Backlog → To Do → In Progress → In Review → Done` |
| Docs di sprint | `SPRINTS.md` (root: backlog di idee + indice sprint) · `docs/sprints/S<N>.md` (storie/task, burndown) · `docs/sprints/S<N>.csv` (snapshot). Generati da `.claude/kit/scripts/sdd-sprints.mjs`, mai modificati a mano; unità del burndown = subtask non Done |
| Template | `.claude/kit/templates/{userstory,project,report}/` |
| Docs generali | `docs/FUNCTIONAL_SPEC.md`, `docs/CHANGELOG.md`, `docs/adr/`, `docs/ROADMAP.md`, `SPRINTS.md`, `README.md` |

## 5. Git policy (hard rules)

- **Mai merge verso `main`, mai push**, salvo richiesta esplicita del tech lead. Il merge lo fa il tech lead.
- Il feature branch si crea quando l'intervista si chiude (Fasi 2–3, `sdd-userstory-init` §A); prima il plan mode è in sola lettura. Le bozze restano non committate fino al primo commit `feat(US-NNN)`. User story annullata: scarta branch e file.
- Mai commit su `main`. Unica eccezione: il commit iniziale del kit (`chore: bootstrap sdd kit`).
- La cattura di idee (`sdd-idea`) e le operazioni di sprint (`sdd-sprint`) fatte fuori da una user story restano **non committate** (`backlog/`, `SPRINTS.md`, `docs/sprints/`) e confluiscono nel primo commit `feat(US-NNN)` della user story successiva, come le bozze; non rendono "sporco" il working tree per `sdd-userstory-init` §A.
- Tutto il lavoro successivo all'approvazione del plan avviene sul feature branch della user story.
- Commit minimi, messaggi brevi in Conventional Commits:
  - `feat(US-NNN): <titolo>`: implementazione, test, docs della user story e backlog, al primo PASS globale.
  - `fix(US-NNN): rework R<n> <sintesi>`: un commit per ogni round di rework.
  - `docs(US-NNN): consolidate`: dopo l'approvazione.
  - `chore(kit): <sintesi>`: evoluzione del kit, sul branch della user story attiva oppure su `kit/<slug>` creato da `main`.
- Solo l'orchestratore (main thread) esegue i commit. I subagent non eseguono mai `git commit`, `switch`, `merge` o `push`.

## 6. Parallelismo

- Intake (inizio Fasi 2–3): fino a 3 `sdd-explorer` in parallelo, ciascuno su un'area distinta del codice.
- Fasi 5–6: task senza dipendenze reciproche **e** con file set disgiunti formano una *wave*. Lancia un `sdd-developer` per task nello stesso messaggio. I verifier per task possono girare in parallelo.
- In caso di conflitto sui file → serializza. Mai due agenti sullo stesso file.

## 7. Quality gates

- Loop dev ⇄ verifier: al massimo **3 iterazioni** per task. Oltre, escala al tech lead con `AskUserQuestion`.
- **Verifica indipendente**: chi sviluppa non verifica mai. Ogni task e la verifica globale sono controllati da `sdd-verifier`, in una chiamata separata da quella del developer.
- Un task è Done solo con verdetto PASS di `sdd-verifier` e tutti gli AC spuntati. Il tech lead approva una sola volta, alla fine della user story (Fase 7).
- Il design approvato dal TL (nomi, firme, collocazione, classi e metodi di test) è vincolante: una deviazione del developer è `BLOCKED` e torna al tech lead.
- Un task parte solo quando tutti i task da cui dipende sono Done.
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
- **Review document budget** (best practice): ogni documento sottoposto al tech lead per approvazione deve essere leggibile in una sola seduta.

  | Documento (punto di approvazione) | Limite default | Oltre il budget → |
  |-----------------------------------|----------------|-------------------|
  | Plan (`plan.md`) | ≤ ~2 pagine (~120 righe) | spezza la user story, o sposta le tabelle di dettaglio in file appendice linkati dal plan |
  | Tabelle di design (dentro il plan, Fase 4) | ≤ ~1 pagina (~60 righe) | dettaglio in un file appendice linkato dal plan |
  | Report di chiusura (Fase 7) | ≤ ~2 pagine (~100 righe) | referenzia i task già approvati, non ripeterli; sposta le tabelle di dettaglio in appendice |
  | Ogni altra sintesi o report al tech lead (escalation, esito rework, consolidamento) | ≤ ~1 schermata (~40 righe) | i dettagli restano nei docs della user story o sul task backlog; linkali |

  Regole: prima la sintesi (verdetto, decisioni richieste), poi le tabelle · mai ripetere contenuti già approvati · link invece di copia · una riga per voce. L'orchestratore verifica il budget prima di presentare; un'eccezione si dichiara in una riga in cima al documento. Soglie diverse → §9.
- **Tempo di lettura**: **ogni** `.md` che la pipeline apre nell'editor, per approvazione o informazione (plan, userstory-spec, bozze ADR, changelog, report di chiusura), riporta alla riga 2 `⏱ Reading time: ~N min`, con `N = ceil(parole / 200)` (`wc -w`), ricalcolato a ogni revisione (P<k>, R<n>). Le sintesi in chat sono esenti. I file generati (`SPRINTS.md`, `docs/sprints/*`) sono esenti: non sono documenti di approvazione.

## 9. Override persistenti

<!-- SDD:OVERRIDES:BEGIN -->
_(nessuno)_
<!-- SDD:OVERRIDES:END -->

## 10. Evoluzione della pipeline

- La pipeline si può modificare **in qualunque momento**, anche a user story attiva → skill `sdd-kit-evolve`. Il flusso è: classificazione dello scope (kit, override, una tantum) → delta tabellare → approvazione → applicazione → bump di `.claude/kit/VERSION` → `KIT_CHANGELOG.md` → rigenerazione del bundle.
- Le modifiche fatte a metà di una user story hanno effetto dalla fase successiva: rileggi i file modificati e traccia `[ORC] kit vX.Y.Z` sul task di chiusura.
- `/sdd-setup-prompt` rigenera `SETUP_PROMPT.it.md`; `/sdd-setup-prompt --check` ne verifica l'allineamento. Il bundle è deterministico e azzera §2 e §9.
- `SETUP_PROMPT.it.md` installa il kit sui progetti nuovi e aggiorna quelli esistenti (modalità upgrade, che preserva §2 e §9).
~~~~~~
