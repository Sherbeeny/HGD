# HGD — Human-Governed Development

A deterministic approval gate for AI-assisted development. The human owner
approves exact spec files; an LLM-free bot files them verbatim; AI
contributors implement against the approved spec.

## Rules for every AI contributor and reviewer

- Read `HumanOwnerSOT/INDEX.md` first, then the subtree relevant to your task.
- `HumanOwnerSOT/` is writable only by the HGD bot. Never edit, move, or
  delete files there. Propose spec changes in issue comments instead.
- If code and SOT disagree, flag the contradiction; never silently resolve it.
- Implementation PRs must include a test carrying each approved scenario ID
  they implement (e.g. `SOT-FORMAT-01`). Manual scenarios need screenshot
  evidence instead.
- One concern per PR, small diffs, never direct to main.
- Deterministic and LLM-free wherever the design says so: validation, index
  generation, and filing must never call a model.
- Licence: Apache-2.0.
