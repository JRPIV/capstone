# Frontend

**Final frontend increment, 2026-12-08.** This is the last planned UI increment. It keeps the approved type scale, spacing, and panel layout. The Case position band reads the hire already on screen.

The milestone tracker is four stages: Record, Role, Plan, and Day one. Each stage shows the state word Complete, Current, Pending, or Blocked as text. Day one is Current and “Needs attention.” while an active plan still needs attention. It is not a separate Readiness stage, and it is not marked Blocked because a task is blocked. The next-action heading is the person. The action is the line under the name. Tasks in the band show the owner, execution, readiness, due date, and Overdue and Escalated as Yes or No. Process steps sit between the tracker and Tasks. Activity is one row per event, in stored time order, labeled Rules only, Assistant reading, or HR decision. The assistant reading and the recorded result are separate blocks. Intake still generates the event id before send. An unchanged intake and Retry original event keep that id. Changed intake contents get a new id. The hire-id field follows Action target in `project-context/2.build/ux.md`: a different case on screen replaces an empty field or the previous case’s id, and a hire id the operator typed for someone else stays. The scenario menu adds “Riley Chen, unsupported office” so the HR-review handoff can be run. That intake uses the existing Dallas-office rule. It does not add a task, an endpoint, or a model call.

Checked on `http://127.0.0.1:8011` with a temporary case file, then removed. Viewports 1280×800 and 1024×768. Empty page: no Process steps, Record Pending, “No case yet.” Riley complete intake: H-1001, plan “Active. Approval not required.”, Riley Chen next for the policy acknowledgment, policy Current, the other three tasks Pending and Unconfirmed, no process row Awaiting action, Activity “Rules only. No assistant reading.” Jordan held intake: H-1002, Sam Ortiz Awaiting action, no tasks, and the hire-id field changed from H-1001 to H-1002. Resubmitting Jordan kept event `7926b01b-473a-41f2-9ea3-c70f7f5b41d6` and said no additional work was added. Sam Ortiz’s “We hired a CSR” made the plan Proposed and the tasks Not active. Alex Rivera’s approval made the plan “Active. HR approved the held plan.” and labeled that Activity row “HR decision.” A typed hire id H-1099 stayed while the unsupported-office case H-1003 was on screen. Clearing the hire id and choosing a reply stayed empty and named the field. During a dropped intake the band stayed “Last verified case.” Retry resent event `4e138a9b-caca-453b-a8b2-c620314dabd0` and did not create a second hire. At 1024px the page did not overflow horizontally. The Awaiting action name was 600 weight and the next-action name stayed 20px.

Not run in this session: an equipment or policy reply, a Ready case with a task still pending, and a start-date change. Those paths call the model or need a longer case, and this increment does not add a model call. Keyboard traversal, a measured contrast check, and Playwright snapshots were not run. No new dependency was added.

**Sprint 4 note.** The Sprint 3 stub-based page has been superseded by the live integration. `workspace/src/main.js` submits `POST /events` and reads `GET /hires/{hire_id}`. It does not import `workspace/src/stub.js`. That file remains only as the unused Sprint 3 adapter (`startRun`, `getRunStatus`, and the fixed payloads, including Stub failure). The scenario menu no longer offers Stub failure. Sections below keep the Sprint 3 spec as the record of that earlier page.

**Sprint 5 note.** The page still only submits events and reads hires. It does not decide activation or equipment confirmation. Those checks are `onboarding/guard.py` and `equipment._hedged_commitment` on the server. The authoritative SAD is `project-context/2.build/sad.md`. `project-context/1.define/sad.md` is not in this repository.

**Case position, increment 1.** Superseded by the final increment above. The Case panel now renders a position band from the hire already on screen. The next action is the heading, with the responsible person underneath. A five-step stepper shows Record, Role, Plan, Readiness, and Day one. Day one stays “Not ready” while readiness still needs attention. Tasks are compact rows (name, owner, due date, status). Execution, readiness, overdue, and escalation detail stays on the Tasks tab. Activity is unchanged. Event submission, retry, and the hire-id field are unchanged. The band was checked on a local server at port 8001: an empty page, Riley Chen’s complete intake (H-1001, active, approval not required, Riley Chen next), Jordan Lee’s held intake (H-1002, no tasks, Sam Ortiz next), Sam Ortiz’s “We hired a CSR” reply (proposed, tasks not active, Alex Rivera next), and Alex Rivera’s approval (active, plan approved, Jordan Lee next). The hire-id field stayed H-1001 after Jordan’s intake until it was edited by hand. The refined stepper was rechecked on the same server: a new Riley intake (H-1003, Readiness “Needs attention,” Day one “Not ready,” next action “Record the policy acknowledgment”) and a new Jordan held intake (H-1004, Role “Missing,” next action “Confirm the role.”).

- **Persona ID:** frontend-eng
- **Action:** develop-fe
- **Timestamp:** 2026-12-08T12:20:00-08:00
- **Typography:** Page title 32px bold, panel headings 22px semibold, section headings 18px semibold, next action 20px semibold, body 14px regular. Section labels use sentence case. “Case position” now reads “Onboarding progress.” “Last verified case” is unchanged while an event is in flight.
- **Doc sync:** no updates. Activity still lists stored messages. Descriptive docs were not edited.

## Frontend Workflow Overview

This is the Sprint 3 demonstration page for the automated employee onboarding capstone. One operator uses it locally. The supported intake contacts the local intake API. No crew process is running.

1. **Who starts.** The operator opens the onboarding page and starts a run. One person plays the simulated HR coordinator, hiring manager, IT fulfiller, and new hire. The page does not ask a live crew to begin.
2. **What they give.** They choose an action, then Riley Chen’s complete supported intake or Jordan Lee’s held intake, or a later event for a displayed hire. Jordan Lee’s proposed plan stays unavailable on the scenario menu. The Sprint 3 Stub failure option is not on the menu.
3. **What happens.** The page sends the existing event to the local API and shows the hire that API returns. Reset form clears the form and does not delete saved cases. Retry original event sends the same event id and the same recorded contents. New event only fills a new id.
4. **How they know.** The status reads Ready to submit, Processing event, Event complete, Event failed, Connection lost — outcome unknown, or Still waiting — outcome unknown. The case stays on screen while an event runs. A policy answer still uses only the listed question patterns. Approving a held plan asks for confirmation and does not confirm missing evidence.
5. **What they get.** A successful Riley intake shows the hire returned by the API: readiness, what needs attention, the tasks, and the server-assigned hire id. Riley’s case needs attention and has four tasks. The other examples are not returned.

**Status:** Sprint 3 build spec approved and implemented. The four `workspace/` files exist. Riley Chen’s supported intake and Jordan Lee’s held intake call the local intake API. Reply, policy question, HR decision, start-date change, deadline, and task update use the same Run control. Jordan’s proposed-plan scenario stays disabled. The Stub failure option has been removed. The live page does not use `workspace/src/stub.js`.  
**Product:** Automated Employee Onboarding Workflow  
**Persona:** frontend-eng  
**Action:** document-frontend  
**Project mode:** greenfield (`aamad.config.yml`)  
**UX contract:** `project-context/1.define/ux.md`, Approval `approved`. The 2026-11-26 workspace redesign is the current visual contract.

C1–C8 are Sprint 3 implementation exceptions. They are not edits to the PRD, the SAD, or the approved `ux.md`. Those contracts stay in force for the MVP. This page is the sprint demonstration. A later increment returns to the full workspace, the four page states, the submit-event and hire-read contracts, and the resilience rules.

No genuine architectural change is required. The Pattern Decision stays a workflow. CrewAI stays off this page. `startRun` and `getRunStatus` are temporary adapters, documented in section 2.5. They do not replace SAD section 4.

The 2026-11-20 halt remains closed. `ux.md` is approved. The operator approved this spec on 2026-11-19, and the page was then built from section 2.

## 1. Sprint 3 exceptions

The professor asked for a simple page on stubbed services. The approved `ux.md` describes a fuller case page. This sprint builds the simple page. The upstream sentences are unchanged.

| # | Sprint 3 page | Contract that stays in force | Exception, this sprint only |
|---|---|---|---|
| C1 | Machine: idle, running, done. A failure is an inline message and Retry, then idle. | `ux.md`: page states are idle, running, done, and error. | The fourth state is not a state on this page. The MVP contract still has it. |
| C2 | Reset clears the form, the result, and the in-memory stub. | `ux.md`: no reset control this sprint. SAD: Reset restores a case-store fixture and is not an event on a hire. PRD: D-rows start from a reset. | This button is a local clear. It is not the SAD test operation. |
| C3 | Retry resubmits a snapshot taken when the failed run started. Later edits to the form do not change that snapshot. | `ux.md`: Run is the only primary action. Retrying is Run again. | Retry is a second control. Its payload rule is section 2.4. |
| C4 | `startRun` and `getRunStatus` return fixed objects. | SAD section 4: submit an event, then read a hire. No run-status API. | Temporary adapters. Section 2.5. They are removed when the live client is bound. |
| C5 | Banner text is `Crew: idle`, `Crew: running`, or `Crew: done`, plus “A policy answer uses only the listed question patterns. Approving a plan sends an HR decision as Alex Rivera.” | `ux.md` has no crew banner. The SAD says CrewAI is not the entry point. | The word Crew names the page machine. It does not start a process and it does not change the pattern. |
| C6 | This stub does not generate an event id and does not simulate replay, `conflict`, `event_mismatch`, or a lost acknowledgment. | `ux.md` and SAD CR-005. UX-006, UX-011, UX-012, and UX-014. | Deferred past this demo. The rules remain the product rules. |
| C7 | The page implements the baseline in section 2.9. | `ux.md` and PRD §5: headings, labels, keyboard, visible focus, text contrast, errors tied to fields. | Advanced accessibility testing and the resilience paths wait. The baseline does not wait. |
| C8 | Event type selects Intake, Reply, Policy question, Start-date change, Deadline, or HR decision. Intake keeps the scenario select. The other types use the sender, hire id, event id, occurred-at, and text fields. HR decision adds the decision and plan version. | `ux.md`: every event type, role selector, occurred-at, per-field checks, client-generated intake event id. | Jordan’s proposed-plan scenario and the practice failure stay disabled. The sender list includes Sam Ortiz and Jordan Lee. |

**Aligned with the contracts.** The page calls the local API. There is no streaming, no tool-call detail, no cost tracking, and no model call on the page. Status words sit beside the color dot, so color is not the only signal. The dot colors may replace the starting swatches. `ux.md` section 4 allows that replacement. Text uses the `ux.md` text pairs in section 2.9.

**Sprint-only addition.** A last-updated time sits in the banner. It is not written into `ux.md`. It leaves with this demo unless a later UX revision keeps it.

## 2. Simplified build

### 2.1 Page

One static page. No framework, no package manifest, no route, no server.

| File | Role |
|---|---|
| `workspace/index.html` | The page |
| `workspace/styles.css` | Layout, focus, and the banner colors |
| `workspace/src/main.js` | State, snapshot, controls, and rendering |
| `workspace/src/stub.js` | Temporary `startRun` and `getRunStatus` adapters, and the four payloads |

Open http://127.0.0.1:8000/ while `python -m onboarding.server` is running. The supported intake fetches `POST /events` and then `GET /hires/<hire_id>`.

Regions, top to bottom: banner, Inputs, the three controls, Results. The `h1` is “Onboarding case”. The subtitle is “Sprint 3: Inputs, Run, Results.” Each region is a `section` with an `h2`.

### 2.2 Banner

The banner is the stub’s state. It is not a connection to CrewAI.

| Machine | Banner text | Dot, when no inline error |
|---|---|---|
| idle | Crew: idle | Gray `#6b6560` |
| running | Crew: running | Blue `#1d4e89` |
| done | Crew: done | Green `#1f4d3a` |

When an inline error is present, the dot is red `#9b2c2c`. The banner text stays “Crew: idle”. The error sentence is in the banner region, associated with the form as section 2.9 describes.

Under the status line, the page says “A policy answer uses only the listed question patterns. Approving a plan sends an HR decision as Alex Rivera.”

**Last updated** sits in the banner. Before the first finished attempt it reads “Last updated: not yet”. It changes when a run reaches done, when an inline error is set, and when Reset completes. The value is the browser’s local time. It does not tick on its own.

### 2.3 Machine

Exactly one of idle, running, done.

| From | Control | To | Inputs | Results |
|---|---|---|---|---|
| idle | Run, and a scenario is selected | running | The select is frozen for the wait. A snapshot is taken first. | Any case already on screen stays and is labeled “Last verified case”. The inline error clears when running starts. |
| idle | Run, and no scenario is selected | idle | Unchanged. | Unchanged. “Choose a scenario.” Retry stays hidden. No snapshot is written. |
| running | Status read returns a case | done | Editable again. | That case replaces the result. `failedSnapshot` is cleared. |
| running | Status read returns an error payload | idle | Editable again. The select is not changed by the page. | The previous verified case stays, labeled “Last verified case”. The error sentence is shown. `failedSnapshot` is the snapshot from the start of this run. Retry appears. |
| idle, error visible | Retry | running | The select is not read. | Previous verified case stays during the wait. |
| idle or done | Reset | idle | Select returns to “Choose a scenario”. | “No result yet. Run one event to see the case.” Error clears. `failedSnapshot` is discarded. Retry hides. |
| running | Run, Reset, or Retry | running | No change. All three controls are unavailable. Nothing is submitted. | Unchanged. |

There is no cancel control. The stub wait is 400 ms between the resolved start and the status read. The page does not wait 60 seconds and does not retry on its own.

Done means the stub returned a case payload. It does not mean the hire is Ready.

### 2.4 Run, Reset, and Retry

A submission snapshot is a plain object copied by value:

```
{ scenario_id: string, facts: string }
```

`facts` is the “What the operator is submitting” sentence for that scenario, copied at the moment Run or Retry is accepted. The page keeps that object. It does not read it back from the select.

**Run** is available in idle and done, and unavailable while running. If the select is on “Choose a scenario”, Run stays idle and shows the validation error. Otherwise Run copies `{ scenario_id, facts }` from the current option and passes that copy to `startRun`. It does not clear the select.

**Reset** is available in idle and done, and unavailable while running. It does not call `startRun`. It discards `failedSnapshot` and the last verified case, and returns the banner to idle with a gray dot.

**Retry** is shown only when `failedSnapshot` is set, the machine is idle, and the inline error is visible. Retry passes a copy of `failedSnapshot` to `startRun`. It does not read the Scenario select. Changing the select, or any other control, after the failure leaves `failedSnapshot` as it was. Run is how a newly selected scenario is submitted. Reset discards the snapshot, so Retry cannot fire after Reset until another failure stores a new one.

The `stub-failure` payload is always the error object. Retry of that snapshot shows the same error again and stores the same snapshot again. A case appears only when Run or Retry sends `riley-complete`, `jordan-blank`, or `jordan-proposed`.

**Check S3-RETRY-SNAPSHOT.** This is the test for C3.

1. Choose Stub failure. Activate Run. Wait until the machine is idle, the error is visible, and Retry is visible.
2. Change Scenario to Riley Chen, complete supported intake. Do not activate Run.
3. Activate Retry.
4. Pass condition: the object passed to `startRun` has `scenario_id` `stub-failure` and the stub-failure facts sentence. Results do not show Riley’s four tasks. The error “No new verified fact was written.” is shown again. The select may still display Riley.
5. Activate Run.
6. Pass condition: the object passed to `startRun` has `scenario_id` `riley-complete`. Results show the active plan.

### 2.5 Temporary adapters

`startRun` and `getRunStatus` exist only in `workspace/src/stub.js` for this sprint. They are not SAD operations. SAD section 4 still requires a client to submit an event and then read a hire. Integration binds that pair later. These two functions are then unused.

| Temporary adapter | Production contract it does not replace | What the demo returns |
|---|---|---|
| `startRun(snapshot)` | Submit an event: `event_id`, `event_type`, `actor_id`, `actor_role`, `occurred_at`, `body`, and `hire_id` when the type is not intake | `{ run_id: "run-stub-1", scenario_id: snapshot.scenario_id, accepted: true }` |
| `getRunStatus(runId)` | Read a hire: plan, tasks, readiness, messages, `failure` or null | The fixed case for the `scenario_id` last passed to `startRun`, or the error payload |

`run_id` is always `run-stub-1`. `getRunStatus` returns the payload for that remembered `scenario_id` when `runId` is `run-stub-1`. Any other `runId` returns the error payload. The functions do not compute readiness, tasks, or policy. They do not call `fetch`, a socket, a model, or CrewAI. The returned cases use the section 4 fields the page renders (`hire_id`, plan, tasks, readiness, `failure`) so the same rendering can later show a real hire read.

The page posts one intake and then reads that hire. It does not poll, and it does not call `startRun` or `getRunStatus`.

### 2.6 Dummy scenarios

The select has a placeholder, “Choose a scenario”, and four options. A description under the select shows the selected row’s facts. Three options are the business outcomes. The fourth is the error used by Retry.

| Scenario id | Business outcome | Facts copied into the snapshot | Payload |
|---|---|---|---|
| `riley-complete` | Active plan | Riley Chen, start 2026-03-16, role Customer Support Representative, office Austin, manager Morgan Hale | Case below. `plan_label`: `active`. `failure`: null. |
| `jordan-blank` | Held intake, role missing, no tasks | Jordan Lee, start 2026-03-02, role blank, office Austin, manager Sam Ortiz | Case below. `plan_label`: `none`. `failure`: null. |
| `jordan-proposed` | Proposed plan awaiting HR approval | Hire H-001, hiring manager, message “We hired a CSR” | Case below. `plan_label`: `proposed`. `failure`: null. |
| `stub-failure` | No new verified fact | Stub failure. No case is written. | `{ status: "error", message: "No new verified fact was written.", case: null }` |

**Verified and unverified.** A payload with `failure: null` is a verified outcome. The page says “Verified case”. Task evidence that is absent is labeled “Unverified”. Unverified evidence does not make the case Ready. The error payload does not replace the last verified case.

**Proposed and active.** `active`: “Active plan. Four tasks created. No approval hold.” `proposed`: “Proposed plan. Not active until HR approval.” `none`: “One request went to Sam Ortiz. No tasks were created.” There is no Approve button. The proposed plan is not rendered as active.

Riley, active, Needs attention. Policy is overdue because Appendix A’s due date is 2026-03-12 and the seeded clock is 2026-03-13. Equipment and the meeting have no evidence. The case is not Ready.

| Task | Owner | Due | Execution | Readiness | Evidence |
|---|---|---|---|---|---|
| Policy acknowledgment | Riley Chen, new hire | 2026-03-12 | pending | unconfirmed | Unverified. Overdue. |
| Equipment readiness | Taylor Brooks, IT fulfiller | 2026-03-16 | pending | unconfirmed | Unverified. |
| First-day meeting | Morgan Hale, hiring manager | 2026-03-16 | pending | unconfirmed | Unverified. |
| Customer-support tools orientation | Morgan Hale, hiring manager | 2026-03-23 | pending | unconfirmed | Unverified. |

Attention reasons: policy acknowledgment is overdue and incomplete; no device is confirmed for the start; the first-day meeting is not confirmed. Next owner: Riley Chen. Next action: record the policy acknowledgment. Hire id: H-002. Plan version: 1.

Jordan, held intake. Zero tasks. The page states that zero tasks were created. Reason: the role was not on the intake. Next owner: Sam Ortiz. Next action: confirm the role. Hire id: H-001. One stored message: “Ask Sam to confirm the role.” This is a verified hold, not an active plan and not Ready.

Jordan, proposed, awaiting HR approval. The four Appendix A tasks are listed with owners Jordan Lee, Taylor Brooks, Sam Ortiz, and Sam Ortiz. Policy due 2026-02-26 is overdue. Equipment and meeting due 2026-03-02. Training due 2026-03-09. Every evidence line says Unverified. Readiness: Needs attention. Hire id: H-001. Plan version: 1. The outcome line says the plan is not active until HR approval.

Results order for a case: what happened, Active or Proposed or no plan, Ready or Needs attention, what needs attention, who owns the next action, then the tasks. Hire id and plan version follow the tasks.

Empty results, before any case: “No result yet. Run one event to see the case.”

### 2.7 Deferred

Not built in this sprint, and not represented by an inactive control:

- Live HTTP, CrewAI, model calls, streaming, tool traces, and cost
- Hire list, version-history browser, task conversation, HR approval
- The full event form, generated event ids, `conflict`, `event_mismatch`, lost acknowledgment, and the 60-second budget
- A History region, a cancel control, and a second route
- Assistive-technology lab testing, and treating an automated scan as acceptance

### 2.8 After approval

Write only the four files in section 2.1. Do not edit `ux.md`, the PRD, or the SAD. Then `*review-ui` can render the page. This spec does not claim the page has been seen.

### 2.9 Baseline accessibility

Implemented on this page:

- One `h1`. Each region has an `h2`.
- The Scenario select has a visible label, “Scenario”. Run, Reset, and Retry are `button` elements with those names.
- Tab order is the select, Run, Reset, and Retry when Retry is shown. Enter and Space activate the focused button.
- `:focus-visible` draws a 2px solid `#1f4d3a` outline with a 2px offset. The dot colors are not used as text.
- Text uses the `ux.md` pairs: `#1c1915` on `#fffcf7` and on `#f4f1ea`, `#4a453c` for secondary text on `#fffcf7`, and `#7a1f1f` on `#f8e6e4` for the error sentence. Those pairs are the contrast baseline. The gray, blue, green, and red dots are indicators beside the words.
- Run, Reset, Retry, and the select are at least 24 by 24 CSS pixels.
- “Choose a scenario.” is a paragraph with id `scenario-error`. When it is shown, the select has `aria-invalid="true"` and `aria-describedby="scenario-error"`. When it is cleared, `aria-invalid` is removed. The stub error sentence is in the banner and is not described as a field error.

Deferred: a contrast audit, a target-size audit, and assistive-technology testing. The implementation still uses the pairs and the sizes above.

## 3. Implementation blockers

None. The operator approved this spec. The page is the four files in section 2.1. `forgetLastScenario` is the stub hook Reset uses to drop the remembered scenario id.

| Check | Result |
|---|---|
| `ux.md` approved | Yes. Exceptions C1–C8 do not require an edit to it. |
| PRD and SAD | Unchanged. No architectural change. Section 4 remains the production contract. |
| Fixtures | Active plan, held intake, proposed plan awaiting HR approval, and one error payload. |
| Retry | Snapshot rule and check S3-RETRY-SNAPSHOT are in section 2.4. |
| Accessibility baseline | Section 2.9. Advanced testing is deferred. The baseline is not. |
| Adapters | Section 2.5. Temporary. They do not replace submit-event or hire-read. |
| `setup.md` | Absent. A static file does not need it. |
| Application source | `workspace/index.html`, `workspace/styles.css`, `workspace/src/main.js`, `workspace/src/stub.js`. |

## 4. Spec gate

**Operator approval of this build spec:** `approved` (operator, 2026-11-19)

Approval of `ux.md` was already recorded and is separate from this gate. This gate is now approved. The PRD, the SAD, and `ux.md` were not edited.

## Sources

- Operator refinement, 2026-11-19: C1–C8 are sprint exceptions; Retry uses a snapshot; the accessibility baseline stays; the three business fixtures stay; `startRun` and `getRunStatus` are temporary adapters. PRD, SAD, and `ux.md` are not modified.
- Professor’s Sprint 3 guidance, 2026-11-19: stub names, Run / Reset / Retry, three primary states, crew-status banner, color dot, last-updated time, no live backend.
- `project-context/1.define/ux.md`. Approved 2026-11-19.
- `project-context/2.build/sad.md`. Pattern Decision, section 4, CR-005, and the Reset test operation. `project-context/1.define/sad.md` is still absent.
- `project-context/1.define/prd.md`. §5, §6, Appendix A, D1 and D2.
- `aamad.config.yml`. `project.mode: greenfield`. `runtime.target: crewai`.

## Assumptions

- A later increment implements the full `ux.md` page and the SAD section 4 client. This spec does not schedule that increment.
- The banner sentence is enough, inside this sprint, to keep the word Crew from claiming a live process. The SAD is not amended for that sentence.
- Riley’s fresh intake is Needs attention. The fixture does not show Ready.
- Jordan’s proposed payload can be selected without first running the held intake. The stub does not compute one from the other.
- The D12 hire has no name in the PRD. This page does not add one.
- `AAMAD_TARGET_RUNTIME` was not read. Config and the adapter default are `crewai`. This spec does not scaffold that runtime.
- The four `workspace/` files are the Sprint 3 page. They are not the CrewAI runtime.

## Open Questions

None for implementation of this spec. The D12 hire remains unnamed in the PRD and is outside this page.

## Audit

- **Timestamp:** 2026-11-20T02:59:00Z
- **Persona ID:** frontend-eng
- **Action:** develop-fe
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was not read.
- **Prompt trace:** Omitted. That action halted because `ux.md` was missing.
- **Outcome:** Halted. No source.

- **Timestamp:** 2026-11-20T03:56:00Z
- **Persona ID:** frontend-eng
- **Action:** document-frontend
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was not read.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor. Temperature and max_tokens were not set. No application model call was made.
- **Prompt trace:** Omitted. That draft recorded a build spec from `ux.md` and Appendix A.
- **Outcome:** First Sprint 3 build spec. Approval left `pending`. No source.

- **Timestamp:** 2026-11-20T04:23:00Z
- **Persona ID:** frontend-eng
- **Action:** document-frontend
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was not read.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor. Temperature and max_tokens were not set. No application model call was made.
- **Prompt trace:** Omitted. That revision compared the professor’s guidance with `ux.md`, the PRD, and the SAD.
- **Outcome:** Simplified stub plan and conflict table. Approval left `pending`. No source. `ux.md` and the SAD were not edited.

- **Timestamp:** 2026-11-20T04:31:00Z
- **Persona ID:** frontend-eng
- **Action:** document-frontend
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was not read. Warning: the environment variable was not confirmed.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. This revision records the operator’s sprint exceptions. It does not call the product model and it does not embed secrets.
- **Tool use:** Reread `project-context/2.build/frontend.md` and applied the operator refinements in place.
- **Outcome:** C1–C8 recorded as Sprint 3 exceptions. Retry snapshot and S3-RETRY-SNAPSHOT added. Accessibility baseline restored. Adapters marked temporary against SAD section 4. Implementation blockers: none. Spec approval remains `pending`. No application source. PRD, SAD, and `ux.md` were not edited.

- **Timestamp:** 2026-11-20T04:50:00Z
- **Persona ID:** frontend-eng
- **Action:** develop-fe
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was not read. Warning: the environment variable was not confirmed.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. The page was built from the approved spec. It does not call the product model and it does not embed secrets.
- **Tool use:** Wrote the four `workspace/` files. Served them with `python3 -m http.server` and exercised idle, running, done, validation, Retry’s snapshot, the three case fixtures, and Reset in the Cursor browser at 1920×1080, plus an overflow check at 1024×768. The server was stopped afterward.
- **Outcome:** Spec gate set to `approved`. Page implemented. PRD, SAD, and `ux.md` were not edited.
- **Doc sync:** no updates. No allowlisted descriptive doc states a launch command, port, or stack that this page made false. `setup.md` is absent and was not created. 2026-11-20T04:50:00Z, frontend-eng, sync-docs.

- **Timestamp:** 2026-11-20T13:52:00Z
- **Persona ID:** frontend-eng
- **Action:** document-frontend
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was not read.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. This entry records a reader overview of the existing Sprint 3 page. It does not call the product model and it does not change behavior.
- **Tool use:** Read the opening and closing of `project-context/2.build/frontend.md`. No application source was edited.
- **Outcome:** Added “Frontend Workflow Overview” at the start of this file. Approval status, exceptions, and implementation notes are unchanged.

- **Timestamp:** 2026-11-26T16:28:00Z
- **Persona ID:** integration-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was unset.
- **Prompt trace:** Omitted. This entry records approved descriptive sentence replacements. It does not call the product model.
- **Outcome:** Operator approved the descriptive updates. The overview, status, launch sentence, banner sentence, and intake call now match the connected Riley intake. PRD, SAD, and `ux.md` were not edited.

- **Timestamp:** 2026-11-26T17:50:00Z
- **Persona ID:** integration-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was unset.
- **Prompt trace:** Omitted. This entry records approved descriptive sentence replacements. It does not call the product model.
- **Outcome:** Operator approved the updates. The banner sentence, the reply fields, and the local API call now match the connected reply. PRD, SAD, and `ux.md` were not edited.

- **Timestamp:** 2026-11-26T21:20:00Z
- **Persona ID:** integration-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was unset.
- **Prompt trace:** Omitted. The operator approved descriptive updates for this change set before implementation.
- **Outcome:** The banner, C5, and C8 now say policy question is connected and HR approval, start-date change, and deadline are not. PRD, SAD, and `ux.md` were not edited.
- **Timestamp:** 2026-11-26T21:40:00Z
- **Persona ID:** integration-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset.
- **Outcome:** Jordan’s held intake, HR decision, start-date change, and deadline are connected on the page. The proposed-plan scenario and the practice failure stay disconnected. PRD, SAD, and `ux.md` were not edited.

- **Timestamp:** 2026-11-26T21:55:00Z
- **Persona ID:** frontend-eng
- **Action:** develop-fe
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset.
- **Prompt trace:** Omitted. The visual contract was already approved. No product-model call and no secrets.
- **Outcome:** Replaced the Sprint 3 page layout with the approved workspace. The event payloads, polling, retry, and sender checks are unchanged. PRD and SAD were not edited.

- **Timestamp:** 2026-12-04T00:20:00Z
- **Persona ID:** frontend-eng
- **Action:** document-frontend
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was not read.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor. Temperature and max_tokens were not set. No application model call was made.
- **Prompt trace:** Omitted. This entry records the instructor’s Sprint 4 review note. It does not call the product model and it does not embed secrets.
- **Tool use:** Confirmed `workspace/src/main.js` has no import of `workspace/src/stub.js` and that intake, reply, and the other actions call `POST /events` and `GET /hires/{hire_id}`. Removed the disabled Stub failure option from `workspace/index.html`. Marked `workspace/src/stub.js` unused.
- **Outcome:** Sprint 4 note added. The Sprint 3 spec below is unchanged as history. PRD, SAD, and `ux.md` were not edited.

- **Timestamp:** 2026-12-04T00:55:00Z
- **Persona ID:** integration-eng
- **Action:** log-integration
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was not read.
- **Prompt trace:** Omitted. This entry records that the live page does not apply the Sprint 5 write checks. No product model call.
- **Outcome:** Added the Sprint 5 note and named task update on the live Run control. The Sprint 3 sections below stay as history. Application code was not changed.

- **Timestamp:** 2026-12-08T07:50:00-08:00
- **Persona ID:** frontend-eng
- **Action:** develop-fe
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor. Temperature and max_tokens were not set. No application model call was made.
- **Prompt trace:** Omitted. This entry records an intake event-id correction. It does not call the product model and it does not embed secrets.
- **Tool use:** Updated `snapshotFor` in `workspace/src/main.js`. Served that file from `127.0.0.1:8876` with a temporary case file. Submitted Riley, resubmitted Riley, then submitted Jordan. Retried a lost intake. Changed a non-intake action and used New event. Did not edit the server.
- **Doc sync:** no updates.
- **Outcome:** A changed intake now gets a new event id. An unchanged intake and Retry original event keep the id and occurred-at already sent. Non-intake ids and New event are unchanged. PRD, SAD, and `ux.md` were not edited.

- **Timestamp:** 2026-12-08T13:46:00-08:00
- **Persona ID:** frontend-eng
- **Action:** develop-fe
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor. Temperature and max_tokens were not set. No application model call was made.
- **Prompt trace:** Omitted. This entry records the final UI increment. It does not call the product model and it does not embed secrets.
- **Tool use:** Read both UX contracts and `workspace/src/main.js`, `workspace/index.html`, and `workspace/styles.css`. Updated those three files. Served the page from `127.0.0.1:8011` with a temporary case file, exercised the empty page, Riley, Jordan, the role reply, HR approval, the unsupported office, a typed hire id, validation, and a dropped-request retry, then deleted the case file. Did not edit the server.
- **Doc sync:** proposal only. `project-context/3.deliver/user-guide.md` still tells the operator to replace a hire id that remains on an older case. That sentence is no longer the default. The proposal is in the operator reply. The file was not edited.
- **Outcome:** The band, Process steps, Activity labels, intake event id, and hire-id target match the approved UX. PRD and SAD were not edited.

- **Timestamp:** 2026-12-08T13:47:00-08:00
- **Persona ID:** frontend-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Prompt trace:** Omitted. This entry records the approved user-guide sentence. It does not call the product model.
- **Outcome:** The operator approved the troubleshooting row in `project-context/3.deliver/user-guide.md`. That row now matches `syncActionTarget` in `workspace/src/main.js`.

## Suggested messages, 2026-12-09

The Take action panel shows a short list of examples for the selected action and sender. Choosing one fills the message and does not send it. The event id, sender, hire id, and time stay as they are. Any other supported wording can still be typed.

| Action and sender | Example |
|---|---|
| Reply, Sam Ortiz | We hired a CSR |
| Reply, Taylor Brooks | The assigned laptop won't arrive until Thursday, but a loaner may be available Monday. |
| Reply, Taylor Brooks | A loaner will be ready on Monday, March 2, 2026. when the case start date is 2026-03-02. Otherwise A loaner will be ready on Monday, March 16, 2026. |
| Reply, Taylor Brooks | The loaner commitment is revoked. |
| Policy question, any sender | Can IT provide an approved loaner by the start date? |

Other actions show no examples. A start date of 2026-03-02 offers “A loaner will be ready on Monday, March 2, 2026.” Every other start date, including Riley Chen’s 2026-03-16, offers “A loaner will be ready on Monday, March 16, 2026.” The uncertain sentence is the one the 2026-12-09 live reading accepted as two grounded statements. “The loaner commitment is revoked.” remains. Shorter commitment sentences and the earlier uncertainty sentence can still be typed.

This change reuses the existing suggestion buttons. It does not add a control, a route, or a new interaction, so a separate UX review was not opened.

The reply clock starts at 2026-02-27T11:00:00-06:00, before both demonstration start dates. When a case is on screen and the time has not been edited, the clock moves to 15:00 Austin time on the day before that case’s start date. Jordan Lee’s 2026-03-02 start uses 2026-03-01T15:00:00-06:00. Riley Chen’s 2026-03-16 start uses 2026-03-15T15:00:00-05:00. A typed time is left as typed. Reset form clears the manual time. The open case then sets the day-before clock again.

Event id generation, retry, duplicate protection, and hire id targeting are unchanged.

## Audit

- **Timestamp:** 2026-12-09T12:40:00-08:00
- **Persona ID:** frontend-eng
- **Action:** suggested-message list, reply clock
- **Files:** workspace/index.html, workspace/src/main.js, workspace/styles.css, project-context/2.build/frontend.md
- **Model call:** none

## Audit

- **Timestamp:** 2026-12-09T14:15:00-08:00
- **Persona ID:** frontend-eng
- **Action:** suggestion copy
- **Files:** workspace/src/main.js, project-context/2.build/frontend.md
- **Model call:** none
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Prompt trace:** Omitted. This entry records suggestion copy. It does not call the product model.
- **Outcome:** Taylor Brooks’s equipment suggestions now use the live-validated commitment and uncertainty sentences. The reply clock, event id, and hire id behavior are unchanged.
- **Doc sync:** no updates

