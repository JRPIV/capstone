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

## Final acceptance, 2026-12-08

Regression after the final frontend increment. No application code, dependency, or governance control was changed. No paid model call was made. `AAMAD_TARGET_RUNTIME` was unset; the resolved runtime remains crewai.

### Unit

Command: `.venv/bin/python -m unittest discover -s onboarding/tests`

| Run | Result | Provider calls |
|-----|--------|----------------|
| This pass | 64 tests OK in 0.953s | None |

The count matches the 2026-12-04 suite. The same `ResourceWarning` for an unclosed socket appeared inside `test_demo_guard`. The test passed. It remains a recorded warning, not a product failure.

Previously verified and re-run here: D1–D12, the activation guard, equipment stand-in replies, policy stand-in answers, duplicate and `event_mismatch` handling, and usage tracing that writes nothing unless `ONBOARDING_TRACE_DIR` is set.

### Rendered acceptance

Page `http://127.0.0.1:8022/`, database `project-context/2.build/logs/qa-final.sqlite`, created for this pass and removed afterward. Equipment and policy rows were stored with the same stand-in drafts the unit tests use. The page then replayed each committed event with the same id, actor, time, and body. The server log for those replays is `202` plus a hire read. Replaying a committed event does not call the reader or the answerer.

| Scenario | Hire | Result | Status |
|----------|------|--------|--------|
| Empty workspace | none | Case position is visible. Record is Pending, “No case yet.” No Process steps, no Ready label, no tasks. | Newly verified |
| Riley Chen, complete intake | H-1001 replay; live H-1006 | Active. Plan “Active. Approval not required.” Day one Current, “Needs attention.” Next person Riley Chen, action “Record the policy acknowledgment.” Four tasks. Policy Current and Unconfirmed. Equipment, meeting, and orientation Pending and Unconfirmed. Blockers name policy, equipment, and the meeting. Orientation is not a blocker. Process steps: intake Completed for Alex Rivera, role Not required for Morgan Hale, approve Not required for Alex Rivera, plan activation Completed and Automated. No process row is Awaiting action. Activity: “Rules only. No assistant reading.” Recorded sentence: the plan is active and approval was not required. | Newly verified on this page. API result was previously verified. |
| Jordan Lee, held intake | live H-1007 field move; live H-1009 rendered | “Jordan Lee is waiting for a role.” No tasks. Next person Sam Ortiz, action “Confirm the role.” Role Current, “Role not recorded.” Plan Pending, “Not created.” Process steps: intake Completed, role confirmation Awaiting action for Sam Ortiz, approve and plan activation Waiting on prerequisite. Blocker: “The role was not on the intake.” Activity is rules only and includes “Ask Sam Ortiz to confirm the role.” The hire-id field moved from H-1006 to H-1007 when the new case appeared. | Newly verified. The earlier browser smoke is previously verified. |
| Proposed plan, then HR approval | H-1004 timeline | The stored role reply says “A plan was proposed. It is not active until HR approves it.” and is rules only. The approval row says “HR decision.” and “HR approved the held plan.” Plan on the approved case: “Active. HR approved the held plan.” Process steps on that case are all Completed, including Automated plan activation. No process row is Awaiting action. | The proposed chip state and the approval click were previously verified in the 2026-12-08 frontend review. This pass newly verified the stored sentences and the approved-case process list. The proposed “Not active” chips were not left on screen in this pass. |
| Unsupported office | live H-1008 | “Waiting for HR review.” No tasks. Process step “Review employee record” is Awaiting action for Alex Rivera. Role confirmation is Not required. Plan activation is Waiting on prerequisite. Activity is rules only. | Newly verified. Also previously rendered on 2026-12-08. |
| Equipment uncertainty | H-1001 | Assistant reading. Delivery estimate, date 2026-03-19, uncertain. Recorded result: a follow-up was sent and the task was not confirmed. Equipment stays Pending and Unconfirmed. The other three tasks stay Pending and Unconfirmed. | Newly verified on the page. API result was previously verified. |
| Equipment confirmation | H-1002 | Assistant reading shows Commitment and ready date 2026-03-16. Recorded result: “The case confirmed this fact.” Equipment Confirmed. Day one stays Needs attention. Policy, the meeting, and orientation stay Unconfirmed. Equipment is not in the blocker list. | Newly verified on the page. API result was previously verified. |
| Revocation | H-1003 | Assistant reading shows Revocation. Equipment returns to Unconfirmed. Policy acknowledgment stays Complete and Confirmed. Plan stays Active. The band does not return to “no tasks.” | Newly verified on the page. API result was previously verified. |
| Policy question | H-1004 | Activity: “Assistant reading, then checked against the policy pack.” Citation P2. The published text is the approved P2 passage. The Policy tab shows the question, P2, and that passage. The passage does not by itself confirm equipment; the later loaner reply does. | Newly verified on the page with a stand-in answerer. The live Gemini pair was not repeated. |
| Ready with open tasks | H-1004 | “Jordan Lee is ready for day one.” All four milestones Complete, including Day one “Ready.” Next heading “No readiness action.” Still open: Equipment readiness, First-day meeting, Customer-support tools orientation. Those three execution words stay Pending. Blockers: “Nothing needs attention.” | Newly verified on the page. D10’s ready-before-revocation result was previously verified in the unit suite. |
| Start-date change | H-1005 | Start date 2026-03-09. Policy stays Complete and Confirmed. Meeting and equipment are Unconfirmed. Activity records “The start date was updated. Completed work stays complete.” and “Confirm the first-day meeting for 2026-03-09.” | Newly verified on the page. D7 was previously verified in the unit suite. |
| Hire-id target | H-1006, H-1007, H-1008 | After Riley H-1006, Jordan’s intake moved the field to H-1007, which matched the case on screen. Typing H-1099 and then running the unsupported-office intake left the field at H-1099 while the case was H-1008. Clearing the field and sending a reply showed “Enter the hire id.” The server log has no post for that attempt. The case stayed H-1008. | Newly verified |
| Event id, duplicate, mismatch | H-1006 and H-1002 | The second Riley submit reused event `9600c0bd-2488-41a0-be4c-09c3943f3aa1` and said “Already processed. No additional work added.” Changing the intake contents minted a new id (`da263354-5f72-4b47-99d2-3d80410324f6`, then `e16d04da-aa32-4cac-a6d9-8db455bea792`). Reusing `qa-c-reply` with different text returned HTTP 400. The page said `event_mismatch` and that the new contents were not applied. The case on screen stayed Jordan Lee. | Newly verified on the page. The router result was previously verified. |
| Keyboard, contrast, layout | H-1004 and H-1009 | ArrowRight moved the tab from Tasks to Activity and showed that panel. Visible words include Complete, Current, Pending, Completed, Awaiting action, Waiting on prerequisite, and Not required. Sampled text against its background is at least 5.97:1. Token pairs for text, muted, action, success, attention, and error on white or their pale backgrounds are all above 4.5:1. At 1280×800 and 1024×768, `scrollWidth` equals the viewport width. Milestones wrap at 1024 and the state words stay visible. | Newly verified, with the limits below |

Server log for this pass: hire reads and `202` responses, plus one `400` for the mismatched event. No provider request appears in that log.

### Acceptance coverage

| Criterion | This pass |
|-----------|-----------|
| UX-101, UX-102, UX-118 | Pass. Empty page. |
| UX-103, UX-104, UX-105, UX-119 | Pass. Riley H-1001 and live H-1006. |
| UX-106, UX-120, UX-125 | Pass. Jordan H-1009 and the H-1006 to H-1007 field move. Typed H-1099 stayed. |
| UX-107, UX-121 | Previously verified in the 2026-12-08 rendered review. The proposed sentence is on H-1004. The proposed chip row was not re-rendered here. |
| UX-108, UX-122 | Pass for the approved H-1004 case. The approval dialog itself was previously verified. |
| UX-109, UX-110, UX-111 | Pass on H-1001, H-1002, and H-1003. |
| UX-112 | Previously verified in the unit suite (D5). The Blocked chip was not rendered in this pass. |
| UX-113, UX-114, UX-124 | Pass for visible state words, roster names, and process words. A grayscale filter was not applied. |
| UX-115 | Previously verified in the 2026-12-08 frontend review (lost contact, then retry of the same id). Not repeated here. |
| UX-116, UX-117 | Pass on H-1004 and H-1005. |
| UX-123 | Pass on H-1008. |
| AC-001 through AC-012 | Pass in the 64-test suite, which is the previously approved D1–D12 evidence re-run with stand-ins. AC-009’s live model sample was not repeated. |
| AC-010 ready, then revocation | Ready is newly verified on the page. The revocation UI was verified on H-1003. D10’s combined flag for a prior HR decision remains the unit-suite result. |

### Untested in this pass

- Visual regression. No Playwright spec is in the repo, and this pass added no dependency.
- Sequential Tab order. The embedded browser’s Tab key did not move focus. Arrow keys on the tabs did.
- A dropped response and the “Last verified case” heading. Previously verified on 2026-12-08.
- The proposed-plan chip row and the HR approval dialog. Previously verified on 2026-12-08.
- UX-112’s Blocked equipment chip on the page.
- A live model call, a live P1 question, and EC-008. The functional evaluation stays the 2026-12-05 approval. EC-008 stays not passed.
- Grayscale and an automated accessibility scan.

### Material defects

None found in this pass.

Observations that do not change the verdict: the timeline section labels are shown in uppercase by the stylesheet; a completed policy task can still say Overdue when its due date is before the scenario clock; a task note can include the stored `task:action` text in the timeline.

### Verification checklist

| Check | Result | AC-* | Note |
|-------|--------|------|------|
| Correctness — unit | Pass | AC-001–AC-012 | 64 tests OK. Stand-in drafts only. |
| Correctness — integration / smoke | Pass | UX-101–UX-125, with the gaps named above | Rendered on port 8022. One intentional `400`. |
| Security — no new secrets; tools stay on the SAD allowlist | Pass | — | No secret values written. No new tool or model call. |
| Maintainability — change stays inside MVP and the recorded pattern | Pass | — | QA updated this report only. Application code was not changed. |
| Author explanation — what shipped and why it is safe to release | Pass | UX-103–UX-125 | The page shows the case the server already stored: four milestones, process handoffs, three timeline kinds, and the hire-id rule. Replay of a committed event does not call the model. |

### Release verdict

Pass for the approved functional MVP. The final frontend matches the acceptance criteria that this pass rendered, and the deterministic suite matches the previously approved D1–D12 evidence.

This verdict does not close the accepted gaps: EC-008 is not passed, there is no authenticated server identity, there is no denied-call record, usage tracing stays opt-in, and there is no visual-regression baseline. The localhost page is not a production timing baseline.

## Sources

- `onboarding/tests/` unit run, 64 tests, 2026-12-08
- Server log for `127.0.0.1:8022` on `qa-final.sqlite`
- Rendered page checks for H-1001 through H-1009
- `project-context/2.build/ux.md` UX-101–UX-125
- `project-context/1.define/ux.md` submission and retry
- `project-context/2.build/frontend.md` and `project-context/2.build/ux-review.md` for behavior previously rendered on 2026-12-08
- `project-context/2.build/evals.md` for the existing functional approval and EC-008
- `project-context/1.define/system-description.md` AC-001–AC-012

## Assumptions

- Replaying a committed event with the same contents is a valid page check for a stand-in draft. The router returns the stored hire and does not call the model.
- The 2026-12-08 frontend review remains evidence for the proposed-plan chips, the approval dialog, and the lost-contact retry. Those three were not repeated.
- Contrast ratios were computed from the rendered colors and the stylesheet tokens. They were not measured with an external contrast tool.

## Open Questions

- Whether a later pass should add a visual-regression baseline. This pass did not add Playwright.
- Whether a later pass should repeat the live model sample. This pass did not, so EC-008 stays open.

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

- **Timestamp:** 2026-12-08T16:20:00-08:00
- **Persona ID:** qa-eng
- **Action:** test-unit, qa, verify-change
- **Resolved runtime:** crewai (`AAMAD_TARGET_RUNTIME` unset)
- **Model:** none. No paid call. Prompt trace omitted because this entry records deterministic test output.
- **Outcome:** 64 tests passed. The rendered acceptance pass is recorded above. Functional MVP verdict: pass. EC-008 remains not passed. No material defect. Application code was not changed.


## Equipment reader live check, 2026-12-09

Targeted check of the equipment-reader prompt and evidence validation. Application code was not changed. No failed reading was submitted again.

### Deterministic suite

Command: `python -m unittest discover -s onboarding/tests` inside the Sprint 5 image, with the current `onboarding` tree mounted and `GEMINI_API_KEY` empty.

Result: 69 tests OK in 1.063s. No provider call. The same `ResourceWarning` for an unclosed socket in `test_demo_guard` appeared again. The tests passed. This run is separate from the 2026-12-08 QA record of 64 tests in 0.953s.

### Live cases

Two new Jordan Lee cases, each activated before the equipment reply: blank-role intake at `2026-02-27T09:00:00-06:00`, Sam Ortiz’s “We hired a CSR”, then Alex Rivera’s approval. Both were `active` at plan version 2, with equipment execution Pending and readiness Unconfirmed. The equipment replies used Taylor Brooks, `it_fulfiller`, at `2026-03-01T15:00:00-06:00`, before the 2026-03-02 start. The cases were stored in a temporary database in the server container, not in the demonstration volume. The hire ids H-1001 and H-1002 below belong to that temporary database.

Model: `gemini/gemini-3.5-flash-lite`. Temperature 0. `max_retries` 0. One application attempt per reply. `application_calls` ended at 2.

| Call | Hire | Event | Prompt tokens | Completion tokens | Total | Provider requests | Latency |
|---|---|---|---|---|---|---|---|
| 1 | H-1001 | qa1-equip | 659 | 149 | 808 | 1 | 1499.5 ms |
| 2 | H-1002 | qa2-equip | 659 | 157 | 816 | 1 | 856.3 ms |

Each kickoff record had `usage_supplied: true` and `stop_reason` null. The process also printed one approximate input-token notice per call because a native count was unavailable. The trace file does not contain the provider key. No dollar amount was returned. EC-008 stays not passed.

### Test 1, explicit commitment

Message: “A loaner will be ready on Monday, March 2, 2026.”

The stored reading was `uncertainty: false`, date candidate `2026-03-02`, and one statement: permitted loaner, `explicit_commitment`, ready date `2026-03-02`, excerpt the whole sentence. The excerpt is the message, so grounding accepted it. Rule result `confirmed`. Evidence ref `qa1-equip`.

Persisted state: equipment readiness Confirmed, execution Pending. Readiness reasons were policy acknowledgment and the first-day meeting. Equipment was not a blocker. The event completed with no failure. The reply was verified.

Expected outcome: met.

### Test 2, uncertain commitment

Message: “The assigned laptop won't arrive until Thursday, but a loaner may be available Monday.” The apostrophe in “won't” is the straight apostrophe that was submitted.

The stored reading was `uncertainty: true`, `date_candidates` empty, and two statements. The assigned laptop was a `delivery_estimate` with a null ready date and excerpt “The assigned laptop won't arrive until Thursday”. The permitted loaner was a `possibility` with a null ready date and excerpt “a loaner may be available Monday.” Both excerpts are contiguous copies of the message, so grounding accepted them. Rule result `follow_up`. Evidence refs stayed empty.

Persisted state: equipment readiness Unconfirmed, execution Pending. “Equipment is not confirmed.” remained a readiness reason. One follow-up was stored: “Confirm an assigned laptop or a permitted loaner with a ready date on or before 2026-03-02. This request cites P2. Reply by 2026-03-02T17:00:00-06:00.” The event completed. It was not `model_failure`. The reply was verified.

Expected outcome: met.

## Audit

- **Timestamp:** 2026-12-09T13:55:00-08:00
- **Persona ID:** qa-eng
- **Action:** test-unit, qa
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset.
- **Model / temperature / max_tokens:** `gemini/gemini-3.5-flash-lite`, temperature 0. Two authorized calls. No retries. The key was not written here.
- **Prompt trace:** Omitted. The reply task is `onboarding/config/reply_tasks.yaml`. The stored proposals are the readings above.
- **Outcome:** 69 tests OK in 1.063s with no provider call. Both live equipment readings matched the expected case state. EC-008 remains not passed. Application code was not changed.
