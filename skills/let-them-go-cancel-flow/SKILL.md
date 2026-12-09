---
name: let-them-go-cancel-flow
description: Build a cancel flow that only tries to save users who reached the product's first key action. Those users get one offer sized by what it costs to keep them, and one optional question. Everyone else cancels in one click. Use when someone wants to add or change a cancellation flow for a trial or plan. Never adds steps to stop someone leaving.
---

# Let them go: a cancel flow that only saves the right users

When someone cancels, the flow checks whether they reached the product's **first key action**. If they did, it shows one offer and one optional question. If they didn't, it lets them cancel in one click, with no questionnaire. The reasoning is that an offer is only worth its cost for someone who got value, and everyone else is better let go cleanly.

## Ask the user for

Ask for all of these before you write anything. Don't fill gaps with guesses.

1. **The first key action.** In the product's words, the thing a user does that means they got value (an event name, or a query). If the team has no definition, stop. Suggest they pick one with the people who know the product, and don't pick it for them.
2. **Where usage lives.** The analytics tool, warehouse table or API that says whether an account reached it. Plus how fresh that data is, since a flow that reads yesterday's data will mislabel today's signup.
3. **The offers and their limits.** From finance: which offers are allowed (a trial extension, a time-boxed discount), the maximum size of each, who is eligible, and how many times one account may take one. If finance hasn't set limits, stop. Don't propose numbers.
4. **The billing tool**, and whether it can branch on usage. If it can't, the flow lives in the app and calls the billing tool.
5. **The cancel path today.** Where the cancel button is and what it does now.
6. **The log.** Where reasons and outcomes should be written.
7. **Local rules.** Ask whether anyone has checked what the company's markets require for how easy cancelling must be. If not, say it's worth doing before launch.

## Steps

1. **Read the current cancel path** and the billing integration. Describe back to the user what happens today, step by step.
2. **Write the decision in one function.** Input: the account. Output: `let_go` or `offer`. It reads the first key action from the usage source and returns `let_go` if the data is missing or stale. When in doubt, the user can leave. That is the safe side.
3. **Build the `let_go` branch.** One confirmation, one click, done. No survey, no "are you sure" loop, no waiting period the user didn't choose. Confirm the cancel in the billing tool the way it does today.
4. **Build the `offer` branch.** Show one offer, chosen by the rules in the limits (never above them), with a plain "cancel anyway" button as visible as the offer button. Show one optional question, with the answer never required to continue.
5. **Log every cancel.** Reason (if given), which branch, offer shown, offer taken, account age. One row each.
6. **Draft the copy** for the offer, the question and the confirmation, in plain words. Mark it draft. Don't style the cancel button to look secondary or hide it.
7. **Open a branch and a pull request** with the code, the draft copy, and a list of the limits the code enforces. Stop there.
8. **Monthly review, when asked.** Read the log. Group the reasons, split them by account age (first two months against later), and say which team could act on each group. Report counts only from the log. Don't extrapolate.

## The human checkpoint

A person approves the offer limits (finance) and the copy (the growth or lifecycle lead) before anything ships. Someone other than the author reviews the pull request.

## Never

- Never add a step, a delay, a survey or a second screen that stops someone leaving. Cancel stays one click for a user who didn't reach the key action, and stays easy for the one who did.
- Never offer anything outside the limits finance set, and never invent limits.
- Never apply a discount or extension to an account without the user taking the offer.
- Never write or merge to production, and never deploy.
- Never guess whether an account reached the key action. Missing or stale data means `let_go`.
- Never hide or shrink the "cancel anyway" option.
