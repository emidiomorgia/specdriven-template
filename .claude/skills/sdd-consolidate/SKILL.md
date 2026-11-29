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
