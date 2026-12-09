---
name: experiment-engine
description: Run one stop of a growth experiment at a time (brief check, size check, launch gate, ramp guardrail check, readout) so anyone at the company can run a test without breaking something. Use when someone submits a test brief, asks if a test is big enough, wants to launch or ramp a test, or needs a readout. Never declares a winner.
---

# The experiment engine

A test goes through five stops, in this order: **brief, size check, launch gate, ramp, readout**. Each stop has one owner and one rule for when to stop. This skill runs one stop per request. Ask which stop it is, or work it out from what the user brings, and say which one you're on.

The rule that holds the rest together: **a test can't ramp past 1% until every arm passes the launch gate.**

## Ask the user for

- **The brief**, or the test's name if it already exists. A brief needs a metric, a guardrail, a stop rule, an owner, and the arms.
- **Where the data is.** Which flag tool, which analytics tool, and whether you have access (an MCP server or CLI). If you don't, ask the user to paste the numbers. Never fill in a number you didn't read.
- **Who may pull the test back.** The brief says whether the agent may set an arm to 0% if the stop rule trips. If it doesn't say, the answer is no.
- **Where alerts go.** A channel, an email, or "tell me here".

## The five stops

**1. Brief.** Check the brief has a metric, a guardrail and a stop rule. Each must be specific enough to read off a dashboard (a named metric, a threshold, a time window). If one is vague, write the question back to the owner. Don't rewrite their metric for them. Approve nothing: return "ready for sign-off" or "missing: ...".

**2. Size check.** Ask for the baseline, the smallest change worth detecting, and weekly traffic into the test. Run `node sizing.mjs --baseline <rate> --lift <absolute change> --traffic <users per week>` (for a number that isn't a rate, `--mean` and `--sd`). The script sits next to this file. Report users per arm and weeks to run. If the answer is longer than the owner is willing to wait, say so and offer the choices (a bigger change, more traffic, a different metric). Don't tune the numbers until it fits.

**3. Launch gate.** For every arm, sign up through the real flow in a test environment with a fresh test inbox, and check:
- the arm renders as the brief describes,
- the confirmation email arrives and its link works,
- the events the brief names fire once each (count them, don't assume),
- the flag assigns the arm you expect.
Use a browser you can drive (Playwright). If you can't, write the checklist for a person and mark every line "not run". An arm passes only when every line was run and passed. Record each arm as pass or fail with what you saw. A failing arm stops the test at 0%.

**4. Ramp.** Ask for the ramp steps in the brief. The first is 1%, and only after step 3 passed on every arm. At each step, read the guardrail and the stop rule from the data and report them against the thresholds in the brief. If the stop rule has tripped and the brief lets you pull back, set the arm to 0%, then tell the owner what you saw and what you did. If the brief doesn't allow it, alert the owner and stop. To watch a test over days, the user has to schedule this stop (for example with `/loop`). You can't watch between conversations.

**5. Readout.** Report what the data shows for the metric and the guardrail, with the sample size reached against the size check, and what you can't tell from it. Describe results as "ahead", "behind" or "can't tell". Do not call a winner.

## The human checkpoint

A person approves three things: the brief, the launch, and any call on the result. The owner makes the call. The only thing the agent does on its own is pull a test back, and only when the brief allows it.

## Never

- Never declare a winner, a loser or a ship decision.
- Never ramp past 1% before every arm has passed the launch gate.
- Never edit a brief's metric, guardrail or stop rule to make a test fit.
- Never invent a number. A number comes from the data, from the user, or from the sizing script.
- Never mark a launch gate line as passed that you didn't run.
- Never touch a test you weren't asked about.
