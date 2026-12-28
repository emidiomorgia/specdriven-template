# US-NNN · <Title> — Tasks
⏱ Reading time: ~N min  <!-- ceil(words/200), recompute at every revision -->

| Phase | Status | Round | Sprint | Idea | Parent task | Updated | Next step |
|-------|--------|-------|--------|------|-------------|---------|-----------|
| 3 Interview | Draft | R0 | Sprint N | — | — | YYYY-MM-DD HH:MM | <what to do next, one line> |

<!-- State row: resume point, parsed by sdd-roadmap.mjs. Header names and Status values are keywords, never translate them.
     Status: Draft · Awaiting approval · Approved · In progress · In review · Consolidated · Merged · On hold · Dropped -->
**Branch**: `feature/US-NNN-<slug>` · **Plan approved**: no <!-- → YYYY-MM-DD (P<k>); no code before this -->

## Breakdown
| Task | Backlog ID | File set | Concern | Est. size (LOC / files) | Depends on | Wave | Agent |
|------|-----------|----------|---------|-------------------------|------------|------|-------|
| US-NNN · … | TASK-? | #1, #2 | <1 line> | ~180 / 3 | — | 1 | sdd-developer |
| US-NNN · Verification & closure | TASK-? | — | — | — | all | — | sdd-verifier |

`#n` = rows of the change set in [design.md](design.md). Live status: [ROADMAP.md](../../../ROADMAP.md).
Review budget (CLAUDE.md §7): ≤ ~400 LOC · ≤ ~10 files · 1 concern. Exceptions: <task — reason, or "none">.

## Risks
| Risk | Prob. | Impact | Mitigation |
|------|-------|--------|------------|

## Changelog
<!-- Written in Phase 6, one block per round, newest first. Copied as is into the root tasks.md: no "## " headings inside. -->
### R0 — YYYY-MM-DD
- **Added**: …
- **Changed**: …
- **Fixed**: …
- **Removed**: …

| Check | Result |
|-------|--------|
| Build · Lint | ✓ · ✓ |
| Test | x/y ✓ · coverage n% |
| AC | n/n |
| Change set conformity | ✓ / delta: … |
| Dev⇄verifier iterations | TASK-a: 1 · TASK-b: 2 |

## Closure review
<!-- Written in Phase 7 (budget ≤ ~2 pages), rewritten at every rework round. -->
**Round**: R<n> · **Verdict**: global verification PASS (by `sdd-verifier`, independent of the developers) · **Decision needed**: final verification and approval

| Commit | Diff | Tasks | Dev⇄ver iterations |
|--------|------|-------|--------------------|
| `<sha> <msg>` | +A −D in F files | n/n Done | total (max per task) |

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
- [ ] `spec.md`, `design.md` and ADRs consistent with the code

> ⚠️ No merge performed. Awaiting tech lead approval. If you request changes, the next round re-presents this review (R<n+1>).
