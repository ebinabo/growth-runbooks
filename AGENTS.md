# AGENTS.md

Guidance for AI agents working in this repository.

## What this is

Claude skills for the Growth Runbooks catalog, one skill per runbook. The repo follows the [Agent Skills specification](https://agentskills.io/specification) and is also a Claude Code plugin marketplace (`.claude-plugin/`).

```
skills/<name>/SKILL.md      required; `name` in the front matter matches the folder
skills/<name>/templates/    optional files the skill hands to the user
skills/<name>/*.mjs         optional scripts; Node only, no dependencies
.claude-plugin/             plugin and marketplace manifests
scripts/validate.mjs        the check CI runs
skill-dates.json            when each skill last changed, written by the sync
VERSIONS.md                 the same dates as a table
```

## Where changes come from

`skills/` and `skill-dates.json` are edited in the catalog's site repository and arrives here as a pull request opened by that repository's sync workflow. Don't edit a skill here directly, or the next sync will overwrite it. Everything outside `skills/` (README, manifests, scripts) is edited here.

## Rules for a skill

- `name`: 1 to 64 characters, lowercase letters, numbers and single hyphens, the same as the folder.
- `description`: says what the skill does and when to use it, in the words a person would type. 1024 characters at most.
- Every skill says what a person approves and what the skill never does.
- Never invent a number, a result or a tool capability. If a fact is missing, the skill asks the user for it.
- `sizing.mjs` exists in two skills. The copies must stay identical.

## Before you finish

```bash
node scripts/validate.mjs --write   # refresh the README table and VERSIONS.md
node scripts/validate.mjs           # must pass
```
