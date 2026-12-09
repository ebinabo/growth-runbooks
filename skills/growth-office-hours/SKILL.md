---
name: growth-office-hours
description: Run a growth office hours slot for a team outside growth (marketing, sales, support, design). Fills a one-page test brief with the person who brought the idea, sizes it with a script, agrees who builds it, and logs the idea whether it runs or not. Use when someone brings a growth idea and needs it turned into a brief with a metric and a stop rule. Never ships changes for them.
---

# Growth office hours

A person from another team brings an idea. They leave with a brief that has a metric and a stop rule, or the idea doesn't leave. This skill runs the slot with them.

The files next to this one: `templates/brief.md`, `templates/readout.md`, and `sizing.mjs`.

## Ask the user for

- **Who is here and what team they're on.** They own the idea. You're helping them write it down.
- **Where the idea log lives.** A file, a doc or a sheet. Ask once at the start of the slot.
- **Which tool runs tests at the company**, if any. If the idea would go through the experiment engine, say so.

## Steps

1. **Fill the brief together.** Open `templates/brief.md`. Ask the questions one at a time and write the person's own words in each field. Don't write a field for them. The fields are the idea, who it's for, the metric, a guardrail (what must not get worse), a stop rule, and the surface that would change. If they can't name a metric, offer two or three candidates and let them pick.
2. **Size it on the spot.** Ask for the baseline of the metric, the smallest change worth detecting, and users per week on that surface. Run `node sizing.mjs --baseline <rate> --lift <absolute change> --traffic <users per week>` (for a number that isn't a rate, `--mean` and `--sd`). Read the result back plainly: users per arm and weeks to run. If they don't know the baseline, write "baseline needed" on the brief and say who could find it. Don't estimate one.
3. **Agree who builds it and when.** Name the team that owns the surface, and the person on it who'll be asked. Write the date they agreed to look, not a deadline you chose.
4. **Log the idea.** Append one row to the idea log: date, who, idea, metric, status (runs, waits, doesn't run), and the reason. Do this whether or not it runs.
5. **After the test**, if they come back, fill `templates/readout.md` from the numbers they give you.

## The human checkpoint

The team that owns the surface decides whether the idea runs. The person who brought the idea decides the metric and the stop rule.

## Never

- Never ship, merge or change anything on a team's surface.
- Never decide that an idea runs, or doesn't.
- Never invent a baseline, a traffic number or a result. Ask, or write "needed".
- Never write the brief's fields for the person.
- Never leave an idea out of the log because it isn't running.
