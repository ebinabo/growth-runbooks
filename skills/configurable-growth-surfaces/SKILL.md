---
name: configurable-growth-surfaces
description: Write, check and preview a variant of a growth surface (onboarding step, carousel, empty state, upgrade prompt) as a config file, and delete the losing config when the test ends. Use when someone brings a brief for a change to a surface whose component already reads a config. Never edits component code and never ships without the flag.
---

# Configurable growth surfaces

A variant of a growth surface is a config file. The component is built once and reads the config. This skill writes the config, checks it, and cleans up after the test. If a variant can't be written as a config, the skill stops and says so, because the component isn't flexible enough yet and that is a job for an engineer.

## Ask the user for

Ask for anything missing before writing a line. Don't guess any of these.

1. **The brief.** What is changing, for whom, and the metric it should move. If there is no metric, ask for one.
2. **The surface.** Which component (onboarding, carousel, empty state, upgrade prompt, tooltip) and where its configs live.
3. **The schema.** The TypeScript type, JSON Schema or Zod schema that says what a config may contain. If none exists, say so and offer to draft one for an engineer to review. Don't invent rules.
4. **The flag.** Which tool and flag key the test runs behind. Which arm is the control.
5. **The design lead.** Who signs the config off before it ships.

## Steps

1. **Read the surface.** Open the component, the schema and the existing configs. Copy the control's config as the starting point so the arms differ only where the brief says.
2. **Write the variant config.** Change only what the brief asks for: copy, order, images, which step shows. Name the file after the test, not after a version number.
3. **Check it.** Validate against the schema with the project's own tooling (tsc, Zod, ajv). Then check the component's rules by hand and list each one with pass or fail. Any value the schema doesn't allow is a failure, not something to work around.
4. **If it fails because the config can't express the change, stop.** Report which part of the brief needs code. Don't touch the component.
5. **Preview both arms.** Render the control and the variant side by side (Storybook, a preview route, or the dev server with Playwright screenshots). Show both to the user. If you can't render them, say so and don't claim the preview passed.
6. **Check the flag wiring.** Confirm the variant is only reachable through the flag, the control is the default when the flag is off, and the flag key matches the brief.
7. **Hand over for sign-off.** Give the design lead the diff (config only), the two previews, and the check results. Wait.
8. **When the test ends.** Ask which arm lost. Only then delete the losing config, remove its flag branch, and confirm nothing else changed (the diff should be deletions of that config and its flag reference).

## The human checkpoint

The design lead signs off the config before it ships. The person who owns the test says which arm lost. Both are asked in the conversation and recorded in the pull request description.

## Never

- Never edit component code, the schema or another surface's config.
- Never ship, merge or turn a flag on. Open a branch or pull request and stop there.
- Never make a variant reachable without the flag.
- Never delete a config until a person has said which arm lost.
- Never say a check passed that you didn't run.
