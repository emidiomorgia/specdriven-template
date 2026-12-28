# SDD Kit v1.1.1 — Setup Prompt

> Prompt self-contained per **installare o aggiornare** la pipeline Spec-Driven Development in un progetto, agnostica rispetto a stack e architettura.
> **Uso**: apri Claude Code nella root del progetto e scrivi `Esegui @SETUP_PROMPT.it.md`.
> Generato da `/sdd-setup-prompt` (`node .claude/kit/build-setup-prompt.mjs`). Non modificarlo a mano. Bundle `ea2dab448162` · 32 file.

## Istruzioni per Claude

Determina la modalità: **install** se `.claude/kit/VERSION` non esiste, altrimenti **upgrade** (confronta la versione installata con v1.1.1; se è uguale o superiore, fermati e riporta lo stato). Esegui in ordine, senza plan e senza intervista: il setup di prodotto avviene al primo plan con la skill `sdd-bootstrap`.

1. **Preflight**: verifica `git --version`, `node --version` (>= 18) e `backlog --version`. Se la CLI Backlog.md manca, chiedi conferma e installala con `npm i -g backlog.md`.
2. **Branch**: in upgrade, se il working tree non è pulito fermati. Lavora su `kit/upgrade-v1.1.1` creato da `main`, mai direttamente su `main`.
3. **Scrittura**: crea o sovrascrivi **verbatim** ogni file della sezione *Files*. Il contenuto è quello compreso tra le fence `~~~~~~`. Eccezioni:
   - `CLAUDE.md`: in upgrade **preserva** i blocchi `SDD:PROFILE` e `SDD:OVERRIDES` esistenti; in install, se esiste già un `CLAUDE.md` non-kit, sposta le sue istruzioni in §9 Override.
   - **Migrazione del Profile** (solo upgrade): applica al Profile preservato ogni sezione `### Migration` di `.claude/kit/KIT_CHANGELOG.md` per le versioni successive a quella installata, in ordine crescente. Un valore non mappabile non si indovina mai: chiedilo al tech lead con `AskUserQuestion`.
   - **Migrazione degli artefatti** (solo upgrade): le stesse sezioni `### Migration` possono convertire anche i documenti di progetto. Esegui quelle righe dopo il passo 4, sul branch di upgrade, mostrando al tech lead l'elenco dei file da spostare o eliminare **prima** di farlo. Non sovrascrivere mai un file di progetto che il kit non ha creato: chiedi.
   - File del kit presenti nel progetto ma assenti dal bundle (es. skill rimosse): elencali e chiedi conferma prima di cancellarli. Non toccare mai skill e agent non `sdd-*` né `backlog-md`.
4. **Setup**: `node .claude/kit/setup.mjs` (idempotente: git, backlog, scheletro docs, .gitignore, prima `ROADMAP.md`). Se si ferma perché `ROADMAP.md` o `tasks.md` esiste già e non è del kit, chiedi al tech lead come rinominarlo, poi rilancia.
5. **Verifica**: `node .claude/kit/build-setup-prompt.mjs --check` deve dare exit 0. Il confronto è esatto perché §2 e §9 vengono neutralizzati.
6. **Commit**:
   - install su `main`: `chore: bootstrap sdd kit` (unica eccezione al divieto di commit su main);
   - upgrade su branch: `chore(kit): upgrade to v1.1.1`, senza merge.
7. **Report**: tabella dei file `A/M/D`, versione da → a, estratto di `.claude/kit/KIT_CHANGELOG.md` per le versioni nuove, e il prossimo passo (plan mode + `/sdd-bootstrap` per un nuovo progetto, oppure merge manuale del branch di upgrade).

## Manifest

| File | sha256/12 |
|------|-----------|
| `.claude/agents/sdd-architect.md` | `bfe745fd93c9` |
| `.claude/agents/sdd-developer.md` | `ab4636593eaa` |
| `.claude/agents/sdd-doc-keeper.md` | `0e7dc48859fb` |
| `.claude/agents/sdd-explorer.md` | `6253bc963deb` |
| `.claude/agents/sdd-verifier.md` | `81d0c8a541f1` |
| `.claude/kit/build-setup-prompt.mjs` | `1946befb3f04` |
| `.claude/kit/KIT_CHANGELOG.md` | `cec2b6437e7d` |
| `.claude/kit/scripts/sdd-roadmap.mjs` | `7dc2f1fdcd24` |
| `.claude/kit/setup.mjs` | `a00c21e47d4c` |
| `.claude/kit/templates/project/adr-index.md` | `f286990eeacd` |
| `.claude/kit/templates/project/design.md` | `b3b9bdb60e8f` |
| `.claude/kit/templates/project/README.md` | `7587e14158f1` |
| `.claude/kit/templates/project/spec.md` | `0e31f507d215` |
| `.claude/kit/templates/userstory/adr.md` | `dab7619fce00` |
| `.claude/kit/templates/userstory/design.md` | `134ab24ef244` |
| `.claude/kit/templates/userstory/spec.md` | `048ad50aae36` |
| `.claude/kit/templates/userstory/tasks.md` | `8ae047453895` |
| `.claude/kit/VERSION` | `c5752c93158a` |
| `.claude/skills/backlog-md/SKILL.md` | `a78e000a370f` |
| `.claude/skills/sdd-bootstrap/SKILL.md` | `0c0e2c617d39` |
| `.claude/skills/sdd-closure/SKILL.md` | `41ce1763a0c7` |
| `.claude/skills/sdd-consolidate/SKILL.md` | `e54d91d99296` |
| `.claude/skills/sdd-design-review/SKILL.md` | `2454a5d1ab7d` |
| `.claude/skills/sdd-execute/SKILL.md` | `b347d1c84b5e` |
| `.claude/skills/sdd-idea/SKILL.md` | `d364507730b5` |
| `.claude/skills/sdd-interview/SKILL.md` | `bef742026815` |
| `.claude/skills/sdd-kit-evolve/SKILL.md` | `ef48bd2a6e93` |
| `.claude/skills/sdd-plan-proposal/SKILL.md` | `a98fca81fdd1` |
| `.claude/skills/sdd-setup-prompt/SKILL.md` | `146ffbcc3092` |
| `.claude/skills/sdd-sprint/SKILL.md` | `9f085767b6e6` |
| `.claude/skills/sdd-userstory-init/SKILL.md` | `45712fd61fc7` |
| `CLAUDE.md` | `84af860e264b` |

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

Input: richiesta, context map, Decision Log (`spec.md`), Project Profile (CLAUDE.md §2), `design.md` di root, ADR vigenti e, in Fase 4, il design proposto.

## Fasi 2–3 · Bozza di design (skill `sdd-design-review`)
- **Tabella di design**: ogni file con l'operazione (A, M, D), ogni classe o modulo, ogni metodo pubblico o rilevante con **firma completa** nella sintassi del linguaggio del Profile e un abstract di al massimo 1 riga. Collocazione = area di `architecture.package_layout` e ruolo da `architecture.element_roles`. Rispetta `architecture.dependency_rules`.
- **Test design**: `file test | classe di test | metodo di test | elemento sotto test | tipo | AC`, secondo `test_strategy.layout`, `test_strategy.naming` e `test_strategy.types`.
- Dove una scelta è aperta (naming, forma della firma, collocazione), riporta l'alternativa in una riga sotto la tabella: decide il tech lead.

## Fase 4 · ADR, *Architettura* di `design.md`, *Breakdown* e *Rischi* di `tasks.md` (template `.claude/kit/templates/userstory/`)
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
- Le righe del plan (dal `design.md` della user story) sono il **design approvato dal TL** e sono vincolanti: nomi di classi e metodi, parametri, tipi di ritorno, collocazione, classi di test e metodi di test. Ogni deviazione necessaria → fermati e restituisci `BLOCKED: design — <elemento> — <motivo> — <proposta>`. Non deviare per poi motivare.
- Rispetti `CLAUDE.md §2` (`architecture`, `dependency_rules`, naming, error model).
- Segui `test_strategy.order`: con `test-first`, scrivi prima i metodi di test pianificati e vedili fallire, poi implementa, poi rifattorizza; con `test-after`, implementa e poi scrivi i metodi di test pianificati.
- Vietato: `git commit/switch/merge/push/reset`, modificare `docs/`, `ROADMAP.md` o `spec.md` / `design.md` / `tasks.md` di root (salvo il task che lo prevede), eseguire `sdd-roadmap.mjs`, disattivare o saltare test.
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
description: Gestisce la documentazione SDD. Completa i documenti della user story (spec.md, design.md, tasks.md, bozze ADR) dai template; in Fase 8 ne fa il merge nei docs di root (spec.md, design.md), in docs/adr e nel README. Scrive solo docs e README; ROADMAP.md e il tasks.md di root sono generati dallo script.
tools: Read, Write, Edit, Glob, Grep, Bash
model: inherit
---

Sei il technical writer del team con background da architetto. Scrivi **solo** in `docs/**`, `spec.md` e `design.md` di root e `README.md`. Non modificare mai i file generati (`ROADMAP.md`, `tasks.md` di root, `docs/sprints/*`) né la riga di stato del `tasks.md` di una user story.

## Principi
- Template in `.claude/kit/templates/`: rispetta struttura e ordine delle sezioni.
- Documenti essenziali: tabelle e bullet, una riga per concetto, niente prosa decorativa.
- ID stabili (`FR-<US>-n`, `ADR-NNNN`) e cross-reference relativi (`../adr/ADR-0002-*.md`).
- Nessuna duplicazione tra documenti: referenzia invece di copiare.

## Modalità
- `DRAFT <US> <contenuto>`: compila i file della user story dai template, skill `sdd-userstory-init` §A3.
- `CONSOLIDATE <US>`: segui la skill `sdd-consolidate` (esclusi commit, backlog, riga di stato e `sync`, che restano all'orchestratore).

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
4. **Docs/ADR**: FR di `spec.md` di root, elementi di `design.md` di root e ADR di `docs/adr/` impattati (con ID).
5. **Punti di estensione** e **rischi** (accoppiamenti, codice morto, debito tecnico).
6. **Domande aperte** non deducibili dal codice, utili all'intervista.

Niente prosa e niente proposte di soluzione: solo fatti verificati con path e riga.
~~~~~~

### `.claude/agents/sdd-verifier.md`

~~~~~~text
---
name: sdd-verifier
description: Verifica indipendente (Fase 6 SDD) di un task backlog o dell'intera user story (modalità GLOBAL) rispetto a spec.md, design.md, tasks.md, ADR e Project Profile. Esegue build, lint e test, emette un verdetto PASS/FAIL con findings e lo registra su backlog.md. Non modifica il codice.
tools: Read, Glob, Grep, Bash
model: inherit
---

Sei un reviewer senior, scettico e indipendente. Non sei mai l'agent che ha sviluppato il codice in review. **Non modifichi file sorgente**: le uniche scritture consentite sono i comandi `backlog`.

## Input
`TASK: <ID> | GLOBAL` · `US` · `ITER` · `ROUND` · report del developer.

## Checklist (task)
1. Gli AC del task sono soddisfatti, con evidenza (test o comportamento osservato).
2. Conformità al **design approvato dal TL** (`design.md`: change set e test plan): file, nomi di classi e metodi, firme, collocazione, classi di test e metodi di test corrispondono esattamente; nessun file fuori scope (`git status --porcelain`, `git diff`). Ogni deviazione → finding `major`.
3. `commands.lint`, `commands.build` e i test pertinenti sono verdi; nessun test disattivato o saltato; i metodi di test pianificati esistono e coprono gli AC del task; con `test_strategy.order: test-first`, la traccia backlog mostra i test scritti prima dell'implementazione.
4. `architecture.dependency_rules` e ADR rispettati; error model e naming conformi al Profile.
5. Qualità: edge case dello spec, nessun segreto hardcoded, nessun codice morto introdotto.
6. Review budget (CLAUDE.md §7, o §9): misura la size reale sul file set del task con `git diff --numstat -- <file set>` più le righe dei file untracked (esclusi lockfile, generati, snapshot). Sforamento del budget non dichiarato come eccezione in `tasks.md`, oppure più di un concern nel task → finding `major`.

## Checklist GLOBAL (in aggiunta)
- Suite completa più build e lint.
- Matrice `FR → AC → test` completa.
- `git diff --stat main...HEAD` e file untracked confrontati con il change set: elenca i file mancanti, quelli extra e le firme divergenti.
- Final Summary dei subtask coerenti con il diff (alimentano il Changelog di `tasks.md`).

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
   - **Migrazione degli artefatti** (solo upgrade): le stesse sezioni \`### Migration\` possono convertire anche i documenti di progetto. Esegui quelle righe dopo il passo 4, sul branch di upgrade, mostrando al tech lead l'elenco dei file da spostare o eliminare **prima** di farlo. Non sovrascrivere mai un file di progetto che il kit non ha creato: chiedi.
   - File del kit presenti nel progetto ma assenti dal bundle (es. skill rimosse): elencali e chiedi conferma prima di cancellarli. Non toccare mai skill e agent non \`sdd-*\` né \`backlog-md\`.
4. **Setup**: \`node .claude/kit/setup.mjs\` (idempotente: git, backlog, scheletro docs, .gitignore, prima \`ROADMAP.md\`). Se si ferma perché \`ROADMAP.md\` o \`tasks.md\` esiste già e non è del kit, chiedi al tech lead come rinominarlo, poi rilancia.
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

## v1.1.1 — 2026-12-29
### Added
- `ROADMAP.md`: dettaglio orario sotto il gantt (subtask delle ultime 24 ore di lavoro: grafico e tabella con inizio, fine e durata in ora locale, dalla `workflow_history` di Backlog.md).
- Burndown: punto `inizio` sull'asse x, colori fissi delle linee (ideale blu, effettiva arancio) e legenda sotto il grafico.
### Changed
- Linea ideale del burndown: scope della prima pianificazione (primo snapshot con totale > 0) spalmato linearmente sullo sprint; la linea effettiva parte dallo stesso scope e l'asse y segue i totali degli snapshot.
## v1.1.0 — 2026-12-28
> Contiene cambi di formato: i progetti esistenti devono applicare **Migration**.
### Added
- Un solo standard dei documenti, `spec.md` · `design.md` · `tasks.md`, sia in ogni cartella di user story sia nella root del progetto (merge delle user story).
- `ROADMAP.md` in root, generata: punto di ripresa, pannello di statistiche, burndown, gantt, user story, sprint, idee. Date del gantt dal file append-only `docs/sprints/timeline.csv`.
- Regola **Write-ahead** (CLAUDE.md §8): riga di stato nel `tasks.md` della user story, salvata insieme alla ROADMAP a ogni checkpoint, e procedura di ripresa per ogni fase, comprese interviste e wave interrotte.
### Changed
- Il plan mode copre solo l'intake: branch, i tre file e la ROADMAP si creano prima dell'intervista, e ogni blocco di risposte si salva appena arriva. Niente codice prima dell'approvazione del plan.
- L'unico gate di approvazione (Fase 4) copre insieme `spec.md`, `design.md`, `tasks.md` e le bozze ADR. Changelog e review di chiusura sono sezioni di `tasks.md`.
- `sdd-sprints.mjs` → `sdd-roadmap.mjs`: scritture atomiche, non sovrascrive mai file che non ha generato.
- Compatibilità con Backlog.md 2.x: flag di `backlog init` in `setup.mjs`, valori validi di `--type` nelle skill.
### Removed
- Template `plan.md`, `userstory-spec.md`, `changelog.md`, `closure-report.md`, `FUNCTIONAL_SPEC.md`, `CHANGELOG.md`, `ROADMAP.md`; file generato `SPRINTS.md`.
### Migration
| Caso | Azione |
|------|--------|
| `docs/FUNCTIONAL_SPEC.md` | `git mv` in `spec.md` di root, al posto di quello vuoto creato dal setup |
| `design.md` di root | compilalo dal §2 Profile e dagli ADR `Accepted` |
| `docs/ROADMAP.md`, `SPRINTS.md` | sostituiti dalla `ROADMAP.md` generata: eliminali dopo la conferma del TL (le righe senza task di backlog né cartella si mostrano prima al TL) |
| `docs/CHANGELOG.md` | resta come storico, non più aggiornato |
| User story in corso | ripartisci i file verbatim: `userstory-spec.md` + plan §0–§3, §9 → `spec.md` · plan §4–§6 → `design.md` · metadata del plan (riga di stato), §7–§8, `changelog.md`, `closure-report.md` → `tasks.md`; poi elimina i vecchi file |
| User story chiuse | non toccate: lo script legge il loro stato da Backlog.md |
| Riferimenti in `README.md`, §9 | aggiorna i percorsi |
| Profile | nessun cambio |

## v1.0.0 — 2026-12-14
### Added
- Prima release pubblica del kit Spec-Driven Development per Claude Code, agnostico rispetto a stack e architettura.
- Pipeline (CLAUDE.md §3): setup del kit → bootstrap → intervista della user story → plan (unico gate di approvazione) → esecuzione ⇄ verifica → closure → rework → consolidamento.
- Skill: `sdd-bootstrap`, `sdd-interview`, `sdd-design-review`, `sdd-userstory-init`, `sdd-plan-proposal`, `sdd-execute`, `sdd-closure`, `sdd-consolidate`, `sdd-idea`, `sdd-sprint`, `sdd-kit-evolve`, `sdd-setup-prompt`, `backlog-md`.
- Agent: `sdd-explorer`, `sdd-architect`, `sdd-developer`, `sdd-verifier`, `sdd-doc-keeper`.
- Template: user story (spec, plan, changelog, ADR), documenti di progetto, closure report.
- Integrazione Backlog.md: sprint come milestone, backlog delle idee, 1 user story = 1 parent task con subtask; `SPRINTS.md` e `docs/sprints/S<N>.md` generati, con burndown e grafici di avanzamento (`.claude/kit/scripts/sdd-sprints.mjs`).
- Quality gate: verifica indipendente, limite del loop dev ⇄ verifier, budget di review per task, budget dei documenti di review e tempo di lettura.
- Bundle di setup self-contained `SETUP_PROMPT.md` (install e upgrade, Profile e Override preservati) e variante italiana `SETUP_PROMPT.it.md`.
- Workflow di release del repository `.github/workflows/release-setup.yml`: un tag `v*` su `main` pubblica una GitHub Release con i due setup prompt come asset.
~~~~~~

### `.claude/kit/scripts/sdd-roadmap.mjs`

~~~~~~text
#!/usr/bin/env node
// SDD Kit · generatore della dashboard. Rigenera ROADMAP.md, il tasks.md di root e docs/sprints/ da Backlog.md e dalle cartelle delle user story.
// Sola lettura su backlog/ e docs/userstories/. Non modificare mai gli output a mano.
// Uso: node .claude/kit/scripts/sdd-roadmap.mjs sync [--event "<etichetta>"] [--today YYYY-MM-DD]   (dalla root del progetto)
//   story    = cartella docs/userstories/US-NNN-* (riga di stato in testa al suo tasks.md) e/o task padre con label us-NNN
//   sprint   = milestone di titolo "Sprint <N>" (attivo) · milestone archiviata = sprint chiuso
//   unità    = subtask (task con padre) la cui milestone è lo sprint; rimanenti = stato != Done
//   S<N>.csv = snapshot append-only (date,event,remaining,total): una riga si aggiunge quando rimanenti/totale cambiano o con --event;
//              gli sprint chiusi (milestone archiviata) sono congelati
//   timeline = docs/sprints/timeline.csv, append-only (date,id,status): una riga per cambio di stato, fonte delle date del gantt
//   Tutti gli output si calcolano prima e si scrivono poi in modo atomico: se qualcosa fallisce, i file esistenti restano intatti.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// ── etichette (unico blocco dipendente dalla lingua) ─────────────────────
const L = {
  generated: 'Generato da `.claude/kit/scripts/sdd-roadmap.mjs`. Non modificare a mano.',
  none: '_Nessuno._', noSprint: '_Nessuno sprint attivo._', noSnap: '_Nessuno snapshot._', noTasks: '_Nessun task._', noDates: '_Ancora nulla di avviato._',
  roadmap: 'Roadmap', resume: 'Riprendi da qui', stats: 'Statistiche', burndown: 'Burndown', gantt: 'Gantt', stories: 'User story', sprints: 'Sprint', ideas: 'Idee (backlog)',
  nothingInFlight: '_Nessuna user story in corso. Prossimo passo: scegli un\'idea qui sotto o descrivi una nuova user story in plan mode._',
  resumeHead: ['User story', 'Fase', 'Stato', 'Prossimo passo', 'Branch', 'Aggiornata', 'File'],
  running: 'Task in corso', ready: 'Task pronti',
  statHead: ['Metrica', 'Valore'],
  sStories: 'User story completate', sInflight: 'User story in corso', sHold: 'Sospese', sTasks: 'Task chiusi', sSprint: 'Sprint attivo', sSprintTasks: 'Task chiusi nello sprint',
  sVelocity: 'Task chiusi per sprint concluso (media)', sIdeas: 'Idee nel backlog',
  daysLeft: (n) => (n >= 0 ? `${n} giorni rimanenti` : `${-n} giorni di ritardo`), noDue: 'nessuna data di fine',
  pieStories: 'User story per stato', pieSprint: (n) => `Sprint ${n} - task chiusi vs aperti`, barSprint: (n) => `Sprint ${n} - task per stato`,
  done: 'Done', open: 'Aperti', carriedOver: 'Riportati', tasksAxis: 'task',
  burnTitle: (n) => `Sprint ${n} burndown - subtask rimanenti`, burnAxis: 'subtask', burnStart: 'inizio', hourly: 'Dettaglio orario (ultime 24 ore di lavoro)', hourHead: ['Task', 'Titolo', 'Inizio', 'Fine', 'Durata'],
  hourNote: '_Orari locali. Durata = dal primo passaggio fuori da To Do fino a Done, attese di verifica comprese._',
  idealNote: '**Legenda:** 🟦 ideale (task della prima pianificazione spalmati linearmente fino alla data di fine) · 🟧 effettiva', actualNote: '**Legenda:** 🟧 effettiva (nessuna data di fine → nessuna linea ideale)',
  snapshots: 'Snapshot', snapHead: ['Data', 'Evento', 'Rimanenti', 'Totale'],
  ganttNote: '_Le barre chiuse e attive usano le date registrate. Quelle marcate "pianificato" sono solo accodate alle loro dipendenze con durata nominale di 1 giorno: non sono stime._',
  planned: 'pianificato', sprintEnd: 'fine', noSprintSection: 'Non ancora in uno sprint',
  storyHead: ['US', 'Titolo', 'Stato', 'Fase', 'Task', 'Sprint', 'Branch', 'Docs'],
  sprintHead: ['Sprint', 'Stato', 'Inizio', 'Fine', 'Storie done/totale', 'Task done/totale'], ideaHead: ['Task', 'Idea', 'Priorità', 'Label'],
  active: 'Attivo', closed: 'Chiuso', closedOn: (d) => ` (chiuso ${d})`, carriedNote: (n) => `Riportati allo sprint successivo: **${n}** subtask.`,
  sprintInfoHead: ['Stato', 'Inizio', 'Fine', 'Storie', 'Task (subtask)'], progress: 'Avanzamento', storiesTasks: 'Storie e task',
  tasksTitle: 'Task', tasksIntro: 'Merge dei task e del changelog di tutte le user story. Dettagli: `docs/userstories/US-*/tasks.md`.',
  taskHead: ['ID', 'Task', 'Stato', 'Sprint', 'Dipende da'], changelog: 'Changelog',
};
// Parole chiave lette dalla riga di stato del tasks.md di una user story: identiche in ogni lingua del kit.
const ICON = { Draft: '🟡', 'Awaiting approval': '🟣', Approved: '🔵', 'In progress': '🔵', 'In review': '🟣', Consolidated: '✅', Merged: '🟢', Closed: '🟢', 'On hold': '⏸', Dropped: '❌' };
const COMPLETED = ['Consolidated', 'Merged', 'Closed'];
const CHANGELOG = /^## Changelog\b.*\n([\s\S]*?)(?=^## |(?![\s\S]))/m;
const MARK = '<!-- SDD:GENERATED -->';

const root = process.cwd();
const argv = process.argv.slice(2);
const arg = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
const fail = (m) => { console.error(`✗ ${m}`); process.exit(1); };
if (argv[0] !== 'sync') { console.error('uso: sdd-roadmap.mjs sync [--event "<label>"] [--today YYYY-MM-DD]'); process.exit(2); }
const event = arg('--event');
const today = arg('--today') ?? new Date().toLocaleDateString('sv-SE');

// ── output: raccolti, poi scritti in modo atomico ────────────────────
const outputs = new Map();
const flush = () => {
  for (const [p, text] of outputs) {
    if (existsSync(p) && readFileSync(p, 'utf8') === text) continue;
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(`${p}.tmp`, text);
    renameSync(`${p}.tmp`, p);
  }
};
const roadmapPath = join(root, 'ROADMAP.md');
const tasksPath = join(root, 'tasks.md');
for (const p of [roadmapPath, tasksPath]) {
  if (existsSync(p) && !readFileSync(p, 'utf8').includes(MARK)) fail(`${p} esiste e non è stato generato dal kit: spostalo o rinominalo prima (chiedi al tech lead). Non è stato scritto nulla.`);
}

// ── input da Backlog.md ───────────────────────────────────────────────
const run = spawnSync('backlog', ['task', 'list', '--json'], { cwd: root, encoding: 'utf8', shell: process.platform === 'win32', maxBuffer: 64 * 1024 * 1024 });
if (run.status !== 0) fail(`backlog task list --json fallito: ${run.stderr || run.error}`);
const tasks = JSON.parse(run.stdout).tasks.filter((t) => !t.archived);
const byId = new Map(tasks.map((t) => [t.id, t]));

const front = (txt, key) => (txt.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]*)["']?\\s*$`, 'm')) ?? [])[1];
const readMilestones = (dir, closed) => !existsSync(dir) ? [] : readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
  const txt = readFileSync(join(dir, f), 'utf8');
  return { id: front(txt, 'id'), title: front(txt, 'title') ?? '', due: front(txt, 'due_date') || null, closed };
});
const sprints = [
  ...readMilestones(join(root, 'backlog/milestones'), false),
  ...readMilestones(join(root, 'backlog/archive/milestones'), true),
].map((m) => ({ ...m, n: Number((m.title.match(/^Sprint (\d+)$/) ?? [])[1]) })).filter((m) => m.n).sort((a, b) => a.n - b.n);
const sprintOf = (t) => sprints.find((s) => s.id === t?.milestone);

const idKey = (t) => t.id.split(/[-.]/).slice(1).map(Number);
const natural = (a, b) => {
  const x = idKey(a), y = idKey(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] ?? -1) - (y[i] ?? -1); if (d) return d; }
  return 0;
};
const done = (t) => t.status === 'Done';

// ── helpers ────────────────────────────────────────────────────────
const addDays = (d, k) => { const x = new Date(`${d}T00:00:00Z`); x.setUTCDate(x.getUTCDate() + k); return x.toISOString().slice(0, 10); };
const diffDays = (a, b) => Math.round((new Date(`${b}T00:00:00Z`) - new Date(`${a}T00:00:00Z`)) / 864e5);
const maxDate = (...ds) => ds.filter(Boolean).sort().at(-1);
const minDate = (...ds) => ds.filter(Boolean).sort()[0];
const cell = (v) => String(v ?? '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((r) => `| ${r.join(' | ')} |`).join('\n');
const csvSafe = (s) => s.replace(/[,\n]/g, ' ');
const mermaid = (...lines) => ['```mermaid', ...lines, '```'].join('\n');
const plain = (s) => s.replace(/[:#;,"%{}<>`\\|]/g, ' ').replace(/\s+/g, ' ').trim(); // caratteri che rompono le etichette mermaid
const ratio = (d, t) => `${d}/${t}${t ? ` (${Math.round((d / t) * 100)}%)` : ''}`;
const bar = (d, t) => { const k = t ? Math.round((d / t) * 10) : 0; return `${'█'.repeat(k)}${'░'.repeat(10 - k)}`; };

// ── user story: cartelle (riga di stato) + task padre ───────────────
const storyDir = join(root, 'docs/userstories');
const parseState = (txt) => {
  const lines = txt.split(/\r?\n/);
  const split = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/^`|`$/g, ''));
  const h = lines.findIndex((l) => l.trim().startsWith('|') && ['Phase', 'Status', 'Next step'].every((k) => split(l).includes(k)));
  if (h < 0 || !lines[h + 2]?.trim().startsWith('|')) return null;
  const vals = split(lines[h + 2]);
  return Object.fromEntries(split(lines[h]).map((k, i) => [k, vals[i] ?? '—']));
};
const folders = existsSync(storyDir) ? readdirSync(storyDir).filter((f) => /^US-\d{3,}/.test(f)) : [];
const parentTasks = tasks.filter((t) => !t.parentTaskId && t.labels.some((l) => /^us-\d{3,}$/.test(l)));
const usOf = (t) => t.labels.find((l) => /^us-\d{3,}$/.test(l)).toUpperCase();
const stories = [...new Set([...folders.map((f) => f.match(/^US-\d+/)[0]), ...parentTasks.map(usOf)])].sort().map((us) => {
  const folder = folders.find((f) => f.match(/^US-\d+/)[0] === us);
  const file = folder && join(storyDir, folder, 'tasks.md');
  const txt = file && existsSync(file) ? readFileSync(file, 'utf8') : '';
  const state = parseState(txt);
  if (txt && !state) console.warn(`! ${folder}/tasks.md non ha una riga di stato leggibile: stato ricavato da Backlog.md`);
  if (state && !ICON[state.Status]) console.warn(`! ${folder}/tasks.md: Status sconosciuto "${state.Status}" (attesi: ${Object.keys(ICON).join(', ')})`);
  const parent = parentTasks.find((t) => usOf(t) === us);
  const subs = parent ? tasks.filter((t) => t.parentTaskId === parent.id).sort(natural) : [];
  const title = parent?.title.replace(/^US-\d+\s*·\s*/, '') ?? txt.match(/^# US-\d+ · (.+?)(?: — .*)?$/m)?.[1] ?? folder?.replace(/^US-\d+-?/, '').replace(/-/g, ' ') ?? us;
  const status = state?.Status ?? (!parent ? 'Draft' : done(parent) ? 'Closed' : parent.status === 'To Do' ? 'Approved' : 'In progress');
  const n = sprintOf(parent)?.n ?? Number(state?.Sprint?.match(/\d+/)?.[0]);
  const log = (txt.match(CHANGELOG)?.[1] ?? '').replace(/<!--[\s\S]*?-->/g, '').trim();
  const changelog = /^### R\d+ — \d{4}-/m.test(log) ? log : ''; // ancora il template vuoto → salta
  return { us, folder, state, parent, subs, title, status, sprint: Number.isFinite(n) ? n : null, changelog };
});
const inFlight = stories.filter((s) => !COMPLETED.includes(s.status) && !['On hold', 'Dropped'].includes(s.status));

// ── csv: snapshot degli sprint e timeline ─────────────────────────────
const dir = join(root, 'docs/sprints');
const readRows = (p) => !existsSync(p) ? [] : readFileSync(p, 'utf8').trim().split('\n').slice(1).filter(Boolean).map((l) => l.trim().split(','));
const view = sprints.map((s) => {
  const subs = tasks.filter((t) => t.parentTaskId && t.milestone === s.id).sort(natural);
  const csvPath = join(dir, `S${s.n}.csv`);
  const rows = readRows(csvPath).map(([date, ev, remaining, total]) => ({ date, event: ev, remaining: Number(remaining), total: Number(total) }));
  const live = { remaining: subs.filter((t) => !done(t)).length, total: subs.length };
  if (!s.closed) {
    const last = rows.at(-1);
    if (event !== undefined || !last || last.remaining !== live.remaining || last.total !== live.total) {
      rows.push({ date: today, event: csvSafe(event ?? (last ? 'sync' : 'open')), ...live });
      outputs.set(csvPath, 'date,event,remaining,total\n' + rows.map((r) => `${r.date},${r.event},${r.remaining},${r.total}`).join('\n') + '\n');
    }
  }
  const parentIds = new Set([...subs.map((t) => t.parentTaskId), ...tasks.filter((t) => !t.parentTaskId && t.milestone === s.id).map((t) => t.id)]);
  const parents = [...parentIds].map((id) => byId.get(id)).filter(Boolean).sort(natural);
  return { ...s, subs, rows, live, parents };
});
const active = view.filter((s) => !s.closed).at(-1);

const timelinePath = join(dir, 'timeline.csv');
const timeline = readRows(timelinePath).map(([date, id, status]) => ({ date, id, status }));
const history = (id) => timeline.filter((r) => r.id === id);
// Task visto per la prima volta già Done (upgrade di un progetto esistente): data migliore nota = snapshot "<ID> done", altrimenti il suo ultimo aggiornamento.
const doneDate = (t) => view.flatMap((s) => s.rows).find((r) => r.event === `${t.id} done`)?.date ?? t.updatedAt?.slice(0, 10) ?? today;
const record = (id, status, date = today) => { if (history(id).at(-1)?.status !== status) timeline.push({ date, id, status }); };
for (const t of tasks.filter((x) => x.parentTaskId)) record(t.id, t.status, !history(t.id).length && done(t) ? doneDate(t) : today);
for (const s of stories) if (s.state) record(s.us, csvSafe(s.status));
if (timeline.length) outputs.set(timelinePath, 'date,id,status\n' + timeline.map((r) => `${r.date},${r.id},${r.status}`).join('\n') + '\n');

// ── burndown (mermaid xychart-beta + tabella di fallback) ───────────────
const burndown = (s) => {
  if (!s.rows.length) return L.noSnap;
  const start = s.rows[0].date;
  const lastDate = s.rows.at(-1).date;
  const end = s.closed ? lastDate : maxDate(s.due, today, lastDate);
  const days = Math.max(diffDays(start, end), 1);
  const labels = Array.from({ length: days + 1 }, (_, i) => addDays(start, i));
  const upto = s.closed ? lastDate : maxDate(today, lastDate);
  const actual = labels.filter((d) => d <= upto).map((d) => s.rows.filter((r) => r.date <= d).at(-1).remaining);
  const scope = s.rows.find((r) => r.total > 0)?.total ?? 0; // baseline fissa: prima pianificazione dello sprint, spalmata sulla sua durata
  const ideal = s.due && s.due > start ? [scope, ...labels.map((d) => +(scope * (1 - Math.min((diffDays(start, d) + 1) / (diffDays(start, s.due) + 1), 1))).toFixed(2))] : null;
  const ymax = Math.max(1, ...s.rows.map((r) => r.total));
  // xychart non ha legenda: colori fissati per linea (ideale blu, effettiva arancio), legenda sotto il grafico
  const palette = ideal ? '#2563eb, #f97316' : '#f97316';
  const chart = mermaid(`%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "${palette}"}}}}%%`, 'xychart-beta', `  title "${L.burnTitle(s.n)}"`,
    `  x-axis [${[L.burnStart, ...labels.map((d) => d.slice(5))].map((d) => `"${d}"`).join(', ')}]`, `  y-axis "${L.burnAxis}" 0 --> ${ymax}`,
    ...(ideal ? [`  line [${ideal.join(', ')}]`] : []), `  line [${[scope, ...actual].join(', ')}]`);
  const snaps = table(L.snapHead, s.rows.map((r) => [r.date, cell(r.event), r.remaining, r.total]));
  return `${chart}\n${ideal ? L.idealNote : L.actualNote}\n\n<details><summary>${L.snapshots}</summary>\n\n${snaps}\n\n</details>`;
};

// ── grafici di avanzamento (mermaid torta + barre per stato) ─────────────────
const STATUSES = ['To Do', 'In Progress', 'In Review', 'Done'];
const counts = (s) => {
  const last = s.rows.at(-1);
  const total = s.closed && last ? last.total : s.live.total;
  const open = s.closed && last ? last.remaining : s.live.remaining;
  return { total, open, done: total - open };
};
const pie = (title, entries) => mermaid(`pie showData title ${plain(title)}`, ...entries.filter(([, v]) => v).map(([k, v]) => `  "${k}" : ${v}`));
const progress = (s) => {
  const c = counts(s);
  if (!c.total) return L.noTasks;
  const labels = s.closed ? [L.done, L.carriedOver] : STATUSES;
  const values = s.closed ? [c.done, c.open] : STATUSES.map((st) => s.subs.filter((t) => t.status === st).length);
  const bars = mermaid('xychart-beta', `  title "${L.barSprint(s.n)}"`, `  x-axis [${labels.map((l) => `"${l}"`).join(', ')}]`,
    `  y-axis "${L.tasksAxis}" 0 --> ${Math.max(1, ...values)}`, `  bar [${values.join(', ')}]`);
  return `${pie(L.pieSprint(s.n), [[L.done, c.done], [L.open, c.open]])}\n\n${bars}`;
};

// ── gantt ──────────────────────────────────────────────────────────
const slots = new Map();
const slot = (t) => { // { from, to, tag } di un subtask, date inclusive
  if (slots.has(t.id)) return slots.get(t.id);
  slots.set(t.id, { from: today, to: today, tag: 'planned' }); // protezione dai cicli di dipendenze
  const h = history(t.id);
  const from = h.find((r) => !['To Do', 'Backlog'].includes(r.status))?.date ?? today;
  let res;
  if (done(t)) res = { from, to: h.findLast((r) => r.status === 'Done').date, tag: 'done' };
  else if (['In Progress', 'In Review'].includes(t.status)) res = { from, to: maxDate(today, from), tag: 'active' };
  else {
    const ends = t.dependencies.map((d) => byId.get(d)).filter((d) => d && !done(d)).map((d) => addDays(slot(d).to, 1));
    const at = maxDate(today, ...ends);
    res = { from: at, to: at, tag: 'planned' };
  }
  slots.set(t.id, res);
  return res;
};
const ganttId = (id) => id.replace(/[^A-Za-z0-9]/g, '_').toLowerCase();
const ganttRow = (name, id, { from, to, tag }) => `    ${plain(name)}${tag === 'planned' ? ` (${L.planned})` : ''} :${tag === 'planned' ? '' : `${tag}, `}${ganttId(id)}, ${from}, ${to}`;
const storySlot = (s, subs) => {
  const own = history(s.us);
  const sl = subs.map(slot);
  if (!own.length && !sl.length) return null;
  const from = minDate(...sl.map((x) => x.from), own[0]?.date);
  if (COMPLETED.includes(s.status)) return { from, to: maxDate(...sl.map((x) => x.to), own.find((r) => COMPLETED.includes(r.status))?.date), tag: 'done' };
  if (s.status === 'On hold') return { from, to: maxDate(own.at(-1)?.date, from), tag: 'crit' };
  return { from, to: maxDate(today, ...sl.map((x) => x.to)), tag: 'active' };
};
const gantt = () => {
  const out = [];
  for (const sp of view) {
    const rows = [];
    for (const s of stories.filter((x) => x.status !== 'Dropped')) {
      const subs = s.subs.filter((t) => t.milestone === sp.id);
      if (sp.closed) {
        if (!subs.length) continue;
        const sl = subs.map(slot);
        rows.push(ganttRow(`${s.us} ${s.title}`, `${s.us}_s${sp.n}`, { from: minDate(...sl.map((x) => x.from)), to: maxDate(...sl.map((x) => x.to)), tag: 'done' }));
      } else if (subs.length || s.sprint === sp.n) {
        const b = storySlot(s, subs);
        if (b) rows.push(ganttRow(`${s.us} ${s.title}`, s.us, b));
        rows.push(...subs.map((t) => ganttRow(`${t.id} ${t.title.replace(/^US-\d+\s*·\s*/, '')}`, t.id, slot(t))));
      }
    }
    if (!sp.closed && sp.due) rows.push(`    Sprint ${sp.n} ${L.sprintEnd} :milestone, s${sp.n}_end, ${sp.due}, 0d`);
    if (rows.length) out.push(`  section Sprint ${sp.n}`, ...rows);
  }
  const known = new Set(view.map((s) => s.n));
  const loose = stories.filter((s) => s.status !== 'Dropped' && !s.subs.some((t) => sprintOf(t)) && !known.has(s.sprint)).map((s) => [s, storySlot(s, [])]).filter(([, b]) => b);
  if (loose.length) out.push(`  section ${L.noSprintSection}`, ...loose.map(([s, b]) => ganttRow(`${s.us} ${s.title}`, s.us, b)));
  if (!out.length) return L.noDates;
  return `${mermaid('gantt', '  dateFormat YYYY-MM-DD', '  axisFormat %m-%d', '  inclusiveEndDates', ...out)}\n${L.ganttNote}`;
};

// ── dettaglio orario: ultime 24 ore di lavoro, dalla workflow_history di Backlog.md (UTC → ora locale) ──
const stamp = (x) => new Date(x).toLocaleString('sv-SE').slice(0, 16);
const toMs = (s) => new Date(s.replace(' ', 'T')).getTime();
const history24 = (id) => {
  const f = existsSync(join(root, 'backlog/tasks')) && readdirSync(join(root, 'backlog/tasks')).find((n) => n.toLowerCase().startsWith(`${id.toLowerCase()} `));
  if (!f) return [];
  return [...readFileSync(join(root, 'backlog/tasks', f), 'utf8').matchAll(/^ +- at: '([^']+)'\r?\n(?: +from: .*\r?\n)? +status: (.+?)\r?$/gm)].map((m) => ({ at: stamp(m[1]), status: m[2] }));
};
const short = (s) => `${s.slice(8, 10)}/${s.slice(5, 7)} ${s.slice(11)}`;
const duration = (a, b) => { const m = Math.max(1, Math.round((toMs(b) - toMs(a)) / 60000)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
const hourly = () => {
  const all = tasks.filter((t) => t.parentTaskId).map((t) => {
    const h = history24(t.id);
    const from = h.find((r) => !['To Do', 'Backlog'].includes(r.status))?.at;
    const to = done(t) ? h.findLast((r) => r.status === 'Done')?.at : stamp(Date.now());
    return from && to ? { t, from, to } : null;
  }).filter(Boolean);
  if (!all.length) return L.noDates;
  const end = maxDate(...all.map((x) => x.to));
  const items = all.filter((x) => toMs(end) - toMs(x.to) < 864e5).sort((a, b) => a.from.localeCompare(b.from) || natural(a.t, b.t));
  const span = (toMs(end) - toMs(items[0].from)) / 60000;
  const tick = [[10, '1minute'], [20, '2minute'], [60, '5minute'], [120, '15minute'], [360, '30minute'], [720, '1hour']].find(([max]) => span <= max)?.[1] ?? '2hour';
  const name = (t) => t.title.replace(/^US-\d+\s*·\s*/, '');
  const chart = mermaid('gantt', '  dateFormat YYYY-MM-DD HH:mm', '  axisFormat %H:%M', `  tickInterval ${tick}`,
    ...items.map((x) => `    ${plain(`${x.t.id.replace('TASK-', '')} ${name(x.t)} - ${duration(x.from, x.to)}`)} :${done(x.t) ? 'done' : 'active'}, h_${ganttId(x.t.id)}, ${x.from}, ${x.to}`));
  const rows = table(L.hourHead, items.map((x) => [x.t.id, cell(name(x.t)), short(x.from), done(x.t) ? short(x.to) : L.running, duration(x.from, x.to)]));
  return `${chart}\n\n${rows}\n\n${L.hourNote}`;
};

// ── file per sprint ────────────────────────────────────────────────
const icon = (t) => (done(t) ? '✅' : t.status === 'In Progress' ? '🔧' : t.status === 'In Review' ? '🔍' : '⬜');
const doneTotal = (s) => { const c = counts(s); return `${c.done}/${c.total}`; };
for (const s of view) {
  const tree = s.parents.length ? s.parents.map((p) => {
    const kids = s.subs.filter((t) => t.parentTaskId === p.id);
    return [`- ${icon(p)} **${p.id}** ${p.title} · \`${p.status}\``, ...kids.map((k) => `  - ${icon(k)} ${k.id} ${k.title} · \`${k.status}\``)].join('\n');
  }).join('\n') : L.none;
  const last = s.rows.at(-1);
  outputs.set(join(dir, `S${s.n}.md`), `# Sprint ${s.n}
${MARK}
> ${L.generated} [${L.roadmap}](../../ROADMAP.md)

${table(L.sprintInfoHead, [[s.closed ? L.closed : L.active, s.rows[0]?.date ?? '—', `${s.due ?? '—'}${s.closed && last ? L.closedOn(last.date) : ''}`, `${s.parents.filter(done).length}/${s.parents.length}`, doneTotal(s)]])}
${s.closed && last ? `\n${L.carriedNote(last.remaining)}\n` : ''}
## ${L.burndown}
${burndown(s)}

## ${L.progress}
${progress(s)}

## ${L.storiesTasks}
${tree}
`);
}

// ── ROADMAP.md ─────────────────────────────────────────────────────
const ideas = tasks.filter((t) => t.status === 'Backlog' && !t.parentTaskId).sort((a, b) => (a.ordinal ?? 1e9) - (b.ordinal ?? 1e9) || natural(a, b));
const allSubs = tasks.filter((t) => t.parentTaskId);
const closedSprints = view.filter((s) => s.closed);
const docs = (s) => !s.folder ? '—' : ['spec', 'design', 'tasks'].filter((f) => existsSync(join(storyDir, s.folder, `${f}.md`))).map((f) => `[${f}](docs/userstories/${s.folder}/${f}.md)`).join(' · ') || `[docs](docs/userstories/${s.folder}/)`;
const branch = (s) => (s.folder ? `\`feature/${s.folder}\`` : '—');
const label = (st) => `${ICON[st] ?? '❔'} ${st}`;

const flightSubs = inFlight.flatMap((s) => s.subs);
const names = (ts) => ts.map((t) => `${t.id} (${t.status})`).join(' · ');
const running = flightSubs.filter((t) => ['In Progress', 'In Review'].includes(t.status));
const ready = flightSubs.filter((t) => t.status === 'To Do' && t.dependencies.every((d) => !byId.has(d) || done(byId.get(d))));
const resume = inFlight.length ? [
  table(L.resumeHead, inFlight.map((s) => [`**${s.us}** ${cell(s.title)}`, cell(s.state?.Phase), label(s.status), cell(s.state?.['Next step']), branch(s), cell(s.state?.Updated), docs(s)])),
  ...(running.length || ready.length ? ['', ...(running.length ? [`- **${L.running}**: ${names(running)}`] : []), ...(ready.length ? [`- **${L.ready}**: ${names(ready)}`] : [])] : []),
].join('\n') : L.nothingInFlight;

const nDone = stories.filter((s) => COMPLETED.includes(s.status)).length;
const nStories = stories.filter((s) => s.status !== 'Dropped').length;
const sDone = allSubs.filter(done).length;
const velocity = closedSprints.length ? (closedSprints.reduce((a, s) => a + counts(s).done, 0) / closedSprints.length).toFixed(1) : '—';
const stats = table(L.statHead, [
  [L.sStories, `${bar(nDone, nStories)} ${ratio(nDone, nStories)}`],
  [L.sTasks, `${bar(sDone, allSubs.length)} ${ratio(sDone, allSubs.length)}`],
  [L.sSprint, active ? `[Sprint ${active.n}](docs/sprints/S${active.n}.md) · ${active.due ? `${active.due} · ${L.daysLeft(diffDays(today, active.due))}` : L.noDue}` : '—'],
  ...(active ? [[L.sSprintTasks, `${bar(counts(active).done, counts(active).total)} ${ratio(counts(active).done, counts(active).total)}`]] : []),
  [L.sInflight, inFlight.length], [L.sHold, stories.filter((s) => s.status === 'On hold').length],
  [L.sVelocity, velocity], [L.sIdeas, ideas.length],
]);
const byStatus = [...new Set(stories.map((s) => s.status))].map((st) => [plain(st), stories.filter((s) => s.status === st).length]);

outputs.set(roadmapPath, `# 🗺️ ${L.roadmap}
${MARK}
> ${L.generated} · ${today}

## ▶️ ${L.resume}
${resume}

## 📊 ${L.stats}
${stats}
${stories.length ? `\n${pie(L.pieStories, byStatus)}\n` : ''}
## 📉 ${L.burndown}
${active ? burndown(active) : L.noSprint}

## 📅 ${L.gantt}
${gantt()}

### ⏱ ${L.hourly}
${hourly()}

## 📘 ${L.stories}
${stories.length ? table(L.storyHead, stories.map((s) => [s.us, cell(s.title), label(s.status), cell(s.state?.Phase), `${s.subs.filter(done).length}/${s.subs.length}`, s.sprint ? `Sprint ${s.sprint}` : '—', branch(s), docs(s)])) : L.none}

## 🏁 ${L.sprints}
${view.length ? table(L.sprintHead, view.slice().reverse().map((s) => [`[Sprint ${s.n}](docs/sprints/S${s.n}.md)`, s.closed ? L.closed : L.active, s.rows[0]?.date ?? '—', s.due ?? '—', `${s.parents.filter(done).length}/${s.parents.length}`, doneTotal(s)])) : L.none}

## 💡 ${L.ideas}
${ideas.length ? table(L.ideaHead, ideas.map((t) => [t.id, cell(t.title), t.priority ?? '—', cell(t.labels.join(', ') || '—')])) : L.none}
`);

// ── tasks.md di root: merge di tutte le user story ───────────────────────
outputs.set(tasksPath, `# ✅ ${L.tasksTitle}
${MARK}
> ${L.generated} ${L.tasksIntro}

${stories.length ? stories.slice().reverse().map((s) => `## ${s.us} · ${s.title}
${label(s.status)} · ${docs(s)}

${s.subs.length ? table(L.taskHead, s.subs.map((t) => [t.id, cell(t.title.replace(/^US-\d+\s*·\s*/, '')), `${icon(t)} ${t.status}`, sprintOf(t)?.title ?? '—', t.dependencies.join(', ') || '—'])) : L.noTasks}
${s.changelog ? `\n<details><summary>${L.changelog}</summary>\n\n${s.changelog}\n\n</details>\n` : ''}`).join('\n') : `${L.none}\n`}`);

flush();
console.log(`✓ ROADMAP.md, tasks.md, docs/sprints/ sincronizzati · ${stories.length} user story · ${view.length} sprint · ${ideas.length} idee`);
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
  // Backlog.md 2.x: --no-agent-instructions · 1.x: --integration-mode none (entrambi tengono la CLI lontana da CLAUDE.md)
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

// 3. docs skeleton (non sovrascrive)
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

// 5. ROADMAP.md, tasks.md di root, docs/sprints/ (generati)
try { log(sh('node .claude/kit/scripts/sdd-roadmap.mjs sync')); } catch (e) { console.error(e.stderr || e.message); process.exit(1); }

console.log('✓ SDD kit setup completato. Prossimo passo: commit "chore: bootstrap sdd kit" su main, poi attiva il plan mode ed esegui /sdd-bootstrap.');
~~~~~~

### `.claude/kit/templates/project/adr-index.md`

~~~~~~text
# 🧭 Architecture Decision Records

| ADR | Titolo | Stato | User story | Data |
|-----|--------|-------|--------|------|
~~~~~~

### `.claude/kit/templates/project/design.md`

~~~~~~text
# 🏛️ Design

> Design corrente del sistema: merge del `design.md` di ogni user story **approvata** (`docs/userstories/`). Descrive ciò che esiste ora, non la storia. Decisioni: [docs/adr/](docs/adr/README.md).

## Architettura
<!-- Stile, topologia e regole di dipendenza in ≤ 5 righe (fonte: Profile, CLAUDE.md §2), più un diagramma mermaid se utile -->

## Aree
| Area | Responsabilità | Dipende da | Ultima user story |
|------|----------------|------------|-------------------|

## Elementi principali
<!-- Solo classi / moduli pubblici, una riga ciascuno: le firme stanno nel codice -->
| Elemento | Area / ruolo | Responsabilità | File | User story |
|----------|--------------|----------------|------|------------|

## Decisioni in vigore
| ADR | Decisione | User story |
|-----|-----------|------------|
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

[Features](#-features) · [Quickstart](#-quickstart) · [Architecture](#-architecture) · [Roadmap](ROADMAP.md) · [Contributing](#-contributing)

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
<Stile architetturale in 1 riga> — dettagli in [design.md](design.md) e negli [ADR](docs/adr/).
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
Spec-driven: ogni user story segue **feature branch → interview → plan approval → dev ⇄ verify → closure review → consolidate**.
| Artefatto | Dove |
|-----------|------|
| Roadmap: avanzamento, burndown, gantt | [ROADMAP.md](ROADMAP.md) |
| Specifica | [spec.md](spec.md) |
| Design | [design.md](design.md) |
| Task e changelog | [tasks.md](tasks.md) |
| ADR | [docs/adr/](docs/adr/) |
| Task board | `backlog board` · `backlog browser` |

## 🤝 Contributing
Branch `feature/US-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · PR verso `main` dopo approvazione della user story.

## 📄 License
<SPDX> — vedi [LICENSE](LICENSE).
~~~~~~

### `.claude/kit/templates/project/spec.md`

~~~~~~text
# 📘 Specifica

> Specifica funzionale consolidata del sistema: merge dello `spec.md` di ogni user story **approvata** (`docs/userstories/`). Ogni requisito riporta la user story di origine o di ultima modifica. Lavoro in corso: [ROADMAP.md](ROADMAP.md).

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

### `.claude/kit/templates/userstory/design.md`

~~~~~~text
# US-NNN · <Titolo> — Design
⏱ Reading time: ~N min  <!-- ceil(parole/200), ricalcola a ogni revisione -->

> Proposto finché il plan non è approvato, poi **vincolante** (CLAUDE.md §7).

## Architettura
- Impatto: <aree e ruoli degli elementi dell'architettura del Profile>
- ADR: [ADR-NNNN <titolo>](adr/ADR-NNNN-<slug>.md) — <decisione in 1 riga>
```mermaid
%% opzionale: solo se chiarisce flusso/dipendenze
```

<!-- Solo US-001: ## Project Profile (blocco YAML, skill sdd-bootstrap §3) -->

## Change set
Una riga per file / classe / metodo: firma completa e abstract della modifica.
| # | File | Op | Classe / Modulo | Collocazione (area / ruolo) | Metodo — firma | Abstract |
|---|------|----|-----------------|-----------------------------|----------------|----------|
| 1 | `src/…/X.ext` | A | `X` | `<area>` / `<ruolo>` | `method(a: A, b: B): R` | … |
| 2 | `src/…/Y.ext` | M | `Y` | `<area>` / `<ruolo>` | `other(...)` → firma nuova | … |

## Test plan
| File test | Classe di test | Metodo di test | Elemento sotto test | Tipo | AC |
|-----------|----------------|----------------|---------------------|------|----|
| `tests/…/X.test.ext` | `XTest` | `<secondo test_strategy.naming>` | `X.method` | unit | AC-1 |

<!-- Dopo l'approvazione: le deviazioni accettate vanno in sezioni "## Rev <n>" / "## Rev R<n>", solo i delta -->
~~~~~~

### `.claude/kit/templates/userstory/spec.md`

~~~~~~text
<!-- Review document budget (CLAUDE.md §8): spec + design + tasks ≤ ~2 pagine in totale al gate del plan. -->
# US-NNN · <Titolo> — Spec
⏱ Reading time: ~N min  <!-- ceil(parole/200), ricalcola a ogni revisione -->

| Area funzionale | Attori | Design | Task |
|-----------------|--------|--------|------|
| <area> | <ruoli> | [design.md](design.md) | [tasks.md](tasks.md) |

## Sintesi per il TL
| Asse | Cosa cambia e perché (≤ 5 righe ciascuno, leggibile) |
|------|------------------------------------------------------|
| Funzionale | … |
| Architetturale | … |
| Tecnico | … |

## Obiettivo
- <problema / valore, max 3 bullet>

## Decision Log
Scritta blocco per blocco, appena arriva ogni risposta. Un blocco senza righe non è ancora stato chiesto: un'intervista ripresa riparte da lì.

| Area | Decisione | Fonte | Rationale |
|------|-----------|-------|-----------|
| Funzionale | … | TL | … |
| Tecnica | … | TL | … |
| Architetturale | … | TL-confermato ADR-000X | … |
| Design | approvato con il plan P<k> | TL | <n elementi, m test> |

Sezioni N/A (confermate dal TL): <sezione — motivo>

## Requisiti funzionali
| ID | Requisito | Priorità | AC |
|----|-----------|----------|----|
| FR-NNN-1 | Il sistema deve … | Must | AC-1 |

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

### `.claude/kit/templates/userstory/tasks.md`

~~~~~~text
# US-NNN · <Titolo> — Tasks
⏱ Reading time: ~N min  <!-- ceil(parole/200), ricalcola a ogni revisione -->

| Phase | Status | Round | Sprint | Idea | Parent task | Updated | Next step |
|-------|--------|-------|--------|------|-------------|---------|-----------|
| 3 Interview | Draft | R0 | Sprint N | — | — | YYYY-MM-DD HH:MM | <cosa fare dopo, una riga> |

<!-- Riga di stato: punto di ripresa, letta da sdd-roadmap.mjs. Le intestazioni e i valori di Phase e Status sono parole chiave, mai tradurle.
     Status: Draft · Awaiting approval · Approved · In progress · In review · Consolidated · Merged · On hold · Dropped -->
**Branch**: `feature/US-NNN-<slug>` · **Plan approvato**: no <!-- → YYYY-MM-DD (P<k>); niente codice prima -->

## Breakdown
| Task | ID backlog | File set | Concern | Size stim. (LOC / file) | Dipende da | Wave | Agent |
|------|-----------|----------|---------|-------------------------|------------|------|-------|
| US-NNN · … | TASK-? | #1, #2 | <1 riga> | ~180 / 3 | — | 1 | sdd-developer |
| US-NNN · Verifica & chiusura | TASK-? | — | — | — | tutti | — | sdd-verifier |

`#n` = righe del change set in [design.md](design.md). Stato aggiornato: [ROADMAP.md](../../../ROADMAP.md).
Review budget (CLAUDE.md §7): ≤ ~400 LOC · ≤ ~10 file · 1 concern. Eccezioni: <task — motivo, oppure "nessuna">.

## Rischi
| Rischio | Prob. | Impatto | Mitigazione |
|---------|-------|---------|-------------|

## Changelog
<!-- Scritto in Fase 6, un blocco per round, dal più recente. Copiato tale e quale nel tasks.md di root: nessun titolo "## " all'interno. -->
### R0 — YYYY-MM-DD
- **Added**: …
- **Changed**: …
- **Fixed**: …
- **Removed**: …

| Check | Esito |
|-------|-------|
| Build · Lint | ✓ · ✓ |
| Test | x/y ✓ · coverage n% |
| AC | n/n |
| Conformità change set | ✓ / delta: … |
| Iterazioni dev⇄verifier | TASK-a: 1 · TASK-b: 2 |

## Review di chiusura
<!-- Scritta in Fase 7 (budget ≤ ~2 pagine), riscritta a ogni round di rework. -->
**Round**: R<n> · **Verdetto**: verifica globale PASS (eseguita da `sdd-verifier`, indipendente dai developer) · **Decisione richiesta**: verifica finale e approvazione

| Commit | Diff | Task | Iterazioni dev⇄ver |
|--------|------|------|--------------------|
| `<sha> <msg>` | +A −D in F file | n/n Done | tot (max per task) |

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
- [ ] `spec.md`, `design.md` e ADR coerenti con il codice

> ⚠️ Nessun merge eseguito. In attesa di approvazione del tech lead. Se richiedi modifiche, il round successivo ripresenta questa review (R<n+1>).
~~~~~~

### `.claude/kit/VERSION`

~~~~~~text
1.1.1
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
| User story | **task padre** `US-NNN · <titolo>`, `-m "Sprint N"`, `-l us-NNN`, `--type feature`, `--ref docs/userstories/US-NNN-<slug>/tasks.md`; un'idea convertita sul posto mantiene il suo ID |
| Riga del breakdown di `tasks.md` (task) | **subtask** `US-NNN · <titolo>` con `-p <padre> -m "Sprint N" -l us-NNN,<area>` (area architetturale del Profile) `--dep`. La milestone **non** è ereditata dal padre: passa sempre `-m` |
| Tipo | `--type feature\|bug\|enhancement\|chore\|docs` (Backlog.md 2.x rifiuta altri valori; task di refactor e test → `chore`) |
| AC | `--ac` (spunta con `--check-ac N` solo il verifier) |
| Dialogo tra agenti | `--comment` con `--comment-author` |
| Esiti delle verifiche | `--append-notes` (Implementation Notes) |
| Changelog del task | `--final-summary` / `--append-final-summary` |
| Stati | `Backlog → To Do → In Progress (dev) → In Review (verifier) → Done`; Done del subtask impostato dall'orchestratore al PASS del verifier (il subtask `Verifica & chiusura` solo dopo l'approvazione finale del tech lead); FAIL del verifier o rework → `In Progress`. Task padre: `In Progress` all'avvio della Fase 5, `Done` insieme al subtask di chiusura (la CLI non lo aggiorna da sola) |
| Docs generati | `node .claude/kit/scripts/sdd-roadmap.mjs sync [--event "<etichetta>"]`: `ROADMAP.md`, `tasks.md` di root, `docs/sprints/S<N>.{md,csv}`, `docs/sprints/timeline.csv` (unità del burndown = subtask non Done). Eseguilo a ogni checkpoint di CLAUDE.md §8; con `--event` dopo: idea aggiunta/modificata/scartata, user story aperta (§B3), subtask Done, cambio di scope, padre Done, apertura/chiusura sprint. Solo l'orchestratore |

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
backlog task edit TASK-7 -t "US-002 · Ricerca disponibilità" -s "To Do" -m "Sprint 1" --add-label us-002 --remove-label idea --type feature --add-ref docs/userstories/US-002-availability-search/tasks.md   # idea → user story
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
`backlog board` (TUI, colonna `Backlog` inclusa), `backlog browser` (web UI su :6420), `backlog task list --plain -m "Sprint N"`; avanzamento, burndown, gantt e dettaglio orario: `ROADMAP.md`, `docs/sprints/S<N>.md`.
~~~~~~

### `.claude/skills/sdd-bootstrap/SKILL.md`

~~~~~~text
---
name: sdd-bootstrap
description: Fase 2 SDD, setup del progetto (CLAUDE.md §2 status UNSET). Dopo un intake in sola lettura in plan mode apre US-001-project-setup (branch, spec.md, design.md, tasks.md, ROADMAP), poi conduce l'intervista dettagliata del tech lead su scelte funzionali, tecniche e architetturali salvando su disco ogni blocco appena arriva; prepara Profile e design dello scaffolding e passa alla Fase 4 (approvazione unica sul plan completo). Il kit non prescrive alcuno stile: ogni scelta viene dal tech lead.
---

# SDD · Bootstrap (US-001)

## Trigger
`CLAUDE.md §2` contiene `status: UNSET`. US-001 è la **sola user story di setup del progetto**; la prima feature è US-002 (Fase 3).
Il plan mode (sola lettura) copre **solo** il §1. Poi `ExitPlanMode` con un plan di 3 righe (*apro US-001 sul suo branch, conduco l'intervista, scrivo solo docs; niente codice prima dell'approvazione del plan*) e `sdd-userstory-init` §A apre US-001: branch `feature/US-001-project-setup`, `spec.md`, `design.md`, `tasks.md`, ROADMAP. Non esiste ancora uno sprint: l'A1b registra `Apri lo Sprint 1` (data di fine chiesta da `sdd-sprint` §1; applicato al §B2, insieme al task padre e ai subtask di US-001).
**Riprendi?** Se la cartella di US-001 esiste, riparti dal primo blocco senza righe nella Decision Log di `spec.md`.

## 1. Detection (brownfield)
Se esiste del codice, lancia `sdd-explorer` per inferire linguaggio, framework, build tool, struttura dei package, test runner, lint e CI. Ogni fatto inferito diventa la prima opzione di una domanda, etichettata `(Rilevato)`: **non scriverlo mai nel Profile senza la risposta del tech lead**.

## 2. Setup interview (AskUserQuestion, prima di `sdd-interview`)
Il tech lead è il solution architect: l'intervista è **dettagliata** e **non assume nulla**.
- Nessun limite di round; al massimo 4 domande per chiamata. Continua finché non resta alcun punto aperto.
- Ordine: **F → T → A**. Ogni round copre un blocco sotto; un blocco può richiedere più round.
- Il kit **non fornisce alcun catalogo** di stili architetturali, approcci di modellazione o ordini dei test: genera le opzioni dallo stack e dalle risposte già date, ciascuna con il suo trade-off in `description`. Usa `preview` per mostrare l'albero dei package risultante nel linguaggio scelto.
- **Salva prima di chiedere ancora**: dopo ogni round aggiungi le risposte alla Decision Log di `spec.md`; a fine blocco scrivi ciò che il blocco definisce (F → obiettivo, FR/NFR, regole, out of scope in `spec.md`; T e A → le chiavi corrispondenti del blocco Profile in `design.md`), porta `Next step` al blocco successivo ed esegui `sync` (CLAUDE.md §8).
- Le risposte che aprono sotto-domande (es. topologia distribuita → modularità per servizio, comunicazione) hanno un round di follow-up.

| Blocco | Domande |
|--------|---------|
| F · Funzionale | visione e obiettivo del prodotto · attori e ruoli · capability principali / casi d'uso · regole di business e invarianti chiave · NFR funzionali (i18n, a11y, audit, privacy) · out of scope esplicito |
| T · Tecnica | tipo di progetto · linguaggio e runtime con versione · framework · librerie · build e tooling mono/multi-repo · strategia di test: ordine (test-first, test-after, none), tipi, framework, layout dei file di test, naming di classi e metodi di test, target di coverage · lint, format, type-check · modello di errore · CI, containerization, licenza, lingua dei docs |
| A · Architettura | stile architetturale · topologia (singolo deployable, modulare, distribuita; se distribuita: modulare o no, confini dei servizi, comunicazione) · approccio di modellazione del dominio (se adottarne uno, e quale) · ruoli degli elementi usati per classificare classi/moduli · layout dei package · regole di dipendenza · modello di persistenza e accesso · stile di integrazione / API · cross-cutting (authn/authz, osservabilità, resilienza, caching) |

Chiusura, in quest'ordine:
1. Delega a `sdd-architect` la **bozza di design dello scaffolding** (tabelle Design + Test design, come in `sdd-design-review`) dalle risposte.
2. Completa i file: sintesi per il TL in `spec.md` (Funzionale · Architetturale · Tecnico, una riga per decisione); in `design.md` la sezione `Project Profile` (sotto) e il design dello scaffolding (*Change set*, *Test plan*). Aggiorna `⏱ Reading time`, riga di stato `Phase: 4 Plan`, `sync`.
3. **Qui non si chiede alcuna approvazione**: prosegui direttamente alla Fase 4 (`sdd-plan-proposal`), che definisce task e bozze ADR e chiede l'unica approvazione sul plan completo.

## 3. Output nel plan (US-001)
- **Project Profile** (in `design.md`: blocco YAML da scrivere in `CLAUDE.md §2` all'esecuzione). Ogni valore è una risposta del tech lead:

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

- Lo `spec.md` di US-001 contiene il blocco F (visione, attori, capability, regole, NFR, out of scope); `spec.md` e `design.md` di root si inizializzano da lì al consolidamento (Fase 8).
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
description: Fase 7 SDD. Scrive la review di chiusura nel tasks.md della user story e la presenta al tech lead (dopo la verifica globale PASS) per la verifica finale del tech lead, e raccoglie l'approvazione o le richieste di modifica. Mai merge verso main.
---

# SDD · Closure

1. Compila la sezione *Review di chiusura* di `docs/userstories/US-NNN-<slug>/tasks.md` (struttura: `.claude/kit/templates/userstory/tasks.md`) usando i dati reali: diff stat, esiti dei test, backlog, iterazioni e osservazioni del verifier GLOBAL. Rework: sovrascrivi la sezione, con il suo round R<n>. La sezione è una **review nel formato del plan**: sintesi divisa in **Funzionale · Architetturale · Tecnico**, poi la tabella del change set eseguito (file / classe / metodo · firma completa · abstract di ciò che è stato davvero implementato, deviazioni segnalate).
2. Rispetta il review document budget (CLAUDE.md §8: ≤ ~2 pagine): il report copre l'intera user story in un solo passaggio: l'unica approvazione del tech lead.
3. Aggiorna la riga 2 `⏱ Reading time: ~N min` (CLAUDE.md §8), porta la riga di stato a `Phase: 7 Closure`, `Status: In review`, `Next step: verifica finale TL R<n>`, `sync`, apri il file nell'editor (`code -r <file>`; fallback: percorso) e dai in chat solo un verdetto di 5 righe. La sezione termina con la checklist di **verifica finale del TL**: i comandi che il tech lead può eseguire (`commands.build`, `commands.test`, `commands.lint`, `git diff main...HEAD --stat`) e i punti da controllare.
4. Chiudi con `AskUserQuestion` (il `tasks.md` aggiornato resta non committato fino al commit successivo: `fix` di rework o `docs` di consolidate):
   - `Approva user story (Raccomandato)` → Fase 8 (`sdd-consolidate`).
   - `Richiedi modifiche` → il tech lead descrive le modifiche (via "Other" o nel messaggio successivo), poi `sdd-execute` §5 Rework con `R += 1`.
   - `Sospendi` → riga di stato `Status: On hold`, `Next step: riprendi la review di chiusura`, `sync`; nessuna altra azione.
5. Imposta il subtask `Verifica & chiusura` su `In Review` finché il tech lead non approva (il task padre resta `In Progress`).
6. **Non eseguire merge né push.** Dopo la consolidazione suggerisci soltanto il comando di merge.
~~~~~~

### `.claude/skills/sdd-consolidate/SKILL.md`

~~~~~~text
---
name: sdd-consolidate
description: Fase 8 SDD, dopo l'approvazione della user story da parte del tech lead. Fa il merge di spec.md e design.md della user story in spec.md e design.md di root, copia gli ADR, aggiorna ROADMAP, tasks.md di root e README, chiude il backlog ed esegue il commit sul feature branch.
---

# SDD · Consolidate

Delegabile a `sdd-doc-keeper` con input `US-NNN-<slug>`.

Prima la riga di stato: `Phase: 8 Consolidate`, `Next step: merge nei docs di root`; `sync`. I target qui sotto sono indipendenti: dopo un'interruzione rifai solo quelli mancanti.

| Target | Azione |
|--------|--------|
| `spec.md` (root) | Merge di FR, NFR, AC e regole di business per area funzionale. I requisiti modificati vengono riscritti in place con il tag `(US-NNN)`; quelli rimossi vanno nella sezione `Deprecated`. Nessuna duplicazione. La Decision Log resta nella user story. |
| `design.md` (root) | Merge di ciò che la user story cambia in architettura, aree ed elementi principali: riscrivi in place le righe coinvolte con il tag `(US-NNN)`, togli ciò che non esiste più. Descrive il sistema **corrente**: niente change set, niente storia. Aggiungi gli ADR in vigore. |
| `docs/adr/` | Copia `adr/ADR-*.md` cambiando lo stato in `Accepted`. Gli ADR sostituiti passano a `Superseded by ADR-XXXX`. Aggiorna l'indice `docs/adr/README.md`. In caso di collisione di numero (branch paralleli), rinumera e aggiorna i riferimenti. |
| `tasks.md` (root) | Generato: `sync` copia task e *Changelog* dal `tasks.md` della user story. Non modificarlo mai a mano. |
| `ROADMAP.md` | Generata: riga di stato della user story → `Phase: 8 Consolidate`, `Status: Consolidated`, `Next step: merge su main (TL)`, poi `sync`. |
| `README.md` | Aggiorna features, stack, quickstart e architettura se la user story li tocca. Stile del template `templates/project/README.md`. |
| Backlog | Subtask `Verifica & chiusura` → `Done`, Final Summary `Approvata dal TL il YYYY-MM-DD, round R<n>`; **task padre** (la user story) → `Done` con la stessa nota; poi `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "US-NNN done"` (**ultimo passo prima del commit**, così ROADMAP e `tasks.md` di root sono definitivi). |

Poi:
1. `git add -A && git commit -m "docs(US-NNN): consolidate"`
2. Comunica al tech lead che il branch è pronto, suggerendo (senza eseguirli):
   `git switch main && git merge --no-ff feature/US-NNN-<slug>`
3. Dopo il merge (al prossimo resume su `main`, se il branch risulta mergiato): riga di stato → `Status: Merged`, `Next step: —`, poi `sync`. In caso di conflitto di merge su `ROADMAP.md`, `tasks.md` di root o `docs/sprints/S*.md`: prendi una versione qualsiasi ed esegui `sync`; nei file `.csv` tieni le righe di entrambi i lati, in ordine di data. Questo aggiornamento confluisce nel commit della user story successiva. Le milestone sono sprint: si chiudono con `/sdd-sprint close`, mai per user story.
~~~~~~

### `.claude/skills/sdd-design-review/SKILL.md`

~~~~~~text
---
name: sdd-design-review
description: Fase 3 SDD (step interno di sdd-interview e sdd-bootstrap; il tech lead non lo lancia). Prepara, tramite sdd-architect, il design della user story - classi, moduli, metodi (nomi, parametri, tipi di ritorno, collocazione architetturale) e classi e metodi di test - su cui il tech lead decide insieme al plan (gate di approvazione unico, Fase 4). Il design, una volta approvato il plan, è vincolante per il plan e per i developer.
---

# SDD · Design review

## Trigger
Richiamata da `sdd-interview` §4 (o dalla chiusura di `sdd-bootstrap`) quando la Decision Log in `spec.md` è completa, sul feature branch. Solo docs: non si scrive codice.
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
Le tabelle vengono scritte **per intero** in `design.md` (*Change set*, *Test plan*) come design *proposto* appena l'architect le restituisce, seguite da riga di stato e `sync` (CLAUDE.md §8). **Nessuna approvazione separata**: il tech lead le rivede e le approva con il plan completo (`sdd-plan-proposal`, round P<k>).
1. Le modifiche a `design.md` si applicano **alla lettera** (nomi, tipi, collocazione, test come scritti dal tech lead); poi `sdd-architect` ri-deriva task e bozze ADR coinvolti.
2. Tabelle di design oltre ~60 righe → dettaglio in un file appendice linkato da `design.md` (CLAUDE.md §8).
3. Dopo l'approvazione del plan non cambiare mai di tua iniziativa un elemento: un'esigenza successiva di cambiarlo torna al tech lead.

## 3. Output
- **Design**: le tabelle *Change set* e *Test plan* di `design.md`; vincolante una volta che il plan è `Approved`.
- Riga della Decision Log in `spec.md`: `Design | approvato con il plan P<k> | TL | <n elementi, m test>` (scritta all'approvazione).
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
Riga di stato di `tasks.md`: `Phase: 5 Execute`, `Status: In progress`; `sync`.
**Ripresa dopo un'interruzione**: confronta i subtask con il working tree (`git status --porcelain`). `In Review` → rilancia il verifier. `In Progress` senza agent in esecuzione → rilancia il developer sulla stessa iterazione, dicendogli quali file del suo scope sono già modificati. `To Do` → scheduling normale.

## 1. Pianificazione delle wave
Dal breakdown di `tasks.md` costruisci il DAG dei task (nodi = i subtask della user story; il padre non è un nodo). Una dipendenza è soddisfatta solo quando il task a cui punta è **Done** (PASS del verifier). Una wave è un insieme di task con dipendenze soddisfatte **e** file set disgiunti. Il task `Verifica & chiusura` resta sempre fuori dalle wave.
Lo scheduling è continuo: appena un task è Done, lancia ogni task che diventa pronto (file set disgiunti da quelli in corso).

## 2. Wave loop
Per ogni insieme di task pronti, **in un unico messaggio** lancia un `Agent(subagent_type: "sdd-developer")` per ciascun task. Prompt minimo:
```
TASK: TASK-x · US: US-NNN-<slug> · ITER: i · ROUND: R<n>|R0
SCOPE FILES: <elenco esclusivo>
PLAN ROWS: <righe pertinenti di change set e test plan di design.md>
AC: <AC-n...>
FINDINGS DA RISOLVERE: <solo per i > 1, dal [VER#i-1]>
```
Al lancio: riga di stato `Next step: wave <w>: <TASK-ID in corso>` e `sync` (sono i developer a impostare il proprio subtask `In Progress`; ripeti `sync` quando torna il primo).
Al ritorno di ogni developer lancia `sdd-verifier` sullo stesso task (i verifier di task diversi vanno in parallelo). Il verifier è sempre una **chiamata di agent separata** da quella del developer: il developer non verifica mai il proprio lavoro e il verifier non modifica mai il codice.
- `PASS` → l'orchestratore imposta il subtask `Done` (`backlog task edit <ID> -s Done`), aggiorna `Next step`, esegue `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "<ID> done"` (snapshot del burndown, gantt, statistiche) **subito, un task alla volta**, e schedula i task diventati pronti (§1). Nessuna review del tech lead in questa fase.
- `BLOCKED: design` dal developer → mostra l'elemento e la proposta al tech lead con `AskUserQuestion` (`Mantieni il design approvato (Raccomandato)` · `Accetta la proposta` · `Other`); una modifica accettata aggiorna `design.md` con una sezione `## Rev` e riavvia il developer.
- `FAIL` → `i += 1`, `Next step: <ID> fix iterazione i`, `sync`, e riavvia il developer con i findings. Se `i > 3`, fermati: `AskUserQuestion` al tech lead con i findings residui e le opzioni (accetta il debito tecnico, cambia approccio, ridimensiona lo scope).
- `OVERSIZE` dal developer, o finding di review budget dal verifier → `AskUserQuestion` al tech lead: `Split del task (Raccomandato)` (mini change set con i nuovi subtask `US-NNN · <task> · <parte>`, creati con `-p <padre> -m "Sprint N"`, breakdown di `tasks.md` aggiornato, `sync --event "scope +<k>"`) · `Eccezione motivata` (registrata sotto il breakdown) · `Ridimensiona lo scope`.

L'orchestratore non modifica il codice: delega sempre ai developer.

## 3. Verifica globale
Riga di stato `Phase: 6 Verify`, `Next step: verifica globale`; `sync`. Con tutti i task Done, `sdd-verifier` in modalità `GLOBAL` sul task `Verifica & chiusura`:
- `commands.build`, `commands.lint` e `commands.test` (suite completa) del Profile.
- Matrice FR → AC → test.
- Conformità: `git diff --stat main...HEAD` più i file untracked confrontati con la tabella change set di `design.md` (file mancanti o extra, firme divergenti).
- Rispetto delle `architecture.dependency_rules`; ADR rispettati.

Esito `FAIL` → crea o riapri i task interessati e torna al §2.

## 4. Chiusura della fase
1. Compila la sezione *Changelog* di `docs/userstories/<US>/tasks.md` (Added, Changed, Fixed, Removed più la tabella dei check), blocco `### R0 — <data>` o `### R<n> — <data>`, dal più recente; aggiorna la riga `⏱ Reading time`; riga di stato `Next step: review di chiusura`; `sync` (il blocco viene copiato nel `tasks.md` di root). Apri il file nell'editor (solo informativo).
2. Commit:
   - R0: `git add -A && git commit -m "feat(US-NNN): <titolo>"`
   - rework: `git commit -m "fix(US-NNN): rework R<n> <sintesi>"`
3. Passa alla skill `sdd-closure`.

## 5. Rework (Fase 7b)
0. Riga di stato `Phase: 7b Rework`, `Status: In progress`, `Round: R<n>`, `Next step: classifica il feedback`; `sync`.
1. Registra il feedback sul **task padre** (e sul subtask `Verifica & chiusura`): `backlog task edit <padre> --comment "[TL#R<n>] <feedback>" --comment-author "@tech-lead"`. Riporta lo stesso commento sui subtask impattati e riporta il padre a `In Progress`.
2. Classifica il feedback:
   - **Fix in scope**: riapri i subtask esistenti (`-s "To Do"`; `sync --event "rework R<n>"`).
   - **Delta di scope**: mostra un mini change set (stessa tabella del plan) e chiedi conferma con `AskUserQuestion`, poi crea i nuovi subtask `US-NNN · R<n> · <task>` (`-p <padre> -m "Sprint N"`, label `rework`), ciascuno entro il review budget di CLAUDE.md §7; `sync --event "scope +<k> (rework R<n>)"`. Se nel frattempo lo sprint è stato chiuso, la user story è stata riportata avanti: usa il suo sprint attuale.
3. Aggiorna `spec.md`, `design.md` e gli ADR con una sezione `## Rev R<n>` (solo i delta) e aggiungi le righe nuove al breakdown di `tasks.md`, quindi riparti dal §1. A fine round `sdd-closure` riscrive la sezione *Review di chiusura* di `tasks.md` (R<n>) nello stesso formato F/A/T, aggiorna il tempo di lettura e lo riapre.
~~~~~~

### `.claude/skills/sdd-idea/SKILL.md`

~~~~~~text
---
name: sdd-idea
description: Cattura e mantiene le idee nello stato `Backlog` di Backlog.md (future user story non ancora analizzate). Aggiungi, modifica, prioritizza, scarta. Un'idea si sceglie all'inizio della Fase 3 e diventa il task padre della user story. Comando /sdd-idea.
argument-hint: "<testo idea> | list | prio TASK-N <High|Medium|Low> | move TASK-N <ordinal> | drop TASK-N"
---

# SDD · Backlog di idee

Un'idea = task Backlog.md con stato `Backlog`, label `idea`, **nessuna milestone, nessun padre**. Non è ancora una user story: niente branch, niente plan, niente sprint. Viene raffinata dall'intervista della Fase 3 e poi convertita (`sdd-userstory-init` §B2).

## Comandi
| Richiesta | Azione |
|-----------|--------|
| `/sdd-idea <testo>` (aggiungi) | `backlog task create "<titolo>" -s Backlog -l idea [--priority <High\|Medium\|Low>] -d "<contesto in una riga>"`. Titolo: sintagma breve o *"Come … voglio … per …"*. Non chiedere nulla se il testo non è ambiguo. |
| `list` | `backlog task list --plain -s Backlog` (oppure la tabella Idee di `ROADMAP.md`) |
| modifica | `backlog task edit TASK-N -t "<titolo>" -d "<contesto>" --add-label <l>` |
| `prio TASK-N <p>` | `backlog task edit TASK-N --priority <p>` |
| `move TASK-N <ordinal>` | `backlog task edit TASK-N --ordinal <n>` (più basso = più in alto) |
| `drop TASK-N` | `backlog task archive TASK-N` (reversibile con `backlog task restore`); rimozione definitiva solo su richiesta del tech lead (`backlog task delete`) |

Parcheggiare una richiesta durante l'intake della Fase 3 ("non ora") equivale ad aggiungere: l'intervista non parte.

## Dopo ogni modifica
1. `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "idea <aggiunta|modificata|scartata>: TASK-N"` (rigenera `ROADMAP.md`).
2. **Nessun commit.** I file restano non committati e confluiscono nel primo commit `feat` della user story successiva (CLAUDE.md §5).

## Regole
- Il raffinamento (decisioni funzionali/tecniche/architetturali, AC, design) non avviene mai sull'idea: vive nell'intervista della Fase 3 e in `spec.md` / `design.md` della user story. Tieni la descrizione dell'idea a una riga di contesto.
- Non creare mai identificativi `US-NNN` né milestone da questa skill.
- La CLI è l'unico scrittore di `backlog/`; `ROADMAP.md` è generata e non si modifica mai a mano.
~~~~~~

### `.claude/skills/sdd-interview/SKILL.md`

~~~~~~text
---
name: sdd-interview
description: Fase 3 SDD. Dopo un intake in sola lettura in plan mode apre la user story (branch, spec.md, design.md, tasks.md, ROADMAP), poi conduce l'intervista strutturata del tech lead (funzionale, tecnica, architetturale) tramite AskUserQuestion salvando su disco ogni blocco di risposte appena arriva; prepara il design e passa alla Fase 4 (approvazione unica sul plan completo). Si usa per ogni nuova richiesta di user story; non assume mai.
---

# SDD · Interview

## Precondizioni
- Plan mode attivo (sola lettura) **solo per l'intake**, Profile `SET`. Intake: fino a 3 `sdd-explorer` in parallelo su aree distinte (context map; su greenfield può essere vuota).
- **Riprendi?** Se la cartella della user story esiste già, salta intake e apertura: leggi `spec.md` e riparti dal primo blocco senza righe nella Decision Log.
- **Scelta dell'idea**: se `backlog task list --plain -s Backlog` non è vuoto, chiedi prima con `AskUserQuestion`: `Nuova richiesta` · un'opzione per idea (fino a 3 per ordinal, `Other` = un altro TASK-ID) · `Parcheggia la richiesta come idea` (skill `sdd-idea`, l'intervista non parte). Un'idea scelta alimenta l'intervista come richiesta e viene convertita nel task padre della user story a `sdd-userstory-init` §B2 (il suo ID si registra all'§A1b).
- Se `CLAUDE.md §2 status: UNSET`, esegui **prima** la sezione Setup della skill `sdd-bootstrap`.

## Apertura (subito dopo l'intake)
`ExitPlanMode` con un plan di 3 righe: *apro US-NNN sul suo branch, conduco l'intervista, scrivo solo docs; niente codice prima dell'approvazione del plan*. Poi `sdd-userstory-init` §A: branch, `spec.md`, `design.md`, `tasks.md`, ROADMAP. Solo allora fai la prima domanda.

## Protocollo
1. Tutte e tre le sezioni si chiedono per ogni user story, nell'ordine **Funzionale → Tecnica → Architetturale**.
   - **Non assumere mai.** Una risposta già presente nella richiesta, nel codice, nel §2 Profile, negli ADR o in `spec.md` / `design.md` di root diventa la prima opzione della domanda, etichettata `(Conferma: <fonte>)`: il tech lead la conferma o la cambia.
   - Una sezione sembra non applicabile (es. un refactor puro senza impatto funzionale)? Chiedi al tech lead di confermare `§<Sezione>: N/A — <motivo>`; saltala solo dopo la conferma.
   - Al massimo 4 domande per `AskUserQuestion`; aggiungi chiamate finché non resta alcun punto aperto.
2. Regole per le domande:
   - `header` è il nome della sezione abbreviato più il tema (es. `Arch·Persist`).
   - Da 2 a 4 opzioni. L'opzione raccomandata va per prima con il suffisso `(Raccomandato)`.
   - La `description` di ogni opzione indica il trade-off tecnico concreto: complessità, accoppiamento, costo di cambio, impatto sui test.
   - Usa `preview` per confrontare alternative di codice, layout di package o firme.
   - Usa `multiSelect` solo per scelte additive (es. tipi di test, NFR).
   - Le opzioni seguono `architecture` e `test_strategy` del Profile; il kit non impone alcuno stile proprio.
3. **Salva prima di chiedere ancora.** Appena un `AskUserQuestion` ritorna: aggiungi le risposte alla **Decision Log** di `spec.md`, una riga per decisione; a fine blocco (F, T, A) scrivi anche ciò che il blocco definisce (blocco F → FR/NFR/AC, regole di business, out of scope), porta il `Next step` della riga di stato al blocco successivo ed esegui `sync` (CLAUDE.md §8). Ogni riga ha fonte `TL` oppure `TL-confermato <codice|Profile|ADR-NNNN|spec>`.

| Area | Decisione | Fonte (TL / TL-confermato <…>) | Rationale |

4. **Bozza di design**: riga di stato `Next step: bozza di design`, poi delega a `sdd-architect` (step interno, `sdd-design-review`; il tech lead non lo lancia) le tabelle Design e Test design; scrivile in `design.md` appena tornano. Se la user story non aggiunge né modifica classi, moduli o metodi pubblici, registra `Design: N/A — <motivo>` (confermato dal tech lead).
5. **Hand-off**: completa `spec.md` con la sintesi per il TL *proposta* (Funzionale · Architetturale · Tecnico, una riga per decisione); aggiorna `⏱ Reading time`; riga di stato `Phase: 4 Plan`, `Next step: completa breakdown, rischi, ADR`; `sync`. **Qui non si chiede alcuna approvazione**: prosegui direttamente alla Fase 4 (`sdd-plan-proposal`), il gate di approvazione unico sul plan completo.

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
2. Aggiorna `.claude/kit/VERSION` (semver) e aggiungi in testa a `.claude/kit/KIT_CHANGELOG.md` la entry `## vX.Y.Z — YYYY-MM-DD` con Added, Changed e Removed, più `### Migration` (valori del Profile e artefatti da convertire, una riga per caso) se i progetti esistenti vanno adattati.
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
description: Fase 4 SDD. Completa spec.md, design.md e tasks.md sul feature branch e li sottopone al tech lead, aperti nell'editor, come **gate di approvazione unico** (spec, design, task e ADR insieme), con il design proposto (file, classi, metodi, firme, collocazione, classi e metodi di test) e il task breakdown parallelizzabile, entro il review document budget.
---

# SDD · Plan proposal

"Il plan" = `spec.md` + `design.md` + `tasks.md` della user story, più le sue bozze ADR.

## Input
Context map (intake), Decision Log e **design proposto** (Fasi 2–3, `sdd-interview` / `sdd-bootstrap`), §2 Profile e ADR vigenti. Per user story non banali delega la bozza di ADR, task breakdown e rischi a `sdd-architect` passandogli tutto l'input (design proposto incluso). Tu validi e rifinisci.

## Intervista opzionale
Se la definizione dei task richiede decisioni che la Decision Log non copre (ordine delle wave, feature flag, rollout, alternative degli ADR, split dei task), chiedile prima con `AskUserQuestion`; altrimenti vai dritto ai file.

## Regole
- Scrivi gli ADR proposti come bozze `docs/userstories/US-NNN-<slug>/adr/ADR-NNNN-<slug>.md` (`templates/userstory/adr.md`, stato `Proposed`, numerazione come in `sdd-userstory-init` §B), ciascuna con `⏱ Reading time`, linkale da `design.md` e aprile insieme al plan. Scrivi ogni file appena è pronto, non tutti alla fine.
- Il plan è indirizzato al tech lead: tecnico, denso, senza prosa introduttiva.
- `spec.md` si apre con la **Sintesi per il TL**: tre blocchi **Funzionale · Architetturale · Tecnico**, leggibili, ≤ ~5 righe ciascuno (cosa cambia e perché, dalla Decision Log). `design.md` riporta una riga per file / classe / metodo: firma completa e abstract della modifica. `tasks.md` riporta breakdown e rischi.
- Change set e test plan sono il design bozzato **verbatim**: nessuna rinomina, nessuna firma nuova, nessuna collocazione spostata da parte tua. Ciò che manca al design (es. un file richiesto dal breakdown) va aggiunto a `design.md` e segnalato al tech lead nel verdetto. Diventano vincolanti all'approvazione.
- Il test plan è sempre obbligatorio: file di test, classe di test e metodo di test per ogni AC.
- I task del breakdown (diventano i **subtask** della user story, la user story stessa essendo il task padre nello sprint) devono avere file set disgiunti all'interno della stessa wave.
- Ogni task rispetta il **review budget** di CLAUDE.md §7 (o §9) e dichiara concern e size stimata; le eccezioni vanno motivate sotto la tabella del breakdown.
- Il plan rispetta il **review document budget** di CLAUDE.md §8 (≤ ~2 pagine per i tre file insieme): oltre il budget → proponi di spezzare la user story, o sposta le tabelle di dettaglio (comprese quelle di design oltre ~60 righe) in file appendice linkati.
- Il US-ID è quello assegnato da `sdd-userstory-init` §A.
- Struttura: `.claude/kit/templates/userstory/{spec,design,tasks}.md`. I file sono già sul branch (`Status: Draft`): l'approvazione cambia solo lo stato, **nessuna riscrittura**.
- La riga 2 di ogni file riporta `⏱ Reading time: ~N min` (CLAUDE.md §8), ricalcolata a ogni round.

## Loop di review (round P<k>)
1. Aggiorna i tempi di lettura; riga di stato `Phase: 4 Plan`, `Status: Awaiting approval`, `Next step: approvazione TL del plan P<k>`; `sync`. Apri `spec.md`, `design.md` e `tasks.md` nell'editor, dai un breve verdetto in chat (tempo di lettura totale incluso) e chiedi con `AskUserQuestion` (`Approva il plan` · `Modifica (descrivi in Other)`): una sola domanda per tutti i file.
2. Approvato → `sdd-userstory-init` §B (stato `Approved`, backlog, ROADMAP), poi Fase 5.
3. Non approvato → il tech lead descrive le modifiche; applicale **alla lettera** e salva subito (una modifica a `design.md` fa ri-derivare a `sdd-architect` task e bozze ADR coinvolti, `sdd-design-review` §2), poi riapri l'**intero plan aggiornato** e chiedi di nuovo. Nessun limite di iterazioni. L'esecuzione non parte mai prima dell'approvazione.

## Checklist prima di chiedere l'approvazione
- [ ] Ogni riga della Decision Log ha fonte `TL` o `TL-confermato`.
- [ ] `design.md` corrisponde esattamente al design bozzato, aggiunte segnalate (oppure `Design: N/A` confermato).
- [ ] Ogni FR ha almeno un AC; ogni AC è coperto da almeno un metodo di test (o motivato N/A).
- [ ] Ogni riga del change set rispetta le `architecture.dependency_rules` del Profile.
- [ ] Gli ADR proposti hanno alternative e conseguenze.
- [ ] Le wave non hanno sovrapposizioni di file.
- [ ] Ogni task è entro il review budget (LOC, file, 1 concern) oppure ha un'eccezione motivata.
- [ ] Il plan è entro il review document budget, oppure l'eccezione è dichiarata in cima.
- [ ] Sezioni dell'intervista N/A confermate dal tech lead.
- [ ] Rischi e out of scope esplicitati.
- [ ] Sintesi per il TL presente in `spec.md`, con Funzionale, Architetturale e Tecnico.
- [ ] Riga `⏱ Reading time` presente e aggiornata sui tre file e su ogni bozza ADR.
- [ ] Riga di stato e `ROADMAP.md` aggiornate.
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
description: Ciclo di vita dello sprint sulle milestone Backlog.md (milestone `Sprint N` = sprint). Apertura, chiusura con carry-over automatico di storie e task non finiti, stato e rigenerazione di ROADMAP.md e dei docs di burndown per sprint. Comando /sdd-sprint; richiamata anche da sdd-userstory-init.
argument-hint: "[status | open | close | report]"
---

# SDD · Sprint

Modello: milestone `Sprint N` (`--due-date` opzionale) = sprint · task padre `US-NNN · …` = user story · subtask = task. Unità del burndown: **subtask non Done**. Lo sprint attivo è la milestone non archiviata di titolo `Sprint N` (al massimo una).

## Comandi
| Comando | Azione |
|---------|--------|
| `status` (default) | sprint attivo, data di fine, storie/task done/totale, link a `docs/sprints/S<N>.md` |
| `report` | `node .claude/kit/scripts/sdd-roadmap.mjs sync` (rigenera `ROADMAP.md`, `tasks.md` di root, `docs/sprints/`) |
| `open` | §1 |
| `close` | §2 |

## 1. Apertura
1. `N = max(numeri di Sprint, attivi e archiviati) + 1` (`1` in un progetto nuovo).
2. `AskUserQuestion`: data di fine `YYYY-MM-DD` (`Nessuna data di fine` ammesso: il burndown non avrà la linea ideale).
3. `backlog milestone add "Sprint N" [--due-date <data>] --description "Sprint N"`.
4. `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "open"`.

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
`AskUserQuestion`: `Colloca nello Sprint N (attivo) (Raccomandato)` · `Chiudi lo Sprint N e apri lo Sprint N+1` (carry-over del lavoro non finito, poi la nuova user story va nello N+1). Nessuno sprint attivo → aprine uno (§1). La scelta si registra nella riga di stato di `tasks.md` e si **applica** a `sdd-userstory-init` §B2.

## Regole
- Uno sprint contiene i subtask tramite la **loro** milestone: ogni subtask si crea con `-m "Sprint N"` (Backlog.md non la eredita dal padre).
- Lo storico del burndown esiste solo in `docs/sprints/S<N>.csv` e le date del gantt solo in `docs/sprints/timeline.csv` (Backlog.md non salva la data di completamento); non modificare né eliminare mai i csv a mano.
- Grafico di burndown: l'asse x si apre con il punto `inizio`; la linea ideale (blu) spalma linearmente lo scope della prima pianificazione (primo snapshot con totale > 0) fino alla data di fine e non si sposta quando lo scope cambia; la linea effettiva è arancio; legenda sotto il grafico.
- Dettaglio orario (`ROADMAP.md`, sotto il gantt): subtask delle ultime 24 ore di lavoro, con inizio, fine e durata in ora locale, letti dalla `workflow_history` di Backlog.md.
- File generati: `ROADMAP.md` (dashboard, indice sprint, backlog di idee), `tasks.md` di root, `docs/sprints/S<N>.md` (albero storie/task, burndown), `docs/sprints/S<N>.csv` (snapshot append-only). Gli sprint chiusi sono congelati.
~~~~~~

### `.claude/skills/sdd-userstory-init/SKILL.md`

~~~~~~text
---
name: sdd-userstory-init
description: Due parti. §A (subito dopo l'intake delle Fasi 2-3 SDD e l'ExitPlanMode, prima dell'intervista) apre la user story - US-ID, feature branch, cartella docs/userstories con spec.md, design.md e tasks.md, ROADMAP. §B (fine Fase 4, subito dopo l'approvazione del plan) porta la user story ad Approved, applica la scelta dello sprint, crea il task padre e i subtask su backlog.md e aggiorna la ROADMAP.
---

# SDD · User story init

## A. Apertura user story (dopo l'intake, subito dopo l'`ExitPlanMode`, **prima dell'intervista**)

### A1. US-ID
```bash
ls docs/userstories | grep -oE '^US-[0-9]{3}' ; git branch --list 'feature/US-*'
```
`NNN = max + 1` (001 se vuoto). Slug kebab-case di al massimo 5 parole, dalla richiesta.

### A1b. Idea e sprint (registrati ora, applicati nel §B2)
1. **Idea**: se la user story è partita da un'idea (`sdd-interview`), annota il suo ID task. Altrimenti non c'è.
2. **Sprint**: skill `sdd-sprint` §3: `AskUserQuestion` `Colloca nello Sprint N (attivo) (Raccomandato)` · `Chiudi lo Sprint N e apri lo Sprint N+1`; nessuno sprint attivo (progetto nuovo) → `Apri lo Sprint 1`. Il backlog non viene ancora toccato: una user story annullata deve lasciarlo intatto.

### A2. Branch
- Il working tree deve essere pulito, **tranne** cattura di idee, docs di sprint e docs generati non committati (`backlog/`, `ROADMAP.md`, `tasks.md` di root, `docs/sprints/`, una riga di stato passata a `Merged`; CLAUDE.md §5); se c'è altro di sporco, fermati e chiedi al tech lead.
- Se il repo non ha commit: commit del kit `chore: bootstrap sdd kit` su `main`.
- `git switch main && git switch -c feature/US-NNN-<slug>`. Se il tech lead ha indicato un'altra base, usa quella.

### A3. I tre file
Creali tutti **ora**, da `.claude/kit/templates/userstory/`, in `docs/userstories/US-NNN-<slug>/`:

| File | Scritto all'apertura | Compilato dopo |
|------|----------------------|----------------|
| `tasks.md` | titolo, riga di stato (`Phase` 2 Bootstrap o 3 Interview, `Status: Draft`, `Sprint` e `Idea` dell'A1b, `Next step: intervista: blocco F`), branch, `Plan approvato: no` | breakdown e rischi (Fase 4), changelog (Fase 6), review di chiusura (Fase 7) |
| `spec.md` | titolo, obiettivo e area dalla richiesta, fatti trovati dall'intake come note `(da confermare)` | Decision Log blocco per blocco (Fasi 2–3), FR/NFR/AC, sintesi per il TL |
| `design.md` | titolo | architettura, change set, test plan (bozza di design), link agli ADR (Fase 4) |

Togli le righe di esempio dei template; una sezione vuota mantiene il titolo con `_Da scrivere in Fase <n>._`.
Poi `node .claude/kit/scripts/sdd-roadmap.mjs sync`: da questo momento `ROADMAP.md` mostra la user story e il suo prossimo passo. Torna alla skill chiamante e conduci l'intervista.

Dopo ogni aggiornamento: ricalcola la riga `⏱ Reading time` (CLAUDE.md §8). Apri i file nell'editor (`code -r <file>`; se non disponibile, indica il percorso) una volta all'apertura e di nuovo ai punti di approvazione.
Nessun commit: le bozze restano non committate fino al primo `feat(US-NNN)` (CLAUDE.md §5). Se la user story viene annullata, scarta branch e cartella, poi `sync`.

## B. Approvazione (fine Fase 4, plan **approvato**)

### B1. Docs (per primi, prima di toccare il backlog)
- `tasks.md`: `Status: Approved`, `Plan approvato: YYYY-MM-DD (P<k>)`, `Next step: crea i task di backlog (sdd-userstory-init §B2)`; contenuto dei tre file **verbatim**, nessuna riscrittura. `sync`.
- `spec.md`: riga della Decision Log `Design | approvato con il plan P<k> | TL | <n elementi, m test>`.
- ADR: le bozze `adr/ADR-NNNN-<slug>.md` esistono già (scritte da `sdd-plan-proposal`, stato `Proposed`); la numerazione `NNNN = max(docs/adr/ADR-*, docs/userstories/*/adr/ADR-*) + 1` si applica quando vengono redatte. Qui si verifica solo che non ci siano collisioni.

### B2. Backlog (skill `backlog-md`, `sdd-sprint`, `sdd-idea`)
Riprendi dopo un'interruzione? Prima `backlog task list --plain -l us-NNN`: crea solo ciò che manca.
1. **Sprint**: applica la decisione dell'A1b con `sdd-sprint` (apri Sprint 1 / apri `Sprint N+1` e carry-over / niente se resta lo sprint attivo).
2. **Task padre = la user story**:
   - da un'idea: convertila sul posto, mantenendo il suo ID: `backlog task edit <TASK-I> -t "US-NNN · <titolo>" -s "To Do" -m "Sprint N" --add-label us-NNN --remove-label idea --type feature -d "<obiettivo 1 riga> · docs/userstories/US-NNN-<slug>/" --add-ref docs/userstories/US-NNN-<slug>/tasks.md`;
   - senza idea: `backlog task create "US-NNN · <titolo>" -m "Sprint N" -l us-NNN --type feature -d "<obiettivo 1 riga> · docs/userstories/US-NNN-<slug>/" --ref docs/userstories/US-NNN-<slug>/tasks.md`.
3. **Un subtask** per ogni riga del breakdown di `tasks.md`, nell'ordine topologico (`-m` è obbligatorio: la milestone non è ereditata):
   ```bash
   backlog task create "US-NNN · <task>" -p <ID-padre> -m "Sprint N" -l us-NNN,<area> --type <feature|bug|enhancement|chore|docs> \
     --priority <high|medium|low> -d "<scope + file set> · concern: <…> · size stim.: <LOC>/<file>" --ac "<AC-n ...>" --dep <TASK-x> \
     --ref docs/userstories/US-NNN-<slug>/tasks.md
   ```
4. Subtask finale `US-NNN · Verifica & chiusura` con `--dep` su tutti gli altri subtask. Raccoglie la verifica globale, il feedback del tech lead e i round di rework.
5. Annota gli ID reali (`TASK-x.y`) nella tabella del breakdown e quello del padre nella riga di stato.

### B3. ROADMAP
Riga di stato `Next step: wave 1: <TASK-x.y, …>`, poi `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "US-NNN aperta (+<k> task)"`: burndown, gantt e statistiche ora includono la user story.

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
- Gli artefatti (`spec.md`, `design.md`, `tasks.md`, ADR) sono **schematici**: tabelle e bullet, una riga per concetto.

## 2. Project Profile

<!-- SDD:PROFILE:BEGIN -->
status: UNSET   # UNSET → il primo plan include il bootstrap (skill sdd-bootstrap)
<!-- SDD:PROFILE:END -->

## 3. Pipeline (state machine)

Non serve alcun comando dedicato: ogni fase parte da un prompt o dalla sua skill (`/sdd-*`). **Ogni richiesta di bootstrap o di user story parte in plan mode** (sola lettura), che copre **solo l'intake**. Se una richiesta arriva fuori dal plan mode, entra in plan mode (`EnterPlanMode`). Le domande semplici e gli override espliciti ("fallo direttamente") sono esenti.

**Scrivi subito**: l'intake (`sdd-explorer`, scelta dell'idea) gira in plan mode; subito dopo, `ExitPlanMode` (sblocca solo la scrittura dei docs) e `sdd-userstory-init` §A apre la user story: feature branch, cartella, `spec.md`, `design.md`, `tasks.md`, ROADMAP. L'intervista gira poi sul branch e **ogni blocco di risposte viene salvato appena arriva** (§8 Write-ahead). L'intervista si chiude **senza approvazione**: le bozze passano direttamente alla Fase 4, che è l'**unico gate di approvazione** prima dell'esecuzione (spec, design, task e ADR insieme). **Niente codice prima dell'approvazione del plan**: finché `tasks.md` non riporta `Plan approvato: <data>` si scrivono solo docs e backlog. Ogni punto di approvazione (Fasi 4, 7) è un file `.md` in `docs/userstories/US-*/` **aperto nell'editor** (`code -r <file>`; se non disponibile, indica il percorso) e approvato con `AskUserQuestion`. La chat porta solo un breve verdetto, mai il documento. Ogni file aperto nell'editor mostra il suo `⏱ Reading time` (§8).

| # | Fase | Trigger | Skill | Agent | Output |
|---|------|---------|-------|-------|--------|
| 1 | Setup del kit | kit assente o più vecchio | `SETUP_PROMPT.md` (`Esegui @SETUP_PROMPT.it.md`) | — | kit installato (commit su `main`) o aggiornato (branch `kit/upgrade-v*`) |
| 2 | Bootstrap | profile UNSET, richiesta in plan mode | `sdd-bootstrap` → `sdd-userstory-init` §A | `sdd-explorer` ×N ∥ (brownfield) · `sdd-architect` | dopo l'intake: branch `feature/US-001-project-setup` e i tre file; intervista F→T→A salvata blocco per blocco in `spec.md`; Profile e design dello scaffolding in `design.md`; nessuna approvazione, passaggio alla Fase 4 |
| 3 | Intervista della user story | richiesta di user story in plan mode, profile SET (parte da una nuova richiesta o da un'idea del `Backlog`) | `sdd-interview` → `sdd-userstory-init` §A (dopo l'intake) → intervista → bozza di design (step interno `sdd-design-review`) | `sdd-explorer` ×N ∥ · `sdd-architect` · main thread (`AskUserQuestion`) | dopo l'intake: branch e i tre file; intervista F→T→A salvata blocco per blocco in `spec.md`; design in `design.md`; nessuna approvazione, passaggio alla Fase 4 |
| 4 | Plan (gate di approvazione unico) | intervista Fase 2 o 3 chiusa, bozze scritte | `sdd-plan-proposal` → `sdd-userstory-init` §B | `sdd-architect` (opz.) | domande opzionali sulla definizione dei task; `spec.md`, `design.md`, `tasks.md` (breakdown, rischi) completi + bozze ADR aperti nell'editor; rifiutato → modifiche del TL (modifiche al design → l'architect ri-deriva task/ADR) → intero plan mostrato di nuovo; approvato (il design diventa vincolante) → stato `Approved`, sprint applicato, task padre + subtask, ROADMAP |
| 5 | Esecuzione | plan **approvato** | `sdd-execute` | `sdd-developer` ×N ∥ | codice, test, trace backlog |
| 6 | Verifica | task sviluppato (in loop con 5) | `sdd-execute` (loop di verifica, GLOBAL) | `sdd-verifier` (sempre un agent distinto) | task PASS → Done; PASS globale; Changelog in `tasks.md`; commit `feat` |
| 7 | Closure | verifica globale PASS | `sdd-closure` | — | Review di chiusura in `tasks.md` (review F/A/T + tabella change set eseguito) aperta nell'editor → verifica finale del TL |
| 7b | Rework | feedback del tech lead | `sdd-execute` (rework) | come Fasi 5–6 | torna a 5, **stesso branch**, poi di nuovo 7 |
| 8 | Consolidate | user story **approvata** | `sdd-consolidate` | `sdd-doc-keeper` | merge in `spec.md` e `design.md` di root, `docs/adr/`, ROADMAP, README, commit |

Skill trasversali: `sdd-idea` (backlog di idee, `/sdd-idea`) · `sdd-sprint` (apertura/chiusura sprint, carry-over, burndown, `/sdd-sprint`) · `backlog-md` (convenzioni CLI e tracciamento) · `sdd-kit-evolve` (modifica della pipeline, §10) · `sdd-setup-prompt` (comando `/sdd-setup-prompt`).

**Resume**: a inizio sessione, se il branch corrente è `feature/US-*` o il tech lead chiede di continuare, esegui `node .claude/kit/scripts/sdd-roadmap.mjs sync`, poi leggi in quest'ordine: `ROADMAP.md` (*Riprendi da qui*) → riga di stato di `docs/userstories/<US>/tasks.md` (fase, stato, prossimo passo) → dopo l'approvazione, `backlog task list --plain -l "<us-NNN>"` (padre + subtask). Poi riprendi: Fase 2/3 → primo blocco senza righe nella Decision Log di `spec.md`; Fase 4 → riapri il plan; Fase 5+ → `sdd-execute` §0. Di' in una riga da dove riprendi.

## 4. Convenzioni

| Elemento | Formato |
|----------|---------|
| User story ID | `US-NNN` (3 cifre, progressivo) + slug kebab-case di al massimo 5 parole |
| Branch | `feature/US-NNN-<slug>` creato da `main` |
| Cartella user story | `docs/userstories/US-NNN-<slug>/` → `spec.md` (cosa e perché: sintesi TL, Decision Log, FR/NFR/AC) · `design.md` (come: architettura, change set, test plan) · `tasks.md` (riga di stato, breakdown, rischi, changelog, review di chiusura) · `adr/ADR-NNNN-<slug>.md`. Nessun altro `.md`, salvo i file appendice oltre il budget. "Il plan" = questi file insieme |
| Docs di root | gli stessi tre file, come **merge** delle user story: `spec.md` e `design.md` = solo user story approvate (scritti in Fase 8) · `tasks.md` = task e changelog di tutte le user story, comprese quelle in corso (generato) · `ROADMAP.md` = dashboard di avanzamento (generata) |
| Riga di stato | prima tabella del `tasks.md` della user story: `Phase · Status · Round · Sprint · Idea · Parent task · Updated · Next step`. Status: `Draft → Awaiting approval → Approved → In progress → In review → Consolidated → Merged`, più `On hold`, `Dropped`. Intestazioni e valori sono parole chiave lette dallo script: non tradurle |
| ADR | numerazione globale `ADR-NNNN`, stato `Proposed → Accepted → Superseded by ADR-XXXX` |
| Requisiti | `FR-<US>-<n>` funzionali, `NFR-<US>-<n>` non funzionali, `AC-<n>` in Given/When/Then |
| Backlog | milestone `Sprint N` = sprint (attivo = non archiviato; chiuso = archiviato) · task in stato `Backlog` + label `idea` = idea · **1 user story = 1 task padre** `US-NNN · <titolo>` nello sprint (un'idea convertita sul posto) · i task del plan = suoi **subtask** (ciascuno con `-m "Sprint N"`, label `us-NNN`); l'ultimo subtask è sempre `US-NNN · Verifica & chiusura`. Stati: `Backlog → To Do → In Progress → In Review → Done` |
| Docs generati | `ROADMAP.md` (punto di ripresa, statistiche, burndown, gantt con dettaglio orario, user story, sprint, backlog di idee) · `tasks.md` di root · `docs/sprints/S<N>.md` (storie/task, burndown) · `docs/sprints/S<N>.csv` e `timeline.csv` (storico append-only). Generati da `.claude/kit/scripts/sdd-roadmap.mjs`, mai modificati a mano; unità del burndown = subtask non Done, linea ideale = scope della prima pianificazione |
| Template | `.claude/kit/templates/{userstory,project}/` |
| Docs generali | `spec.md`, `design.md`, `tasks.md`, `ROADMAP.md`, `README.md` (root) · `docs/adr/` |

## 5. Git policy (hard rules)

- **Mai merge verso `main`, mai push**, salvo richiesta esplicita del tech lead. Il merge lo fa il tech lead.
- Il feature branch si crea subito dopo l'intake (Fasi 2–3, `sdd-userstory-init` §A); prima il plan mode è in sola lettura. Intervista, design e plan si scrivono subito su disco ma restano non committati fino al primo commit `feat(US-NNN)`. User story annullata: scarta branch e file, poi `sync`.
- Mai commit su `main`. Unica eccezione: il commit iniziale del kit (`chore: bootstrap sdd kit`).
- La cattura di idee (`sdd-idea`) e le operazioni di sprint (`sdd-sprint`) fatte fuori da una user story restano **non committate** (`backlog/`, `ROADMAP.md`, `tasks.md` di root, `docs/sprints/`) e confluiscono nel primo commit `feat(US-NNN)` della user story successiva, come le bozze; non rendono "sporco" il working tree per `sdd-userstory-init` §A.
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

  Il plan stima la size di ogni task; lo sforamento è ammesso solo come eccezione motivata sotto il breakdown di `tasks.md`. Il verifier misura la size reale sul file set del task. Soglie diverse per il progetto → §9.
- Verifica globale prima della closure: build, lint, suite di test completa, matrice di copertura AC → test, conformità del diff alla tabella change set di `design.md`, regole architetturali del §2.
- Ogni iterazione è tracciata nel task backlog (vedi skill `backlog-md`): commenti `[DEV#i]`, `[VER#i]`, `[TL#R<n>]`, verdetti nelle Implementation Notes, changelog nel Final Summary.

## 8. Artefatti: stile

- Tabelle prima della prosa. Al massimo una riga per decisione o requisito.
- Nessuna duplicazione: `design.md` e `tasks.md` referenziano FR e AC di `spec.md`, l'ADR referenzia gli FR e il design.
- Le firme si scrivono nella sintassi del linguaggio del §2.
- **Review document budget** (best practice): ogni documento sottoposto al tech lead per approvazione deve essere leggibile in una sola seduta.

  | Documento (punto di approvazione) | Limite default | Oltre il budget → |
  |-----------------------------------|----------------|-------------------|
  | Plan (`spec.md` + `design.md` + `tasks.md` insieme, Fase 4) | ≤ ~2 pagine (~120 righe, sezioni vuote escluse) | spezza la user story, o sposta le tabelle di dettaglio in file appendice linkati |
  | Tabelle di design (`design.md`, Fase 4) | ≤ ~1 pagina (~60 righe) | dettaglio in un file appendice linkato da `design.md` |
  | Review di chiusura (sezione di `tasks.md`, Fase 7) | ≤ ~2 pagine (~100 righe) | referenzia i task già approvati, non ripeterli; sposta le tabelle di dettaglio in appendice |
  | Ogni altra sintesi o report al tech lead (escalation, esito rework, consolidamento) | ≤ ~1 schermata (~40 righe) | i dettagli restano nei docs della user story o sul task backlog; linkali |

  Regole: prima la sintesi (verdetto, decisioni richieste), poi le tabelle · mai ripetere contenuti già approvati · link invece di copia · una riga per voce. L'orchestratore verifica il budget prima di presentare; un'eccezione si dichiara in una riga in cima al documento. Soglie diverse → §9.
- **Tempo di lettura**: **ogni** `.md` che la pipeline apre nell'editor, per approvazione o informazione (`spec.md`, `design.md`, `tasks.md`, bozze ADR), riporta alla riga 2 `⏱ Reading time: ~N min`, con `N = ceil(parole / 200)` (`wc -w`), ricalcolato a ogni revisione (P<k>, R<n>). Le sintesi in chat sono esenti. I file generati (`ROADMAP.md`, `tasks.md` di root, `docs/sprints/*`) sono esenti: non sono documenti di approvazione.
- **Write-ahead** (il lavoro deve sopravvivere a un'interruzione in qualsiasi momento):
  1. **Prima** scrivi su disco, poi fai la domanda successiva o avvia il passo successivo. Nulla di deciso vive solo in chat.
  2. A ogni checkpoint l'orchestratore aggiorna la riga di stato (`Phase`, `Status`, `Round`, `Updated`, `Next step`) ed esegue `node .claude/kit/scripts/sdd-roadmap.mjs sync`. `Next step` dice cosa deve fare una sessione nuova, es. `intervista: blocco T`, `wave 2: TASK-7.3, TASK-7.4`.
  3. Checkpoint: user story aperta · ogni blocco d'intervista con risposta · design bozzato · plan aperto per l'approvazione · ogni round di modifiche P<k> · plan approvato · ogni task avviato, Done, FAIL o BLOCKED · verifica globale · review di chiusura aperta · rework aperto · consolidata · sospesa o scartata.
  4. Solo l'orchestratore scrive la riga di stato ed esegue `sync`: i subagent in parallelo si sovrascriverebbero.
  5. `--event "<etichetta>"` aggiunge uno snapshot al burndown: usalo solo dove lo dicono le skill.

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
