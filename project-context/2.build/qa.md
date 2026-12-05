# QA Report

## Context

Sprint 4 integrated path and Sprint 5 governance, checked before Deliver. The authoritative architecture is `project-context/2.build/sad.md`. `project-context/1.define/sad.md` is absent. The functional evaluation is approved for the current MVP. EC-008 is not passed. See `project-context/2.build/evals.md`.

**Selected runtime:** crewai

## Unit

Command: `.venv/bin/python -m unittest discover -s onboarding/tests`

| Run | Result | Provider calls |
|-----|--------|----------------|
| Before the usage tests were added | 62 tests OK in 0.920s | None |
| After `onboarding/tests/test_usage.py` | 64 tests OK in 0.899s | None |

What the suite covers:

- BR-1 through the activation paths, including a complete supported intake becoming active and a blank role staying held.
- Sprint 5 guard: a held plan cannot be approved until it is proposed, an approval cannot add evidence, and a forged activation is refused. `onboarding/tests/test_guard.py`.
- Hedge language cannot confirm equipment. A clear loaner sentence still can.
- D1–D12 in `onboarding/tests/test_scenarios.py`, with stand-in drafts. Failed attempts are kept in D11.
- Policy publication uses the exact passage. Out-of-pack questions are not published.
- Usage tracing writes token counts only when `ONBOARDING_TRACE_DIR` is set, and it removes the provider key. `onboarding/tests/test_usage.py`.

A `ResourceWarning` for an unclosed socket appeared in the 62-test run, inside `test_demo_guard`. The test still passed. It is recorded here and is not treated as a product failure.

## Integration

`evals/run.py` started `onboarding.server` with `ONBOARDING_DB_PATH` pointed at `project-context/2.build/logs/demo.sqlite`. `onboarding/data/` was unchanged before and after.

Checked path: page and `workspace/src/main.js` served by the same process, then `POST /events` and `GET /hires/{id}`.

- Jordan Lee, blank role: held, zero tasks, reason “The role was not on the intake.”
- Sam Ortiz, “We hired a CSR”: proposed, not active. No model call. A held reply does not go to the equipment crew.
- Alex Rivera, approve held plan: active, version 2, equipment evidence empty.
- Riley Chen, complete supported intake: a different hire, active, version 1, four tasks. No HR approval.
- The same Sam reply event id with different text: HTTP 400, `event_mismatch`. Jordan stayed active at version 2.

The router, not the page, decided those outcomes.

## Smoke

Browser, `http://127.0.0.1:8766/`, database `project-context/2.build/logs/browser-demo.sqlite`. The shared demo token was blank for that process so the page could submit. The existing case file was not opened.

- The page loaded. The scenario list offered Riley Chen and Jordan Lee. “Jordan Lee, proposed plan” stayed unavailable.
- Jordan's held intake showed the role missing, zero tasks, and “Plan is held.”
- Sam's reply showed Customer Support Representative, four tasks, equipment unconfirmed, and “Plan is proposed. It is not active until HR approves it.”
- The server log for those two posts is two `202` responses and hire reads. It does not show a model call.

Completed on `project-context/2.build/logs/browser-smoke.sqlite`. The existing case file was unchanged. No model call was made.

- Alex’s confirmation dialog appeared, and confirming it made Jordan active at version 2. Equipment evidence stayed empty.
- Riley’s complete intake created H-1002, active at version 1, with four tasks and the sentence “This case did not require an approval hold.”
- Replaying Sam’s event id with different text showed the `event_mismatch` sentence. The panel stayed on Riley. Jordan’s stored reply remained “We hired a CSR,” and that case stayed active at version 2.

The completed Gemini pair was not repeated. Its list-price estimate is $0.0008476. That is not verified spend. The interrupted attempt still has no recorded cost. The human-review packet is in `evals.md`.

Visual regression was not run. A rendered page is not a usability pass.

## Defects and gaps

- The operator approved D1–D12 and the live P2 answer on 2026-12-04. The functional evaluation is approved for this MVP.
- Accepted gaps, not passing criteria: live P1 was not performed; most scenarios used deterministic checks or simulated model responses; total spend is unverified because of the interrupted request, so EC-008 is not passed; the limited live sample does not establish production-level AI reliability.
- The completed-pair estimate remains $0.0008476.
- Authenticated server-side identity is not implemented.
- CR-004 has no denied-call record.
- Usage tracing is opt-in. A normal server start does not write token counts.
- The localhost acknowledgment time is not a production baseline.

## Future work

A live P1 question, if a broader model sample is required later. A billing export, if verified spend is required later. Production tracing, identity, and the denied-call record stay outside this MVP test pass. The current approval does not close those items.

## Audit

- **Timestamp:** 2026-12-04T16:40:00Z
- **Persona ID:** qa-eng
- **Action:** test-unit, test-integration, qa, run-evals
- **Resolved runtime:** crewai
- **Outcome:** 64 tests passed. The non-model demo passed on a clean database. Live Gemini was not called in this entry. Pass was not claimed.

- **Timestamp:** 2026-12-04T17:35:00Z
- **Persona ID:** qa-eng
- **Action:** qa
- **Resolved runtime:** crewai
- **Outcome:** The remaining browser smoke steps passed on a separate database. The completed live pair is estimated at $0.0008476. Pass was not claimed.

- **Timestamp:** 2026-12-05T02:30:00Z
- **Persona ID:** qa-eng
- **Action:** qa
- **Resolved runtime:** crewai
- **Outcome:** D1–D12 recommended grades and the P2 comparison were recorded. Total spend remains unverified. The interrupted attempt’s unknown cost is an accepted limitation. Pass was not claimed.

- **Timestamp:** 2026-12-05T02:35:00Z
- **Persona ID:** qa-eng
- **Action:** qa
- **Resolved runtime:** crewai
- **Outcome:** The operator approved D1–D12 and the live P2 answer. The functional evaluation is approved for the current MVP. EC-008 is not passed. The accepted gaps remain recorded.
