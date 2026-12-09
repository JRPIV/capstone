# UX Specification: Case position

## Context & Instructions

This document is the approved interaction contract for one addition to the existing case workspace: a **Case position** band and a chronological **Activity** timeline. It is the handoff to `@frontend.eng` for that addition.

The operator approved the design on 2026-12-08. Approval status below is `approved`. A later approval the same day adds the Process steps list in §2. That list does not replace the milestone tracker. A later confirmation the same day adds Action target in §2. That confirmation states which hire the Take action hire-id field names. It does not replace submission, retry, Process steps, the milestones, or the timeline.

`project-context/1.define/ux.md` remains the contract for event submission, page states, Inputs, Run, and failure handling. This document does not replace that contract. It changes what a reader can see on the Case panel before opening a tab, and how Activity presents history that the hire read already returns.

The page still submits one event at a time. The server remains the authority for role, commit, idempotency, and readiness. The band and the timeline display the last verified hire read. They do not approve a plan, confirm a fact, or call a model.

No figure is included. The operator limited this action to the UX document.

## Input Requirements

**PRD**: `project-context/1.define/prd.md` — §2 process and plain outcome language, §6 summary questions, Appendix A Riley Chen and Jordan Lee
**SAD**: `project-context/2.build/sad.md` — Frontend Architecture, hire read, Control Register CR-006 and CR-007
**User Stories** (when present): `project-context/1.define/user-stories/US-001.md`, `US-002.md`, `US-003.md`, `US-006.md`, `US-007.md`
**Design-system mode**: `create`. `aamad.config.yml` does not set `ui.design_system_mode`. The project mode is greenfield, so the default is `create`. This increment uses the tokens already implemented in `workspace/styles.css` and does not add a second palette.
**Design-system source** (adopt): N/A
**Review / as-is UI** (brownfield): N/A. The live workspace is `workspace/index.html`, `workspace/src/main.js`, and `workspace/styles.css`. `project.mode` is `greenfield`.

## UX Specification

### 1. User and task

- **Who is acting.** One operator on one laptop, using the existing simulated-role selector. The people already named by the workspace are Alex Rivera (HR coordinator), Taylor Brooks (IT fulfiller), Sam Ortiz, Morgan Hale, Jordan Lee, and Riley Chen.
- **What they need to accomplish.** Look at the open case and answer, without opening a tab, where the hire is, what is already true, what is blocked, and who acts next. Open Activity when they need the order of events, including whether a step was rules only, an assistant reading, or an HR decision.
- **The primary action.** Remains **Run** in Take action, as specified in `project-context/1.define/ux.md`. The Case position band has no submit, approve, or confirm control.
- **Constraints.**
  - Every sentence in the band and the timeline comes from the verified hire read already returned to the page: `employee_name`, `role`, `manager_name`, `start_date`, `activation`, `readiness`, `readiness_reasons`, `plan_version`, `tasks`, `messages`, `versions`, `decisions`, `events`, `case_summary`, and `failure`.
  - The equipment ledger is not on that read. The equipment chip uses the equipment task’s `readiness`, `execution_status`, `overdue`, and `escalated`. A revocation is described only when a stored `proposal` statement has posture `revocation`.
  - The band does not show a count of completed steps, a percent complete, or a bar that only moves forward.
  - Assistant readings show the grounded fields the case stored. They do not show a provider name, a raw transcript, a secret, or proposal keys the rules did not keep.
  - Status is text as well as color. The operator can reach the band and the timeline with the keyboard.
  - While the page is **running**, or the run’s outcome is uncertain, the band is labeled as the last verified case.

### 2. Flow and structure

**Requirement.** The same local page. No new route. Take action keeps the event types, the scenario menu, Run, and the four page states. The hire-id field follows Action target.

**Placement.** Inside the Case panel, after the panel heading and the page-status line, and before the Tasks, Activity, Policy, and Decisions tabs. The band is visible when the Case panel is visible. Understanding position does not require selecting a tab.

**Reading order inside the band.**

1. **Position.** One or two sentences for the hire’s current place.
2. **Next action.** The responsible person and the action, set off from the milestones.
3. **Milestones.** The tracker already on the page. This increment does not redraw it.
4. **Process steps.** The handoff chain in the Process steps section below.
5. **Tasks.** The onboarding tasks returned on the hire, separate from Process steps.
6. **Blockers.** Each stored readiness reason with the person responsible for that item.

**Activity.** The Activity tab becomes the timeline defined in this document. Tasks, Policy, and Decisions keep their current jobs. The band does not remove them.

**Entry.** Open the workspace. With no hire read, the band is the empty state.

**Exit.** Leave the page. This increment adds no sign-out, archive, or reset.

**Recovery.** The failure, retry, and conflict behavior in `project-context/1.define/ux.md` is unchanged. On a confirmed non-commit, the band stays on the last verified hire. On an uncertain outcome, the band stays on that same hire and does not show Ready for the unknown run.

#### Action target

The Take action hire-id field is the action target for every event type except intake. Intake still sends the client-generated event id, and that id is kept for a retry. The server still assigns the hire id. The operator does not type either id for an intake.

When the Case panel comes to display a different hire than the one it displayed before, and the field is empty or still holds the previously displayed hire’s id, the field becomes the displayed hire’s id. The operator must not have to notice that the next reply, policy question, start-date change, deadline, HR decision, or task update would otherwise hit the previous employee.

If the operator has typed a hire id that is neither empty nor the previously displayed hire’s id, that typed value stays. That is explicit manual case selection. The page does not overwrite it when a different case appears, and it does not overwrite it when the same case is refreshed.

Clearing the field on the case already displayed stays cleared, so a missing hire id can still be validated without a request. The page still does not clear the form by itself.

Retry original event, and Run with unchanged recorded contents, send the event id and the contents captured for that submission, including `hire_id` on every type except intake. They do not retarget a retry onto a hire the field shows later. An intake retry keeps the generated event id. Changing intake contents still generates a new intake event id. A typed non-intake event id is not rewritten.

This does not add a hire list, a new control, a new endpoint, or a model call. The band still has no submit control. Submission, retry, and the four page states remain the contract in `project-context/1.define/ux.md`.

#### Position sentences

Use the first matching row. Do not add a fact from a later row.

| Hire read | Position |
|---|---|
| No hire | No case loaded. Start an intake to create a fictional case. |
| `activation` is `held` | `{employee_name}` is waiting for a role. No tasks were created. |
| `activation` is `review` | `{employee_name}` is waiting for HR review. No tasks were created. |
| `activation` is `proposed` | `{employee_name}` has a proposed plan. It is not active until HR approves it. |
| `activation` is `active` and `readiness` is `ready` | `{employee_name}` is ready for day one. |
| `activation` is `active` and `readiness` is `needs_attention` | `{employee_name}` is on an active plan. Day one needs attention. |

If `employee_name` is empty, use “This hire” in that sentence.

#### Next action

The next-action block shows a person and one action. The person is the prominent line. The action is the line under it.

| Hire read | Person | Action |
|---|---|---|
| `held` | `manager_name`, role Hiring manager | Confirm the role. |
| `review` | Alex Rivera, role HR coordinator | Review this record. No tasks were created. |
| `proposed` | Alex Rivera, role HR coordinator | Approve the held plan. Approval does not confirm missing evidence. |
| `active`, and the first stored reason is “Policy acknowledgment is not complete.” | Owner of the Policy acknowledgment task | Record the policy acknowledgment. |
| `active`, and the first remaining reason is “Equipment is not confirmed.” | Owner of the Equipment readiness task | Confirm a device for the start date. |
| `active`, and the first remaining reason is “No permitted device is available by the start date.” | Owner of the Equipment readiness task | That stored reason, unchanged. |
| `active`, and the first remaining reason is “The first-day meeting is not confirmed.” | Owner of the First-day meeting task | Confirm the meeting for the current start date. |
| `active` and `readiness` is `ready`, and any task has `execution_status` `pending` | No single owner | No readiness action. Still open: the names of those pending tasks. |
| `active` and `readiness` is `ready`, and every task is `complete` | No single owner | No further action is recorded. |

“First remaining reason” walks `readiness_reasons` from top to bottom and stops at the first reason in the table. Reasons the table does not list are shown in the blocker list with the words the case stored, and the next action uses the first listed reason that does match. Training and orientation are not a readiness blocker unless a stored reason says so. A pending orientation on a Ready case appears only in “Still open.”

The HR coordinator name is the existing workspace roster entry for Alex Rivera. It is used only for the `review` and `proposed` rows. Task owners and `manager_name` come from the hire read. Show the owner string the case stored. When that string is “Name, role”, the name is the prominent line and the role is the secondary line.

On a proposed plan, the next action is HR approval. The task row does not supply the next action.

#### Milestones

Four case stages, in this order: **Record**, **Role**, **Plan**, **Day one**. Each stage shows its business label and exactly one state word: **Complete**, **Current**, **Pending**, or **Blocked**. The state word is visible text. Color repeats it and is never the only signal.

| Stage | Complete | Current | Pending | Blocked |
|---|---|---|---|---|
| Record | A hire read exists. Label: Record received. | Not used. | No hire read. Label: No case yet. | Not used. |
| Role | `activation` is `proposed` or `active` and `role` is non-empty. Label: the stored role. | `activation` is `held` or `review`. Label for `held`: Role not recorded. Label for `review`: Waiting for HR review. | Not used once a hire exists. | Not used. |
| Plan | `activation` is `active`. If a decision has `rule_result` `approve_held_plan`, the label is “Active. HR approved the held plan.” Otherwise the label is “Active. Approval not required.” | `activation` is `proposed`. Label: “Proposed. Not active until HR approves it.” | `activation` is `held` or `review`. Label: Not created. | Not used. |
| Day one | `activation` is `active` and `readiness` is `ready`. Label: Ready. | `activation` is `active` and `readiness` is `needs_attention`. Label: Needs attention. | `activation` is `held`, `review`, or `proposed`. Label: Waiting until the plan is active. | Not used. A blocked task does not mark Day one as Blocked. |

Only one of Record, Role, Plan, and Day one is **Current**. The table produces that result: a held or review case currents Role; a proposed case currents Plan; an active case that needs attention currents Day one; an active Ready case has no Current stage.

**Task row.** Render it only when `tasks` has one or more items. When `tasks` is empty, the row says “No tasks were created.” and repeats the position reason: the role was not on the intake, or the role or location is waiting for HR review. Do not draw four empty task marks.

When tasks exist, show each task the case returned. The tasks are parallel. One task’s state does not paint the others.

For each task, show the task name, the stored owner, the execution word **Pending** or **Complete**, the readiness word **Confirmed**, **Unconfirmed**, or **Blocked**, the due date, and **Overdue** or **Escalated** when those flags are true. Absence of a flag is the word “No” on the same line, so the flag is not color alone.

The task’s state word:

| Condition | State word | Label with it |
|---|---|---|
| `activation` is `proposed` | Not active | Not active. The plan is not active until HR approves it. |
| `readiness` is `blocked` | Blocked | Blocked |
| This task matches the next-action row and is not blocked | Current | Current |
| `execution_status` is `complete` and `readiness` is `confirmed` | Complete | Complete |
| Any other stored task on an active plan | Pending | Pending |

**Not active** is a fifth visible label, paired with the pending color treatment, so a proposed plan cannot be read as work underway. A proposed plan’s tasks are not Current and are not Complete.

**Approval not required** is a Complete plan, not a missing step. Riley Chen’s supported intake uses that label. Jordan Lee’s case uses it only after a stored `approve_held_plan` decision, and then the label is the approved sentence instead.

**Revocation and other backward moves.** The task chip shows the task fields after the latest verified read. A task that remains `complete` stays **Complete** when another task becomes **Blocked** or **Unconfirmed**. The Plan stage stays **Complete** / Active. The timeline carries the revocation reading. The chip does not say “Revoked.” That word belongs to the timeline, and only when a stored statement posture is `revocation`. A denial uses the denial reading and the task’s resulting readiness.

#### Blockers

List every string in `readiness_reasons`. No reasons and `readiness` `ready`: “Nothing needs attention.” No reasons and the plan is not active: do not invent blockers; the position sentence already explains the wait.

Match a reason to a person by the task name it belongs to:

| Stored reason | Person |
|---|---|
| Policy acknowledgment is not complete. | Policy acknowledgment owner |
| Equipment is not confirmed. | Equipment readiness owner |
| No permitted device is available by the start date. | Equipment readiness owner |
| The first-day meeting is not confirmed. | First-day meeting owner |
| The role was not on the intake. | `manager_name` |
| This role or location is not supported and is waiting for HR review. | Alex Rivera, HR coordinator |
| Any other stored string | Show the string. Person: “Owner not named on this reason.” |

Parallel reasons stay on the list together. The next-action block still names only the first matching action.

#### Process steps

Approved on 2026-12-08. This section is presentational. It reads the hire already on screen. It does not add a task, a field, an endpoint, or a model call.

**Placement.** After the milestone tracker and before Tasks. The tracker, its labels, the current type scale, and the current spacing stay as they are. Process steps use the same compact row as Tasks: a step name, the responsible party on a secondary line, and one status word. The heading is “Process steps”, 18px semibold, sentence case. Tasks keeps its own heading. The four onboarding tasks are never rows in this list.

**What one row shows.** The step name, the party, and exactly one of **Completed**, **Awaiting action**, **Waiting on prerequisite**, or **Not required**. The status word is visible text. Color repeats it. At most one row is Awaiting action. That row is the prominent one: semibold step name and the action color on the status. It stays smaller than the next-action heading. The other rows stay regular weight. Completed uses the success color on the status word only. Waiting on prerequisite and Not required use the muted color. No row gets a filled background.

**What a row does not say.** It does not say a notification was sent, that someone was asked, or that a prerequisite task was created. “Waiting on prerequisite” is only the status of a later handoff. The stored sentence “Ask {manager_name} to confirm the role.” stays out of this list. Due dates, readiness, overdue, and escalation stay on Tasks.

**Where the party comes from.** Use a recorded actor when the case has one. Map `actor_id` through the workspace roster to a name and role. The public `events` list has no `actor_id`; do not read the sender from it. Use `versions` and `decisions`.

| Step | Party |
|---|---|
| Employee intake | The `actor_id` on the version whose `route` is `intake` and whose `rule_result` is `active_plan`, `held_for_missing_role`, or `hr_review_unsupported`. If that version has no actor, show “HR coordinator” and no personal name. |
| Role confirmation, while Awaiting action or Not required | `manager_name`, role Hiring manager. If `manager_name` is empty, show “Hiring manager” and no personal name. |
| Role confirmation, when Completed | The `actor_id` on the version whose `rule_result` is `proposed_plan`. If that version is missing, use `manager_name`. |
| Approve onboarding plan, when Completed | The `actor_id` on the decision whose `rule_result` is `approve_held_plan`. |
| Approve onboarding plan or Review employee record, when not Completed | Alex Rivera, HR coordinator, the roster entry for that role. The case has not recorded an approver yet. Do not write a decision. |
| Plan activation | The word “Automated”. No person. |

**Step name.** The third step is “Review employee record” when `activation` is `review`. Otherwise it is “Approve onboarding plan”. The other names are fixed: “Employee intake”, “Role confirmation”, “Plan activation”.

**Status.** Apply the first matching row in each table.

Employee intake, once a hire is loaded: **Completed**.

Role confirmation:

| Hire read | Status |
|---|---|
| `activation` is `held` | Awaiting action |
| A version has `rule_result` `proposed_plan`, or `activation` is `active` and a decision has `rule_result` `approve_held_plan` | Completed |
| `activation` is `review`, or the intake version’s `rule_result` is `hr_review_unsupported` | Not required |
| `activation` is `active` and no decision has `rule_result` `approve_held_plan` | Not required |

Approve onboarding plan, or Review employee record when `activation` is `review`:

| Hire read | Status |
|---|---|
| `activation` is `held` | Waiting on prerequisite |
| `activation` is `proposed` or `review` | Awaiting action |
| A decision has `rule_result` `approve_held_plan` | Completed |
| `activation` is `active` and no decision has that `rule_result` | Not required |

Plan activation:

| Hire read | Status |
|---|---|
| `activation` is `active` | Completed |
| `activation` is `held`, `proposed`, or `review` | Waiting on prerequisite |

Plan activation is never Awaiting action and never Not required.

**Empty and in-flight.** With no hire read, do not render the four rows. During **running**, and when the outcome is uncertain, the list stays on the last verified hire, under the same “Last verified case” heading as the rest of the band.

**Jordan Lee, held.** Intake is Completed. Role confirmation is Awaiting action for Sam Ortiz, Hiring manager, and that row is the prominent one. Approve onboarding plan is Waiting on prerequisite for Alex Rivera. Plan activation is Waiting on prerequisite and Automated. Tasks says no tasks were created.

**Jordan Lee, after the role reply that proposes the plan.** Role confirmation is Completed for the actor on the `proposed_plan` version. Approve onboarding plan is Awaiting action for Alex Rivera, and that row is the prominent one. Plan activation is Waiting on prerequisite. Any tasks the case returned stay under Tasks.

**Jordan Lee, after `approve_held_plan`.** Role confirmation stays Completed. Approve onboarding plan is Completed for the actor on that decision. Plan activation is Completed and Automated. No process row is Awaiting action. The stored readiness reasons remain. The next human work is the onboarding task named in the next-action heading.

**Riley Chen, complete supported intake.** Intake is Completed for the intake actor. Role confirmation is Not required and names Morgan Hale, Hiring manager. Approve onboarding plan is Not required and names Alex Rivera, HR coordinator. Plan activation is Completed and Automated. No process row is Awaiting action. The policy acknowledgment stays the next-action heading and a Tasks row.

**Unsupported role, `activation` `review`.** Role confirmation is Not required. The third step reads “Review employee record”, not “Approve onboarding plan”, and it is Awaiting action for Alex Rivera. Plan activation is Waiting on prerequisite. No tasks were created, and the list does not say a plan is waiting for approval.

#### Activity timeline

Replace the current Activity list of raw message kinds and actor ids. One row per `event_id`. Build rows from `versions` and `decisions`, which carry `occurred_at`. Attach every `messages` item with the same `event_id`, in stored order. A message that is a plain string attaches to the version whose `route` is `intake`.

Sort rows by `occurred_at` ascending. If a hire `events` item has no version and no decision, append it after the dated rows, show its public `state` and `failure` when present, and say the case read did not include a time. Do not invent a timestamp.

Each row shows, in this order:

1. The time stored on the version or decision.
2. The person’s name from the workspace roster when `actor_id` matches, otherwise the stored id.
3. **How this step was handled**, one of the three labels below.
4. **What the assistant read**, when that label is assistant reading. Omit this part on the other two labels.
5. **What the case recorded**, from `rule_result` and the attached messages.
6. The message bodies, citations, and deadlines the case stored for that event.

**How this step was handled**

| Stored fields | Label |
|---|---|
| `proposal` is null, and `route` is `intake` or `plan` | Rules only. No assistant reading. |
| `route` is `policy_router` | Rules only. No assistant reading. |
| `route` is `reply_reader` and `proposal` is null | Rules only. No assistant reading was applied. |
| `route` is `reply_reader` and `proposal` is an object | Assistant reading. The case then applied its rules. |
| `route` is `policy_answerer` | Assistant reading, then checked against the policy pack. |
| `decision_type` is `approve_held_plan` or `escalation_disposition` | HR decision. |

A row with an HR `decision_type` uses the HR label even if another field is present. Do not call that row an assistant reading.

**What the assistant read** uses only these stored proposal fields, in words:

| Stored field | Words on the row |
|---|---|
| `claimed_fact` non-empty string | Reading: {that string} |
| `uncertainty` true | The reading was marked uncertain. |
| `uncertainty` false | The reading was not marked uncertain. |
| `date_candidates` non-empty | Dates in the reading: {the dates} |
| statement `device` `assigned_laptop` | Assigned laptop |
| statement `device` `permitted_loaner` | Permitted loaner |
| statement `device` `unspecified` | Device not specified |
| statement `posture` `explicit_commitment` | Commitment |
| statement `posture` `possibility` | Possibility |
| statement `posture` `delivery_estimate` | Delivery estimate |
| statement `posture` `denial` | Denial |
| statement `posture` `revocation` | Revocation |
| statement `ready_date` | Ready date {the date} |
| statement `excerpt` | Words used: {the excerpt} |
| policy `rule_result` `published` | The published citation on the stored policy message |
| policy `rule_result` `manual_review` or `outside_the_pack` | The reading was not published. |

Omit a line when the field is absent or empty. Do not render the proposal object as JSON. Do not turn a reading into a confirmation. The words Commitment, Possibility, Delivery estimate, Denial, and Revocation describe the reading. Confirmation is only the recorded result.

**What the case recorded**

| `rule_result` | Sentence |
|---|---|
| `active_plan` | The plan is active. This case did not require an approval hold. |
| `held_for_missing_role` | The role was not on the intake. No tasks were created. |
| `hr_review_unsupported` | This role or location is waiting for HR review. No tasks were created. |
| `proposed_plan` | A plan was proposed. It is not active until HR approves it. |
| `approve_held_plan` | HR approved the held plan. The plan is active. Approval does not confirm missing evidence. |
| `escalation_disposition` | HR recorded an escalation decision. Missing evidence stays missing. |
| `follow_up` | A follow-up was sent. The task was not confirmed. |
| `confirmed` | The case confirmed this fact. |
| `escalated` | The issue was escalated to HR. |
| `contextual_denial` | No permitted device is available by the start date. |
| `unchanged_reply` | This reply was already recorded. No additional work was added. |
| `published` | A policy answer was published from the approved passage. |
| `manual_review` | No policy conclusion was published. |
| `outside_the_pack` | Outside the pack. Routed to HR. No policy answer was published. |
| `sender_cannot_establish_equipment` | This person cannot confirm equipment. The message was kept. |
| `role_follow_up` | The case asked the manager to confirm the role. |
| `start_date_change` | The start date was updated. Completed work stays complete. |
| `task_acknowledge` | The policy acknowledgment was recorded. |
| `task_confirm` | The meeting was confirmed for the current start. |
| `task_held` | The meeting was recorded as held. |
| `task_assigned` | Orientation was assigned. |
| `task_complete` | The task was recorded complete. |
| `task_update_retained` | The update was kept. It did not change the task. |
| Any other stored value | The case recorded “{the stored value}”. |

Message text stored on the event is shown under the recorded sentence, including the follow-up that cites P2 and the meeting sentence “Confirm the first-day meeting for {date}.” A citation already on the message is shown as “Citation {id}” plus the stored passage. A deadline on the message is shown as “Reply by {deadline}.”

Policy and Decisions tabs may continue to show their current detail. Activity is the place that separates the reading from the recorded result.

#### Out of scope

- A new Take action control, or a change to the event types, the validation messages, Run, retry identity, or the four page states. Which hire the hire-id field names is specified under Action target.
- A new endpoint, a new hire field, the equipment ledger on the hire read, or another model call.
- A hire list, a progress percent, an approve button in the band, or a chat transcript.
- Provider names, raw model output, and secrets.

### 3. Visual direction

- **Reference.** The live workspace tokens in `workspace/styles.css`, and the hierarchy already approved in `project-context/1.define/ux.md` under “Approved workspace redesign.”
- **What to borrow.** The light panel, the existing success, attention, and error pairs, and a single column of case information above the tabs. The next-action person is the largest text in the band. Milestones and tasks are a compact row that wraps. Timeline rows are stacked, with the assistant reading and the recorded result in separate blocks on the same row.
- **What not to copy.** A metric dashboard, a single advancing progress bar, icon-only status, raw field names (`activation`, `rule_result`, `actor_id`, `posture`), and a chat bubble for the model.

**Proposed versus active.** A proposed plan uses the attention pair and the sentences “Proposed” and “Not active until HR approves it.” An active plan uses the success pair and the word “Active,” plus either “Approval not required” or “HR approved the held plan.” Task chips on a proposed plan use “Not active” and are not filled as Complete.

**State colors.** Text always includes the state word.

| State word | Text | Background |
|---|---|---|
| Complete, Ready, Confirmed, Active, Approval not required | `#21644F` | `#EAF7F0` |
| Current | `#2858C7` | `#EEF3FF` |
| Pending, Not created, Waiting until the plan is active | `#17263C` | `#FFFFFF` with a `#DCE3ED` border |
| Needs attention, Proposed, Not active, Unconfirmed | `#885009` | `#FFF7E8` |
| Blocked | `#A12A36` | `#FFF0F2` |

Not active uses the attention pair so it stays distinct from Current and from Complete. Pending uses the neutral border so it stays distinct from Blocked and from Needs attention.

### 4. System references

- **Canonical source.** `create`, extended only with the values already in `workspace/styles.css`.
- **What is required.** The state word is present. Contrast for the pairs above meets WCAG 2.2 AA for the 14px text: 4.5:1 against the stated background. Focus stays the existing 3px action outline. The band is a region labeled “Case position.” The next action is a heading. Milestone stages are a list. The timeline is a list. No control in the band submits an event.
- **Token mapping.** Reuse `--success`, `--success-bg`, `--attention`, `--attention-bg`, `--error`, `--error-bg`, `--action`, `--selected`, `--text`, `--panel`, and `--line`. Add no one-off hex on a single element beyond those roles.
- **Type.** The next-action name is 16px/650. Position, milestone labels, and timeline body stay 14px/400. State words may be 12px/650 if the contrast pair still meets AA.
- **Spacing.** Use the existing 4, 8, 12, 16, 20, 24, 32 scale. Separate the assistant block from the recorded-result block by 8px inside the row and 16px between rows.
- **Components this increment may add.** Case position region, milestone list, task chip, blocker list, timeline row with two stacked parts (reading and recorded result). No new button variant.

### 5. State matrix

The page state remains idle, running, done, or error, as in `project-context/1.define/ux.md`. The band is content inside those states.

| State | Screen / route | What the user sees | Next useful action |
|---|---|---|---|
| Loading | Same page. Page state **running**. | The status line still says an event is processing. The band is titled Last verified case and shows the previous hire, or the empty sentence when no hire has been read. | Wait. The band does not advance from the in-flight event. |
| Empty | Case panel, no hire read. | “No case loaded. Start an intake to create a fictional case.” Record is Pending. No task chips, no Process steps, no Ready, no assistant reading. | Choose a scenario and Run. |
| Populated | Case panel, page state **done**, hire read present. | Position, next action, milestones, Process steps, tasks, blockers, and, on Activity, the timeline. | Read who acts next. Submit the next event from Take action when ready. |
| Validation | Take action, page state **idle**. | Unchanged. The band does not move. | Correct the named field. |
| Error | Page state **error**, confirmed non-commit. | The existing error says no new verified fact was written. The band stays on the last verified hire. | Retry or change the event under the existing rules. |
| Error, uncertain | Page state **error**. | The existing banner says the outcome is unknown. The band is titled Last verified case. | Retry the same event. |
| Permission | Take action and the timeline. | A refused reply that the server committed is a timeline row whose recorded sentence is the stored rule, including “This person cannot confirm equipment.” The band does not gain an approve control. | Choose the simulated role that matches the action, then Run. |

Agent and case states, mapped onto the band:

| Stored case | What the operator must be able to tell |
|---|---|
| `activation` `proposed` | The plan is proposed and not active. Tasks are labeled Not active. The next person is the HR coordinator. |
| `activation` `active` without `approve_held_plan` | The plan is active and approval was not required. |
| `activation` `active` with `approve_held_plan` | HR approved the held plan. That row is an HR decision, not an assistant reading. |
| Task `readiness` `blocked` | That task is Blocked in text and color. Sibling tasks keep their own state. |
| Proposal posture `revocation` | The timeline says Revocation under the assistant reading, and the recorded result is the stored rule. The equipment chip shows the task’s current readiness. |
| Proposal posture `possibility` or `delivery_estimate` with rule `follow_up` | The reading and the follow-up are both visible. The equipment chip stays Unconfirmed. |
| Rule `confirmed` | The recorded result says the case confirmed the fact. The reading sits above that sentence and is not itself the confirmation. |
| `readiness` `ready` with a task still `pending` | Day one is Ready. The pending task is listed as still open and is not described as blocking Ready. |

Waiting for a person is a **done** hire with a next action, not a new page state. There is still no cancel control and no partial model fact.

### 6. Responsive behavior

**Requirement.** The viewports in `project-context/1.define/ux.md`:

- **1280×800**, primary.
- **1024×768**, narrowest width for this workspace.

At both widths the position sentence, the next-action person, every milestone state word, every task name and state word, the blocker list, and the page-status line stay on the page without opening a tab. Task chips wrap to additional lines. They are not dropped. Timeline rows stack the reading above the recorded result. Take action remains on the page. Below 960px the existing one-column workspace stacks Case above Take action, and the band stays at the top of Case.

### 7. Acceptance criteria

Each row is observable on the rendered page after the named events, using the hire read the page already shows. Passing a row does not add a backend field.

| ID | Criterion | Story | How it is observed |
|----|-----------|-------|--------------------|
| UX-101 | With no hire read, the band is visible above the tabs and says no case is loaded. It shows no Ready label, no four task chips, and no assistant reading. | US-001 | Open the workspace before any intake. |
| UX-102 | After a done result, position, next action, milestones, and blockers are readable without selecting Tasks, Activity, Policy, or Decisions. | US-006 | Complete any intake and answer those four items before changing tabs. |
| UX-103 | Riley Chen’s complete supported intake shows Record received, role Customer Support Representative, Plan “Active. Approval not required.”, and Day one “Needs attention.” The next person is Riley Chen and the action is to record the policy acknowledgment. | US-001 | Run Riley Chen, complete supported intake. Read the band. |
| UX-104 | That same Riley case shows four tasks. Policy acknowledgment is Current. Equipment, the meeting, and orientation are Pending and Unconfirmed. The blocker list includes the stored policy, equipment, and meeting reasons with their stored owners. Orientation is not called a readiness blocker. | US-001, US-006 | Read the task row and the blocker list on the Riley intake result. |
| UX-105 | Riley’s Activity has one intake row labeled “Rules only. No assistant reading.” The recorded sentence says the plan is active and approval was not required. | US-001 | Open Activity after UX-103. |
| UX-106 | Jordan Lee’s held intake shows “waiting for a role” and “No tasks were created.” The next person is Sam Ortiz. Plan is Pending and “Not created.” Day one is Pending. There is no four-step empty tracker. | US-001 | Run Jordan Lee, held intake. |
| UX-107 | After Sam Ortiz’s reply “We hired a CSR,” the plan stage says “Proposed. Not active until HR approves it.” Task chips say Not active. The next person is Alex Rivera. The role reply’s timeline row says rules only, and the recorded sentence says the plan is not active until HR approves it. | US-002 | Send that reply as Sam Ortiz on the held Jordan case. Compare the plan stage with Riley’s active plan. |
| UX-108 | After Alex Rivera approves the held plan, Plan is Active and says HR approved the held plan. The approval row is labeled HR decision. It is not labeled as an assistant reading. Approval does not clear the readiness reasons. | US-002 | Record the HR decision on the proposed Jordan plan. Read the band and Activity. |
| UX-109 | An uncertain equipment reply on an active plan shows an assistant reading and a separate recorded result. The reading shows the stored dates and Possibility or Delivery estimate. The recorded result says a follow-up was sent and the task was not confirmed. The equipment chip stays Unconfirmed. The other three tasks keep the state they had before the reply. | US-003 | On active Riley, send Taylor Brooks’s “The laptop slips to March 19. A spare might be free on start day.” On active Jordan, send “The assigned laptop won’t arrive until Thursday, but a loaner may be available Monday.” Read the timeline and the four chips. |
| UX-110 | A commitment the case confirms shows the reading, including Commitment, above a recorded result that says the case confirmed the fact. The equipment chip says Confirmed. Day one stays Needs attention while any stored reason remains. The other tasks are unchanged by that reply. | US-003 | After the follow-up, send Taylor’s “A loaner will be ready on March 16.” for Riley, or “Yes. A loaner will be ready on Monday, March 2.” for Jordan. |
| UX-111 | A later revocation shows posture Revocation in the assistant reading and the stored rule in the recorded result. The equipment chip matches the task readiness after that event, Blocked or Unconfirmed. A task that was already Complete stays Complete. Plan stays Active. The band shows no percent and does not return the case to “no tasks.” | US-003 | After a confirmed loaner, send “The loaner commitment is revoked.” as Taylor Brooks. Compare policy or another completed task with equipment. |
| UX-112 | “No loaner.” on Riley’s active case, when the case blocks equipment, shows Denial in the reading when that posture was stored, the recorded sentence “No permitted device is available by the start date.”, and an equipment chip whose word is Blocked in the error colors. Sibling tasks do not become Blocked. | US-003 | Send Taylor Brooks’s “No loaner.” on the active Riley case that has no confirmed device. |
| UX-113 | State words Complete, Current, Pending, Blocked, and Not active are visible text. Hiding color leaves the next person, the action, and those words understandable. | US-006 | Read the Riley intake band and the Jordan proposed band in grayscale or with color ignored. |
| UX-114 | The band and the timeline do not show the field names `activation`, `rule_result`, `actor_id`, `posture`, `route`, or `proposal` as labels. Actor ids that have a roster name are shown as that name. | US-006 | Read the band and one assistant row after UX-109. |
| UX-115 | During **running**, and after an uncertain error, the band is titled Last verified case and matches the hire from before that run. | US-007 | Start a second event on a loaded case and read the band before the new result. Repeat after a dropped response. |
| UX-116 | When `readiness` is `ready` and a meeting or orientation task is still `pending`, Day one says Ready and the next-action block says there is no readiness action and names the still-open tasks. | US-006 | Use the positive-readiness setup from Appendix A: policy complete, equipment confirmed, meeting confirmed, orientation assigned. Leave meeting or orientation execution pending if the case does. |
| UX-117 | After an accepted start-date change, a completed policy task stays Complete, the meeting chip shows Unconfirmed when the case cleared it, and Activity shows the stored sentence asking to confirm the first-day meeting for the new date. | US-002, US-006 | On Jordan’s active case, after policy is complete, change the start date to 2026-03-09 and read the chips and Activity. |
| UX-118 | With no hire read, Process steps is absent. The page does not show four handoff rows. | US-001 | Open the workspace before any intake. |
| UX-119 | Riley Chen’s complete supported intake lists Employee intake Completed for the intake actor, Role confirmation Not required for Morgan Hale, Approve onboarding plan Not required for Alex Rivera, and Plan activation Completed and Automated. No process row is Awaiting action. The next-action heading is still the policy acknowledgment. Policy, equipment, the meeting, and orientation appear under Tasks and not under Process steps. | US-001 | Run Riley Chen, complete supported intake. Read Process steps, then Tasks. |
| UX-120 | Jordan Lee’s held intake lists Employee intake Completed, Role confirmation Awaiting action for Sam Ortiz, Approve onboarding plan Waiting on prerequisite for Alex Rivera, and Plan activation Waiting on prerequisite and Automated. The Sam Ortiz row is the prominent process row. Tasks says no tasks were created. The list does not say Sam was notified or that a prerequisite task exists. | US-001 | Run Jordan Lee, held intake. Read Process steps, then Tasks. |
| UX-121 | After Sam Ortiz’s reply “We hired a CSR,” Role confirmation is Completed for the actor on the `proposed_plan` version, Approve onboarding plan is Awaiting action for Alex Rivera and is the prominent row, and Plan activation is Waiting on prerequisite. The onboarding tasks stay under Tasks. | US-002 | Send that reply as Sam Ortiz on the held Jordan case. |
| UX-122 | After the held plan is approved, Approve onboarding plan is Completed for the actor on the `approve_held_plan` decision, Plan activation is Completed and Automated, and no process row is Awaiting action. The readiness reasons are still listed. | US-002 | Record the HR decision on the proposed Jordan plan. Read Process steps and the blocker list. |
| UX-123 | An unsupported role shows “Review employee record” as Awaiting action for Alex Rivera. It does not show “Approve onboarding plan”. Role confirmation is Not required. Plan activation is Waiting on prerequisite. No tasks were created. | US-001 | Run an intake whose role or location the case holds for HR review. |
| UX-124 | The words Completed, Awaiting action, Waiting on prerequisite, and Not required are visible text. Hiding color still shows which row is the outstanding human handoff. The list does not use `activation`, `rule_result`, or `actor_id` as labels. During **running**, the four rows match the last verified hire. | US-006, US-007 | Read the Jordan held list in grayscale. Start another event and read the list before the new result. |
| UX-125 | After Jordan Lee’s case is on screen, the hire-id field shows Jordan’s id unless the operator had typed a different id that was not Riley Chen’s. Retry of the prior intake still uses the original intake event id. | US-001 | Run Riley Chen, complete supported intake, then Jordan Lee, held intake, without editing the hire-id field. Read the field against the case on screen. Repeat after typing a hire id that is not Riley’s before Jordan’s case appears; that typed id stays. Retry the prior intake and read its event id. |

### 8. Prototype (when the surface is new)

- **Hardest screen and why.** Jordan Lee after HR approval, an uncertain equipment reply, a later revocation, and at least one other task already Complete. The reader has to see a proposed-versus-active history, an assistant reading that did not confirm equipment, a revocation that does not rewind the completed task, and a next action that matches the stored reason.
- **Path.** Not written. `project-context/1.define/prototypes/` has no file from this action.
- **Why it was not written.** The operator directed this action to update only the UX document and not to implement the workspace.

## Assumptions and approval

**Approval status**: `approved`

- The operator approved the Case position band, milestone tracker, next-action summary, blocker list, and chronological Activity timeline on 2026-12-08, including the additional priorities in that approval. This file records that approval.
- `project-context/1.define/ux.md` stays the submission and page-state contract. Where it says a timeline is out of scope, this approved increment is the later exception, limited to Activity and the Case position band.
- The HR coordinator shown for review and approval is Alex Rivera because that is the existing simulator roster. The hire read does not contain a separate next-owner field.
- Training blocks Day one only when a stored readiness reason says so. The current hire read’s reason list does not include an orientation sentence. A pending orientation on a Ready case is “still open,” not a blocker.
- “Revoked” is a reading posture, not a task state word. The chip uses Blocked or Unconfirmed from the task.
- The operator named this path, `project-context/2.build/ux.md`, as the document to update. `project-context/1.define/ux.md` was not edited.
- The operator approved the Process steps increment on 2026-12-08. The outstanding human handoff is the one Awaiting action row. Riley’s skipped role confirmation and skipped approval stay Not required. Jordan’s held case shows Sam Ortiz as the current handoff and HR approval as the later one. An unsupported role says “Review employee record”. The list does not claim a notification was sent or that a prerequisite task exists.
- The operator confirmed on 2026-12-08 that the Take action hire-id field must not stay on a previous employee when a different employee’s case is displayed, and that an intentional retry and an explicit typed hire id stay as the operator left them. Approval status stays `approved`. The band is unchanged.

## Sources

- Operator approval, 2026-12-08, of the Case position proposal: band, milestones, next action, blockers, timeline, and the priorities listed in that approval.
- Operator approval, 2026-12-08, of the Process steps proposal, including a prominent outstanding handoff, separation from onboarding tasks, parties taken from recorded actors where the hire has them, and the review label “Review employee record”.
- Operator instruction, 2026-12-08, confirming the action-target correction: the hire-id field must not silently remain on a previous employee when a different employee’s case is displayed. Intentional retries and explicit manual case selection stay.
- `project-context/2.build/frontend.md`, Case position increment note: after Jordan Lee’s intake the hire-id field stayed on Riley Chen’s id until it was edited by hand.
- `workspace/src/main.js`, read only: after a successful intake the hire-id field is filled only when it is empty, and changing event type fills that field only when it is empty.
- `project-context/1.define/ux.md`. Submission rules, page states, Results priority, and the approved workspace redesign tokens.
- `project-context/1.define/prd.md`. §2 steps 2–8, the Jordan Lee worked example, §6 summary questions, Appendix A Riley and Jordan dates and equipment sequences.
- `project-context/1.define/user-stories/US-001.md`, `US-002.md`, `US-003.md`, `US-006.md`, `US-007.md`.
- Hire read assembled in `onboarding/store.py` `load_hire` and `onboarding/router.py` `read_hire`, including `case_summary`.
- Reason strings in `onboarding/rules.py` and `onboarding/equipment.py`.
- Route and proposal shapes in `onboarding/rules.py`, `onboarding/plan.py`, `onboarding/equipment.py`, and `onboarding/policy.py`.
- Live workspace: `workspace/index.html`, `workspace/src/main.js`, `workspace/styles.css`.
- `aamad.config.yml`. `project.mode: greenfield`. `ui.design_system_mode` unset, resolved to `create`.

## Open Questions

- `@frontend.eng` loads `project-context/1.define/ux.md` as its declared UX input. This approved increment lives at `project-context/2.build/ux.md` because the operator named that path. A one-line pointer in the Define UX document would make the handoff visible to that persona. This action did not add that pointer.
- Public `events` omit `occurred_at`. Dated order comes from `versions` and `decisions`. An event with neither stays undated at the end of the timeline. Exposing the stored event time would be a read-model change and is not part of this increment.
- The equipment ledger is not on the hire read. The timeline can show a revocation reading and the task chip can show the resulting readiness. The chip cannot show which device is currently reserved.
- Public `events` still omit `actor_id`. Process steps take the intake, role-reply, and approval actors from `versions` and `decisions`. A missing actor is shown as the role only, or as the stored `manager_name` for role confirmation. This increment does not add the actor to the public event list.

## Audit

- **Persona ID:** ux-designer
- **Action:** design-ux
- **Timestamp:** 2026-12-08T10:40:00-08:00
- **Resolved project.mode:** greenfield (`aamad.config.yml`)
- **Resolved ui.design_system_mode:** create (unset in config; greenfield default). This increment reuses the implemented workspace tokens.
- **Resolved runtime:** not used. `AAMAD_TARGET_RUNTIME` was not read as an override. `aamad.config.yml` `runtime.target` is `crewai`. This action does not scaffold the runtime.
- **Tool use:** Read the UX persona, product-design skill, template, accessibility notes, `aamad.config.yml`, `project-context/1.define/ux.md`, the hire read and reason/proposal sources, and the workspace markup and tokens. Wrote only this file. No application source, no prototype, and no commit.
- **Model:** Grok 4.7, IDE session. Temperature and max_tokens are not parameters of this persona action.
- **Prompt trace:** Omitted. This action records an operator-approved design from local artifacts. It does not call the product model and it does not embed secrets.
- **Outcome:** Wrote `project-context/2.build/ux.md`. Approval status is `approved`.

- **Persona ID:** ux-designer
- **Action:** design-ux
- **Timestamp:** 2026-12-08T13:15:00-08:00
- **Resolved project.mode:** greenfield (`aamad.config.yml`)
- **Resolved ui.design_system_mode:** create (unset in config; greenfield default). This increment reuses the implemented workspace tokens.
- **Resolved runtime:** not used. `AAMAD_TARGET_RUNTIME` was not read as an override. `aamad.config.yml` `runtime.target` is `crewai`. This action does not scaffold the runtime.
- **Tool use:** Read the UX persona, the product-design reference, this file, the hire read, and the intake, role-reply, and approval writers. Updated only this file. No application source and no commit.
- **Model:** Grok 4.7, IDE session. Temperature and max_tokens are not parameters of this persona action.
- **Prompt trace:** Omitted. This action records an operator-approved design from local artifacts. It does not call the product model and it does not embed secrets.
- **Outcome:** Added the approved Process steps increment, including state mappings and acceptance criteria UX-118 through UX-124. Approval status remains `approved`.

- **Persona ID:** ux-designer
- **Action:** design-ux
- **Timestamp:** 2026-12-08T13:40:00-08:00
- **Resolved project.mode:** greenfield (`aamad.config.yml`)
- **Resolved ui.design_system_mode:** create (unset in config; greenfield default). This increment reuses the implemented workspace tokens.
- **Resolved runtime:** not used. `AAMAD_TARGET_RUNTIME` was not read as an override. `aamad.config.yml` `runtime.target` is `crewai`. This action does not scaffold the runtime.
- **Tool use:** Read the product-design skill and reference, `aamad.config.yml`, `project-context/1.define/ux.md`, this file, the Case position note in `project-context/2.build/frontend.md`, and the hire-id assignments in `workspace/src/main.js`. Wrote only this file. Did not edit application source and did not commit.
- **Model:** Grok 4.7, IDE session. Temperature and max_tokens are not parameters of this persona action.
- **Prompt trace:** Omitted. This action records an operator-confirmed behavior from local artifacts. It does not call the product model and it does not embed secrets.
- **Outcome:** Confirmed the hire-id action target and added the Action target subsection and acceptance criterion UX-125. Approval status remains `approved`. Process steps, milestones, and the timeline were not changed.
