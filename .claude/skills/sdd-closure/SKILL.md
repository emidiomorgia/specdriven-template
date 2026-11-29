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
