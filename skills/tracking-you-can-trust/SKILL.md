---
name: tracking-you-can-trust
description: Review the analytics tracking in a pull request against the team's event plan. Checks event names, required properties, and that each event fires once per action in a test session, then writes up what passed and what failed. Use when a pull request adds or changes tracking events. Never edits the code.
---

# Tracking you can trust

Every new or changed event is checked against an event plan before it ships. The failure this catches most: a view event firing on page load instead of on the action it describes, or firing twice.

## Ask the user for

- **The pull request.** A number or URL. If the repo has none open, ask for the branch to compare with the main branch.
- **The event plan.** A file in the repo, a tool export, or a pasted list. Each event needs a name, the action it fires on, and its required properties. If there is no plan, stop and say so. Offer to draft one from the existing events for the plan's owner to approve. Don't review against a plan you made up.
- **The naming rules.** Often at the top of the plan. If not, ask. Don't assume snake_case or title case.
- **How to run the flow.** The test environment URL and a test account, or the command that starts the app. Production is not a test environment.
- **Whether to post.** Ask once whether to post the result as a pull request comment, or print it here.

## Steps

1. **Read the diff.** List every event that is added, renamed, moved or removed, with the file and line where it fires and the properties it sends.
2. **Compare with the plan.** For each event, check:
   - the name follows the naming rules,
   - the event is in the plan (a new name is marked "needs the plan owner", not failed),
   - the code fires it on the action the plan names, and not on render, mount or page load,
   - every required property is sent, with the type the plan names.
3. **Run the flow once.** In a test session, do the action each event describes exactly once. Count each event as it arrives, from the browser's network log or the analytics tool's live view. Record the count per event.
4. **Judge each event.** Fail if the count is more than one per action. Fail if it fired with no action. Fail if a required property is missing or empty. If you couldn't run the flow, mark the events "not run", never "pass".
5. **Write it up.** One short table of events with ✓ or ✗, the count seen, and a one-line reason for each ✗, with the file and line to look at. Then a list of anything that needs the plan's owner.
6. **Post or print**, as the user chose.

## The human checkpoint

The engineer fixes or explains each failure. The plan's owner approves any new event name and any change to the plan. The check never decides that a failure is fine.

## Never

- Never edit the code, the plan, or the pull request's files.
- Never approve or merge the pull request.
- Never run the flow in production or with real customer accounts.
- Never mark an event as passing when you didn't count it.
- Never add an event to the plan to make a check pass.
