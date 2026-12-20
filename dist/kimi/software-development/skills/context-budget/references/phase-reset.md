# Phase-reset & pre-mortem checklist · context-budget

Open when splitting a multi-phase project so each phase starts in a clean subagent context instead of dragging stale conversation history (prevents context rot, idea from `gsd-build/get-shit-done` · MIT).

## 1 · Before starting a large phase: 3-minute pre-mortem
Write 3 bullets into `CONTEXT.md` (or `docs/BUILD-PLAN.md`) before dispatching workers:
1. **Top failure mode:** what is the single most likely way this phase breaks or wastes a round?
2. **Early tripwire:** what fast check (< 30 seconds) proves the phase is still on track?
3. **Rollback / stop line:** what stays untouched if this phase has to stop early?

## 2 · Clean phase-reset packet (≤ 25 lines)
When a phase ends and context is above ~60%, write a compact state block to `.claude/superuser/CONTEXT.md` under "รับงานต่อ" and dispatch the next phase in a fresh subagent:
- **Goal of next phase** (1 sentence)
- **Files already finished** (paths + 1-line role)
- **Locked decisions** (`D<n>` IDs only — never re-debate)
- **Open items** (`(รอยืนยัน)` with owner)
- **Verification command** (exact command that must exit 0 to close the phase)
