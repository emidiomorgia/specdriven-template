<!-- Review document budget (CLAUDE.md §8): ≤ ~2 pages (~100 lines). The report covers the whole user story in one pass. Over budget → move detail tables to a linked appendix. -->
## 🏁 US-NNN · <Title> — Closure review (R<n>)
⏱ Reading time: ~N min  <!-- ceil(words/200), recompute at every revision -->

**Verdict**: global verification PASS (verified by `sdd-verifier`, independent of the developers) · **Decision needed**: final verification and approval

| Branch | Commit | Diff | Tasks | Dev⇄ver iterations |
|--------|--------|------|-------|--------------------|
| `feature/US-NNN-<slug>` | `<sha> <msg>` | +A −D in F files | n/n Done | total (max per task) |

### Functional
- <what the user story delivers for users/actors, in tech lead language, ≤ 5 lines>

| FR | AC | Test class · method | Result |
|----|----|---------------------|--------|
| FR-NNN-1 | AC-1 | `XTest · …` | ✓ |

### Architectural
- <placement, patterns, dependency rules, ADRs applied or proposed, ≤ 5 lines>

### Technical
- <libraries, error model, tests, performance, build/lint/test outcome, ≤ 5 lines>
- Quality gates: Build ✓ · Lint ✓ · Test x/y · Coverage n% (target t%) · Dependency rules ✓ · ADR ✓

### Executed change set (vs approved design)
| File | Op | Class / Module | Method — full signature | Abstract (what was implemented) | Conforms |
|------|----|----------------|-------------------------|---------------------------------|----------|
| `src/…` | A | `X` | `method(a: A): R` | … | ✓ / Δ <reason, Rev ref> |

### Deviations / technical debt / follow-ups
- …

### TL final verification
- [ ] `<commands.build>` · `<commands.lint>` · `<commands.test>` green on your machine
- [ ] `git diff main...HEAD --stat` matches the change set above
- [ ] Behavior of the ACs checked (manual or test run)
- [ ] Docs in `docs/userstories/US-NNN-<slug>/` consistent with the code

### Traceability
Spec · Plan · ADR · Changelog in `docs/userstories/US-NNN-<slug>/` · Backlog: parent task `US-NNN · <Title>` in `Sprint N` (`backlog board`) · burndown: `docs/sprints/S<N>.md` · Task sizes and budget: see backlog / `changelog.md`

> ⚠️ No merge performed. Awaiting tech lead approval. If you request changes, the next round re-presents this review (R<n+1>).
