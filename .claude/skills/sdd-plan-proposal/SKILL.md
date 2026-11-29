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
