# Review instructions

HGD is a deterministic approval gate (Human-Governed Development).

- Read `AGENTS.md` first, then `HumanOwnerSOT/INDEX.md` if present.
- `HumanOwnerSOT/` is writable only by the HGD bot: flag any PR editing it
  outside a bot filing.
- Flag contradictions between code and approved SOT scenarios.
- Implementation PRs must include a test carrying each scenario ID
  implemented (e.g. `SOT-FORMAT-01`); manual scenarios need screenshot
  evidence instead of a test.
- Validation, index generation, and filing paths must stay deterministic:
  flag any LLM call in them.
- One concern per PR.
