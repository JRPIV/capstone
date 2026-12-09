# Capstone submission — Automated Employee Onboarding

Prepared for three assignment requirements: a working end-to-end capstone, human-in-the-loop functionality, and an external API integration. The current demonstration is the workspace after the 2026-12-09 maintenance release. The 2026-12-08 QA pass remains the functional MVP record. The 2026-11-26 browser session remains an earlier live Gemini sample.

Assessment: **ready** for those three requirements. The functional MVP pass is in `project-context/2.build/qa.md`. EC-008 is not passed.

The repository is the submission. A public demo address is not published. Hosting cost, the access token, and the recording fallback are in `HOSTING.md`.

## Assignment acceptance checklist

| Requirement | Result | What actually happened | Evidence |
|---|---|---|---|
| 1. Working end-to-end capstone | Met | A blank-role intake stays held with zero tasks. A complete Customer Support Representative intake creates four tasks and an active plan without waiting for HR. An uncertain equipment reply stays unconfirmed and records one follow-up. A later commitment can confirm equipment. A revocation returns that equipment to unconfirmed and leaves a completed task complete. | Final QA, 2026-12-08: 64 tests OK in 0.953s, no provider call. Rendered Riley intake and Jordan held intake, plus stand-in equipment uncertainty, confirmation, and revocation. Earlier browser captures: `screenshots/01-end-to-end-held-intake.png`, `05-end-to-end-riley-tasks.png`, `07-equipment-reply-follow-up.png`. Those captures predate Case position and do not show Process steps. |
| 2. Human-in-the-loop | Met | Sam Ortiz’s role reply proposes a plan. The plan stays inactive until Alex Rivera, the HR coordinator, confirms approval. Approval does not mark missing evidence complete. The page labels that row “HR decision.” | Final QA and the 2026-12-08 frontend review. Earlier browser captures, no model call: `screenshots/02-hitl-proposed-not-active.png` and `03-hitl-active-after-approval.png`. |
| 3. External API integration | Met | A supported policy question can call Gemini. The page shows the approved passage and citation P2. That answer does not confirm equipment. The final QA showed the same Activity label and passage with a stand-in answerer and did not repeat the live call. | Previously validated live provider, 2026-11-26: `screenshots/06-external-api-policy-citation.png` and `07-equipment-reply-follow-up.png`. Hire H-1011. Policy event `07d17a89-f663-4ceb-9bab-1a41cb73d739`. Equipment event `dc1822c6-4948-4035-95c5-1372b1642b75`. Server log names `gemini-3.5-flash-lite`. The key is not recorded here. |

Deterministic tests and live evidence are different. The 2026-12-08 suite is 64 tests in 0.953s and does not call Gemini. The current suite is 69 tests. QA recorded 69 tests OK in 1.063s on 2026-12-09, with no provider call, then two equipment readings and no retries. The 2026-11-26 submission run was 58 tests. The H-1010 approval path does not call a model. The two H-1011 calls above are the previously validated live Gemini calls. The 2026-12-09 readings are a separate temporary Jordan Lee pair and are not those events. EC-008 is not passed. The list-price estimate for the earlier completed pair is $0.0008476 and is not an invoice. The 2026-12-09 readings returned no dollar amount.

## Startup

From the repository root:

```
.venv/bin/python -m onboarding.server
```

Open `http://127.0.0.1:8000/`. The server listens on `127.0.0.1:8000` and loads `GEMINI_API_KEY` and optional `GEMINI_MODEL_NAME` from the repo-root `.env`. Copy names from `.env.example`. Do not commit the key.

Automated checks, with no provider call:

```
.venv/bin/python -m unittest discover -s onboarding/tests -v
```

Expected: `Ran 69 tests` and `OK`. The 2026-12-08 QA run was 64 tests in 0.953s. The 2026-12-09 QA run was 69 tests in 1.063s, with no provider call. The 2026-11-26 submission run was 58 tests.

Do not run `.venv/bin/python -m onboarding.reset_demo` before this demonstration. It deletes the local case file, including H-1010 and H-1011. Reset form on the page clears the form only.

## Demonstration script

Steps 1–5 are the short path. Steps 6–9 continue on Riley’s case and use the suggestions on the page. A policy question or an equipment reply calls Gemini when `GEMINI_API_KEY` is set. The 2026-12-08 QA showed the equipment screens with stand-in drafts. The 2026-12-09 check read two equipment sentences live, on separate Jordan Lee cases, and did not retry a failed reading. Intake, the role reply, and HR approval do not call a model. The reply clock for Riley is 2026-03-15T15:00:00-05:00 unless it has been edited.

1. Start the server and open the page. Say that this is a local simulator: the sender menu is not login, and the server still checks who may change each fact. Before any intake, **Case position** says no case is loaded. Record is Pending, “No case yet.” Process steps are absent.
2. Reset form. Choose **Jordan Lee, held intake**. Create intake. The hire-id field shows the new id. Point at **Case position**: Jordan is waiting for a role, no tasks were created, **Next** is Sam Ortiz and the action is to confirm the role. Role is Current, “Role not recorded.” Plan is Pending, “Not created.” **Process steps:** Employee intake Completed for Alex Rivera. Role confirmation Awaiting action for Sam Ortiz. Approve onboarding plan and Plan activation are Waiting on prerequisite. The blocker says the role was not on the intake. Open **Activity**. The row says “Rules only. No assistant reading.” and asks Sam Ortiz to confirm the role.
3. Click **New event**. Leave **Hire id** on Jordan. Send a reply as Sam Ortiz with `We hired a CSR`. The plan says “Proposed. Not active until HR approves it.” The four tasks say Not active. **Process steps:** Role confirmation Completed for Sam Ortiz. Approve onboarding plan Awaiting action for Alex Rivera. Plan activation Waiting on prerequisite. **Activity** for this reply is rules only and says a plan was proposed. This step does not call a model.
4. Click **New event**. Record an HR decision as Alex Rivera, approve the held plan, and confirm the dialog. The plan says “Active. HR approved the held plan.” Approve onboarding plan and Plan activation are Completed. No process row is Awaiting action. **Activity** labels that row “HR decision.” Policy, equipment, and the first-day meeting stay incomplete. Approval does not confirm missing evidence.
5. Choose **Riley Chen, complete supported intake** and create it. Do not clear **Hire id** first. The field moves from Jordan’s id to Riley’s new id because it still held the previous case. Point at **Case position**: the plan is active and day one needs attention. **Next** is Riley Chen, and the action is to record the policy acknowledgment. Milestones: Record Complete, Role Complete as Customer Support Representative, Plan Complete “Active. Approval not required.”, Day one Current “Needs attention.” **Process steps:** Employee intake Completed for Alex Rivera. Role confirmation Not required for Morgan Hale. Approve onboarding plan Not required. Plan activation Completed, and the party is Automated. No row is Awaiting action. Four tasks appear. Policy acknowledgment is Current. The other three are Pending and Unconfirmed. Blockers name policy, equipment, and the meeting. Orientation is not a blocker. **Activity** says “Rules only. No assistant reading.” and that the plan is active without an approval hold. This intake does not wait for HR. Select **Create intake** again without changing the scenario. The same event id is reused and the status says “Already processed. No additional work added.”
6. Click **New event**. Ask a policy question as Riley Chen: **Can IT provide an approved loaner by the start date?** Open **Policy** and **Activity**. The row says “Assistant reading, then checked against the policy pack.” Read the approved passage and citation P2. The passage does not confirm equipment.
7. Click **New event**. Set **Acting as** to Taylor Brooks and use the suggestion `The assigned laptop won't arrive until Thursday, but a loaner may be available Monday.` **Activity** says “Assistant reading. The case then applied its rules.” The reading keeps the laptop and the loaner as two statements. Neither weekday becomes a ready date. The recorded result says a follow-up was sent and the task was not confirmed. Equipment stays Pending and Unconfirmed.
8. Click **New event**. Use Taylor Brooks’s suggestion `A loaner will be ready on Monday, March 16, 2026.` The reading shows Commitment. The recorded result says the case confirmed the fact. Equipment readiness says Confirmed and execution stays Pending. Day one still needs attention while policy and the meeting are open. The live reading of this commitment form used Jordan’s sentence, `A loaner will be ready on Monday, March 2, 2026.`, on a separate case.
9. Click **New event**. Send `The loaner commitment is revoked.` as Taylor Brooks. The reading shows Revocation. Equipment returns to Unconfirmed. The plan stays Active. A task that was already Complete stays Complete. Then edit that message and submit the same event id. The page shows `event_mismatch: This event id was already used with different contents. The new contents were not applied. No second hire was created.` The case on screen stays Riley. Use **New event** before a different submission.

Use the sentences on the page. Other wording may go to manual review. Out-of-pack topics go to HR. The Blocked chip after “No loaner.” was not rendered in the final QA pass. The unit suite covers that denial. It is an untested page scenario, not a defect.

## Architecture

Python chooses the route, checks the sender and the event id, and writes the case. The model does not choose the next role, tool, or follow-up. CrewAI runs one sequential task with delegation off and agent memory off. Two model routes exist: reading an equipment reply, and answering a supported policy question. HR decisions, start-date changes, deadline checks, task updates, and a role reply on a held hire do not call a model.

Cases are stored in local SQLite. The hire read adds a current-case summary from the plan’s activation. **Case position** shows four milestones, the next person, the action, Process steps, and blockers. **Activity** is one row per event. The label is rules only, an assistant reading, or an HR decision. The page is a static workspace served by the same process. Gemini is `gemini/gemini-3.5-flash-lite` at temperature 0, with one application attempt.

The earlier live equipment failure happened because the prompt placed instructions after the message, and the model copied those instructions into its excerpt. Python rejected the draft because an excerpt must be a contiguous copy of the original message. That check is unchanged. The message now comes last, between start and end markers. H-1011’s laptop reply committed under that rule: the fact was stored, equipment stayed unconfirmed, and one follow-up was sent. The 2026-12-09 maintenance release adds posture definitions to the equipment-reader instructions. A weekday alone is not a date candidate. A new event whose text was already accepted does not move the equipment ledger. Python still decides whether the reading confirms equipment.

## Known limitations

- The policy detector publishes answers for its recorded question patterns. Other wording may go to manual review. Topics outside the pack go to HR. Deleting the word “not” can still match the late-acknowledgment pattern.
- The reply examples are the suggestions for the selected action and sender. Other supported wording can still be typed. An excerpt that is not inside the message writes no new fact.
- One application attempt is used. Stacked retries and a provider-wide circuit breaker are not implemented.
- The page is a local simulator for one Austin office and the Customer Support Representative role. It is not authentication, and it is not deployed.
- HR approval does not complete missing evidence. Before a case is loaded, the reply clock is 2026-02-27T11:00:00-06:00. With a case on screen, and until the time is edited, it is 3:00 p.m. Austin time on the day before that start date. Some due dates are already overdue on Riley’s clock.
- A new case replaces **Hire id** when the field is empty or still holds the previous case’s id. An id typed by hand stays, and the next reply, question, or decision goes to that typed id.
- Intake generates the event id before send. An unchanged retry keeps it. Changed intake contents receive a new id. The same id with different contents returns `event_mismatch` and does not create a second hire.
- Sequential Tab order and a visual-regression baseline were not run. Arrow keys move the case tabs. Rendered text contrast is at least 4.5:1.
- The Blocked equipment chip after “No loaner.” was not shown in the final page check. That is an untested scenario. The deterministic suite already checks the denial.
- Earlier failed equipment events remain stored. They were not deleted or retried for this package. EC-008 remains not passed. Security approval is for this local demonstration only.

## Materials to submit

- This repository, without `.env` and without secret values.
- `submission/ASSIGNMENT.md` (this file).
- `submission/screenshots/01-end-to-end-held-intake.png`
- `submission/screenshots/02-hitl-proposed-not-active.png`
- `submission/screenshots/03-hitl-active-after-approval.png`
- `submission/screenshots/04-event-mismatch.png`
- `submission/screenshots/05-end-to-end-riley-tasks.png`
- `submission/screenshots/06-external-api-policy-citation.png`
- `submission/screenshots/07-equipment-reply-follow-up.png`

Do not submit the API key. Do not reset the case file if the grader wants to inspect H-1010 and H-1011.

## Sources

- Browser session on `http://127.0.0.1:8000/` on 2026-11-26, hires H-1010 and H-1011.
- Server token-count lines for `gemini-3.5-flash-lite` on the H-1011 policy question and equipment reply.
- `.venv/bin/python -m unittest discover -s onboarding/tests -q` on 2026-12-08: 64 tests, 0.953s, OK. No Gemini call. The same command on 2026-12-09: 69 tests, 1.063s, OK, no provider call, then two live equipment readings with no retries. The 2026-11-26 submission run was 58 tests, 0.882s. The case-summary check is held, then proposed, then HR-approved. The demo-lock check uses a temporary server and a throwaway token.
- `project-context/2.build/qa.md`, `project-context/2.build/frontend.md`, `project-context/2.build/ux.md`, and `project-context/3.deliver/user-guide.md` for the final Case position, Process steps, Activity labels, hire-id rule, and event-id retry.
- `.env.example` names only: `AAMAD_TARGET_RUNTIME`, `GEMINI_API_KEY`, `GEMINI_MODEL_NAME`, `DEMO_ACCESS_TOKEN`, `DEMO_MODEL_CALLS_PER_HOUR`, `ONBOARDING_HOST`, `PORT`, and a commented `ONBOARDING_DB_PATH`. No values for the key or token.

## Assumptions

- The scored assignment is the three requirements named above.
- A local browser demonstration satisfies the working-system requirement. The public host is prepared and not turned on.
- H-1010 and H-1011 remain in the local case file.

## Open Questions

- None for the three assignment requirements. Stacked retries and a provider-wide circuit breaker stay out of scope.

## Audit

- Persona: integration-eng, recording the verification that was run in this session.
- Action: submission packaging.
- Timestamp: 2026-11-26T22:25:00Z.
- Resolved runtime: crewai. `AAMAD_TARGET_RUNTIME` was unset.
- Prompt trace omitted: this file records observed results and does not include prompts or secret values.

- Persona: integration-eng
- Action: log-integration
- Timestamp: 2026-12-08T16:30:00-08:00
- Resolved runtime: crewai. `AAMAD_TARGET_RUNTIME` was unset. Resolved from `aamad.config.yml` `runtime.target`.
- Prompt trace omitted. This entry reconciles the demonstration script with the final QA report. No product model was called. No secret is recorded.
- Outcome: The script now follows Riley’s automatic activation, Jordan’s held path through HR approval, Case position, Process steps, the next person, equipment uncertainty, confirmation, and revocation, the policy Activity label, hire-id targeting, and event-id retry. The expected suite is 64 tests. The 2026-11-26 live Gemini sample and screenshots stay as earlier evidence. Application code was not changed.

- Persona: devops-eng
- Action: prepare-release, document-user-guide
- Timestamp: 2026-12-09T14:30:00-08:00
- Resolved runtime: crewai. `AAMAD_TARGET_RUNTIME` was unset. Resolved from `aamad.config.yml` `runtime.target`.
- Prompt trace omitted. This entry reconciles the demonstration script with the maintenance release. No product model was called. No secret is recorded.
- Outcome: The script uses the current Taylor Brooks suggestions, including the explicit year. The expected suite is 69 tests. The 2026-12-08 64-test pass, the 2026-11-26 live Gemini sample, and the screenshots stay as earlier evidence. EC-008 remains not passed. Application code was not changed.
