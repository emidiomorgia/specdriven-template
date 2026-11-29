---
name: sdd-setup-prompt
description: Rigenera SETUP_PROMPT.md, il bundle self-contained del kit SDD per installare o aggiornare la pipeline in altri progetti, dai file correnti del kit. Valida i riferimenti a skill e agent. Con --check verifica soltanto che il bundle sia aggiornato.
argument-hint: "[--check]"
---

# SDD · Setup prompt

Comando: `/sdd-setup-prompt` (rigenera) oppure `/sdd-setup-prompt --check` (verifica soltanto).

1. Esegui `node .claude/kit/build-setup-prompt.mjs $ARGUMENTS`.
   - Exit `1` con `missing reference` → un nome di skill o agent citato in `CLAUDE.md` non esiste. Correggi e rilancia.
   - Exit `1` con `stale` (solo `--check`) → il bundle non è aggiornato. Rigeneralo senza `--check`.
2. Riporta in tabella: versione del kit, numero di file, hash del bundle, `git diff --stat -- SETUP_PROMPT.md`.
3. Commit:
   - se l'invocazione fa parte di `sdd-kit-evolve`, il bundle entra nel commit di quell'evoluzione;
   - se è standalone, `chore(kit): regenerate setup prompt` sul branch corrente. Se il branch corrente è `main`, crea prima `kit/regenerate-setup-prompt`.

Il bundle è deterministico, senza date né dati di progetto: §2 Profile e §9 Override vengono azzerati. Due run sugli stessi file producono lo stesso output.
