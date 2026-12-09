# Growth Runbooks

Claude skills for growth engineering runbooks. Each skill does the work of one runbook: it asks for what it needs, runs the steps, names the step a person approves, and says what it never does.

Built by Edgar John. The skills follow the [Agent Skills specification](https://agentskills.io/specification), so they load in Claude Code and in any other agent that reads that format.

## Install

Every skill:

```bash
npx skills add ebinabo/growth-runbooks
```

One skill:

```bash
npx skills add ebinabo/growth-runbooks --skill experiment-engine
```

As a Claude Code plugin:

```
/plugin marketplace add ebinabo/growth-runbooks
/plugin install growth-runbooks@growth-runbooks
```

Or copy a folder from `skills/` into `.claude/skills/` in your project by hand. Every skill is plain markdown, so you can read it before you install it.

## Use

Ask Claude in plain words ("check the tracking in this pull request against our event plan"), or call a skill by name with `/<skill-name>`.

## Skills

<!-- SKILLS:START -->
| Skill | What it does |
|---|---|
| [configurable-growth-surfaces](skills/configurable-growth-surfaces) | Write, check and preview a variant of a growth surface (onboarding step, carousel, empty state, upgrade prompt) as a config file, and delete the losing config when the test ends. |
| [experiment-engine](skills/experiment-engine) | Run one stop of a growth experiment at a time (brief check, size check, launch gate, ramp guardrail check, readout) so anyone at the company can run a test without breaking something. |
| [growth-office-hours](skills/growth-office-hours) | Run a growth office hours slot for a team outside growth (marketing, sales, support, design). |
| [let-them-go-cancel-flow](skills/let-them-go-cancel-flow) | Build a cancel flow that only tries to save users who reached the product's first key action. |
| [tracking-you-can-trust](skills/tracking-you-can-trust) | Review the analytics tracking in a pull request against the team's event plan. |
<!-- SKILLS:END -->

[VERSIONS.md](VERSIONS.md) lists when each skill last changed. More skills are added as they are ready.

## Contributing

Open an issue if a skill gets something wrong or a step is missing. The `skills/` folder is synced from the catalog's site repository, so a pull request that edits a skill here will be overwritten by the next sync. See [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE)
