# Decisions

Every decision someone could question later: a library, database, architecture,
hosting, data format, or an approach tried and rejected. Newest first.
Never edit an old entry: add a new one that supersedes it and say so.

<!--
## YYYY-MM-DD — <the decision, one line>
Why: <the reason, with the number or evidence that settled it>
Rejected: <alternatives and why not>
Revisit when: <the condition that would change it>
-->

## 2026-12-17 — Start Phase 2 (research) before Phase 1 (brainstorm) is finished
Why: The developer started the research thread directly; research does not write application code and its findings (map approaches, stack limits) will feed the brainstorm and PRD. Developer override of the phase order in AGENTS.md.
Rejected: Blocking research until docs/PRD.md v1 exists — would stall the project for no gain.
Revisit when: Phase 1 is done; re-check docs/RESEARCH.md against the PRD and update it if the scope changed.
