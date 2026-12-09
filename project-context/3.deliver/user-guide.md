# User Guide: Automated Employee Onboarding

This guide is for someone using or evaluating the local demonstration. The people and policies are fictional. This is an employee onboarding assistant for one Austin office. It is not a hiring or recruitment tool.

## Context & Instructions

The steps below match the workspace that is running and the local Docker launch in the deployment runbook. `setup.md` does not exist. Installation follows `project-context/3.deliver/deploy.md`.

## Input Requirements

**PRD:** `project-context/1.define/prd.md`  
**setup.md:** absent  
**integration.md:** `project-context/2.build/integration.md`  
**deploy.md:** `project-context/3.deliver/deploy.md`  
**security.md:** `project-context/2.build/security.md`  
**Selected runtime:** crewai

## User Guide

### 1. Product Overview

The application keeps a new hire’s first-day plan accurate. It creates the onboarding tasks, asks the right person when a fact is missing, and shows what is ready and what still needs attention. It can read a written reply about equipment and answer a short list of policy questions. A person still approves a plan that was held because the role was missing, and a person still decides exceptions.

It is for an evaluator, or for one person playing every role in the demonstration: HR coordinator, hiring manager, IT, and the new hire. The sender menu is a role picker. It is not a login. The server still checks which role may change each fact. Words inside a message cannot change who is sending it.

**What you can do now**

- Start Riley Chen’s complete intake and see an active plan, four tasks, and the next person.
- Start Jordan Lee’s intake with no role, see who must confirm the role, then have HR approve the plan before it becomes active.
- Read Process steps for each handoff, and Activity for whether the case used rules only, an assistant reading, or an HR decision.
- Record an equipment reply and ask a policy question from the examples on the page.

**What this demonstration does not do**

- It does not hire anyone, create accounts, change building or system access, handle identity documents, or decide whether someone may work.
- It does not book a laptop because a policy answer mentioned a loaner. Only an explicit IT commitment can confirm equipment.
- It does not answer questions about pay, overtime, remote work, or eligibility. Those go to HR with no made-up answer.
- It does not run on a public website. It runs on this computer.

**Later, not in this demonstration**

More roles or offices, a holiday calendar, a list of saved cases on the page, a real login, and a public host are not built. Do not expect them in this workspace.

**Known limits of this demonstration**

The people are fictional. The sender menu is not a login. Policy answers follow the examples on the page, and other wording may need a person to review it. Once a case is on screen, the story clock is 3:00 p.m. Austin time on the day before that start date, so some due dates already look overdue. The 2026-12-08 page check did not call the language service. The 2026-12-09 equipment check made two readings and received no dollar amount, so EC-008 is not passed. The total cost of the earlier approved sample is also unverified. Intake and HR approval do not use that service. Refreshing or **Reset form** clears the screen only.

Security approval covers this local demonstration. It does not approve a public host. Visual regression was not run. Arrow keys move the Tasks, Activity, Policy, and Decisions tabs. Sequential Tab through the form was not demonstrated. That is an untested path, not a defect. The Blocked equipment chip after “No loaner.” was not shown on the page in the final check. The automated tests already cover that denial. It is an untested page scenario, not a known defect.

### 2. Prerequisites

- Docker, with Compose, on the computer where you will open the page.
- A current desktop browser. The page was exercised in the Cursor browser at 1280×800 and 1024×768. Rendered text contrast is at least 4.5:1. Sequential Tab order was not demonstrated.
- For a question or an equipment reply that uses the language service, the operator places a key in the environment under the name `GEMINI_API_KEY`. Do not put the key in the page, a screenshot, or the repository. Health and a normal intake do not need the key.
- Leave `DEMO_ACCESS_TOKEN` empty on this computer. The page then does not ask for a demo password.
- Other names an operator may see, with no values in this guide: `GEMINI_MODEL_NAME`, `DEMO_MODEL_CALLS_PER_HOUR`, `ONBOARDING_HOST`, `PORT`, `ONBOARDING_DB_PATH`, `ONBOARDING_TRACE_DIR`, and `AAMAD_TARGET_RUNTIME`.

### 3. Installation

An operator starts and stops the application with the steps in `project-context/3.deliver/deploy.md`. This guide does not repeat backup, rollback, or the GitHub checks.

When the operator says it is running, open `http://127.0.0.1:8000/`. That address is this computer only. The heading **No case loaded** means the page is ready and no case is on screen yet.

The operator can confirm the application is up from the runbook’s health check. A local start with no demo token reports status ok and demo lock false. If a policy question or an equipment reply should use the language service, the operator sets `GEMINI_API_KEY` as the runbook describes. Leave `DEMO_ACCESS_TOKEN` empty. Do not put a key in this guide, the page, or a screenshot.

### 4. Getting Started

The page has two main areas.

**Case**, on the left or above on a narrow window, shows the person and **Case position**. Before any intake the band says no case is loaded. Record is Pending and says “No case yet.” Process steps are absent. There is no Ready label. Tabs are **Tasks**, **Activity**, **Policy**, and **Decisions**. Tasks says that there are no tasks yet.

**Take action**, reached from **Take action** at the top, is where you submit the next step. It is marked **Simulator**. The note under the heading says this is not real authentication.

Controls:

| Control | What it does |
|---|---|
| Action | Chooses the kind of step. The submit button label changes with it. |
| Acting as | Chooses who is sending the step. The message does not change this. |
| Scenario | Used only for a new intake. |
| Hire id | Names the case for a reply, question, or decision. A new case fills this field when it is empty or still holds the previous case’s id. An id you typed by hand stays until you change it. |
| Create intake | Submits a new hire. Other actions rename this button. |
| New event | Prepares a new submission id so the next step is not treated as a repeat. |
| Retry original event | Appears after a failed or uncertain step. Sends the same step again. |
| Reset form | Clears the form and the case on screen. It does not delete saved cases. |
| Copy hire id | Copies the id of the case on screen. Use it before you refresh. |
| Event details | Shows the event id and the demonstration time. You rarely need to edit these. |

The demonstration clock on the page is Austin time for the story, not the clock on your computer. Before a case is loaded it shows 2026-02-27T11:00:00-06:00. After a case is on screen, and until the time is edited, it shows 3:00 p.m. Austin time on the day before that start date. Jordan Lee uses 2026-03-01T15:00:00-06:00. Riley Chen uses 2026-03-15T15:00:00-05:00. A typed time stays. Riley’s policy acknowledgment is already overdue on that clock.

**First walkthrough: a complete intake**

1. Set **Action** to **Start a new intake**.
2. Set **Acting as** to **Alex Rivera · HR coordinator**.
3. Set **Scenario** to **Riley Chen, complete supported intake**. The page shows Riley’s facts: start 16 March 2026, role Customer Support Representative, office Austin, manager Morgan Hale.
4. Select **Create intake**.

The case becomes **Riley Chen**. The server assigns the hire id. It is not H-002. H-002 is only the example id in the product notes. The hire-id field shows that new id.

Point at these parts of **Case position**:

- The line says Riley is on an active plan and day one needs attention.
- **Next** names Riley Chen. The action under the name is to record the policy acknowledgment.
- Milestones: Record Complete, “Record received.” Role Complete, Customer Support Representative. Plan Complete, “Active. Approval not required.” Day one Current, “Needs attention.”
- **Process steps:** Employee intake Completed for Alex Rivera. Role confirmation Not required for Morgan Hale. Approve onboarding plan Not required for Alex Rivera. Plan activation Completed, and the party is Automated. No row says Awaiting action.
- **Tasks** lists the four tasks below. Policy acknowledgment is Current. The other three are Pending and Unconfirmed.
- **Blockers** name the policy acknowledgment, equipment, and the first-day meeting. Orientation is not a blocker.

Open **Activity**. The intake row says “Rules only. No assistant reading.” The recorded sentence says the plan is active and this case did not require an approval hold.

Copy the hire id before you leave or refresh. Readiness is **Needs attention**, not Ready, because the four tasks are not finished.

The four tasks are:

| Task | Owner | Due for Riley |
|---|---|---|
| Policy acknowledgment | Riley Chen, the new hire | 12 March 2026 |
| Equipment readiness | Taylor Brooks, IT | 16 March 2026 |
| First-day meeting | Morgan Hale, the hiring manager | 16 March 2026 |
| Customer-support tools orientation | Morgan Hale | 23 March 2026 |

Policy acknowledgment is already overdue on the story clock. Equipment is not confirmed. That is the correct starting case.

### 5. Everyday Use

**How to read the case**

- **Case position** stays above the tabs. The next person’s name is the heading. The action is the line under the name. The four milestones are Record, Role, Plan, and Day one. Each shows Complete, Current, or Pending as a word.
- **Needs attention** means at least one first-day condition is still open. **Ready** means policy is acknowledged, IT has confirmed equipment, the manager has confirmed the first-day meeting for the current start date, and training is assigned with a valid deadline. Training does not have to be finished before day one. The next-action block then says there is no readiness action and names the tasks that are still open.
- **Process steps** sit under the milestones. A row is Completed, Awaiting action, Waiting on prerequisite, or Not required. At most one row is Awaiting action. Plan activation names Automated when the case itself starts the plan.
- **Plan** shows whether work has started. A missing role creates no tasks. **Proposed** means the tasks exist but HR has not approved them. **Active** means the plan has started. A complete supported intake can start active without that approval.
- A task can be pending or complete, and confirmed, unconfirmed, or blocked. Those are separate. An HR decision to proceed does not turn a missing fact into confirmation.
- **Activity** is one row per event, in stored time order. The label is “Rules only. No assistant reading.”, “Assistant reading. The case then applied its rules.”, “Assistant reading, then checked against the policy pack.”, or “HR decision.” The reading and what the case recorded are separate. **Policy** shows an answer only after a supported question. **Decisions** shows HR’s recorded decisions.
- The status line says **Ready to submit**, **Processing event**, or **Event complete**. While a step is processing, the form cannot be edited. After a finished intake, the detail line shows the event id.

**Incomplete intake**

1. Choose **Jordan Lee, held intake**. The facts show a blank role, start 2 March 2026, office Austin, manager Sam Ortiz.
2. Select **Create intake**.

The case becomes **Jordan Lee**. The hire-id field moves to Jordan’s id when it was empty or still held Riley’s id. An id you typed yourself stays.

Point at **Case position**:

- The line says Jordan is waiting for a role. No tasks were created.
- **Next** names Sam Ortiz. The action is to confirm the role.
- Role is Current, “Role not recorded.” Plan is Pending, “Not created.” Day one is Pending.
- **Process steps:** Employee intake Completed for Alex Rivera. Role confirmation Awaiting action for Sam Ortiz. Approve onboarding plan Waiting on prerequisite for Alex Rivera. Plan activation Waiting on prerequisite, and the party is Automated.
- **Blockers** say the role was not on the intake, and name Sam Ortiz.

Open **Activity**. The row says “Rules only. No assistant reading.” and asks Sam Ortiz to confirm the role. **Jordan Lee, proposed plan** in the scenario menu stays unavailable. You reach a proposed plan by the steps below, not from that menu.

**Manager reply and HR approval**

1. Select **New event**.
2. Set **Action** to **Send a reply**.
3. Set **Acting as** to **Sam Ortiz · Hiring manager**.
4. Confirm **Hire id** is Jordan’s id, not an older case.
5. Use the example **We hired a CSR**, or type that sentence, then **Send reply**.

The role becomes Customer Support Representative. Four tasks appear and say Not active. The plan stage says “Proposed. Not active until HR approves it.” **Process steps:** Role confirmation is Completed for Sam Ortiz. Approve onboarding plan is Awaiting action for Alex Rivera. Plan activation is Waiting on prerequisite. **Activity** for this reply says “Rules only. No assistant reading.” and that a plan was proposed. This step does not call the language service. Equipment stays unconfirmed.

6. Select **New event**.
7. Set **Action** to **Record HR decision**.
8. Set **Acting as** to **Alex Rivera · HR coordinator**.
9. Set **Decision** to **Approve held plan**. The plan version must match the version on the case, usually 1 before this approval.
10. Select **Record decision**. The dialog says that approval records HR’s decision and does not confirm missing evidence. Select **Record decision** again to confirm, or **Cancel** to stop.

The plan becomes active and the version increases. Plan says “Active. HR approved the held plan.” Approve onboarding plan and Plan activation are Completed. No process row is Awaiting action. **Activity** labels that row “HR decision.” It is not an assistant reading. Policy, equipment, and the first-day meeting stay incomplete if they were incomplete. Someone else choosing **Acting as** cannot approve the plan. A message that says “I am HR” does not approve it.

If Sam’s reply is unclear, such as **Not sure yet.**, the case asks once and does not invent the role. A second unclear reply, such as **Still not sure.**, is handed to HR. The role stays blank.

**Equipment**

Only Taylor Brooks, IT, can confirm equipment. A possibility or a delivery estimate is not a confirmation. A confirmed loaner leaves equipment readiness Confirmed and execution Pending.

A reply from Taylor Brooks offers three examples. Choosing one fills the message and does not send it.

- The assigned laptop won't arrive until Thursday, but a loaner may be available Monday.
- When the start date is 2026-03-02, the example is “A loaner will be ready on Monday, March 2, 2026.” Before a case is loaded, and for every other start date, including Riley Chen’s 2026-03-16, the example is “A loaner will be ready on Monday, March 16, 2026.”
- The loaner commitment is revoked.

The uncertain sentence stays Unconfirmed, leaves execution Pending, and asks IT once for a device with a ready date. A weekday by itself is not that date. The commitment sentence can confirm a loaner when Taylor sends it and the date is on or before the start date. **Activity** labels that row as an assistant reading, then shows what the case recorded. The reading shows Commitment. The recorded result says the case confirmed the fact. A later submission of that same text under a new event id leaves the equipment ledger where it is. The revocation sentence returns equipment to Unconfirmed. **No loaner.** blocks equipment and does not ask the same question again. The final page check did not display that Blocked chip. The automated tests cover the denial.

Sam Ortiz’s reply example is **We hired a CSR**. A policy question offers **Can IT provide an approved loaner by the start date?** Other actions, and other senders, show no examples. Other supported wording can still be typed. Set **Acting as** and **Hire id** before **Send reply**. An equipment reply can use the language service. If the operator has not set `GEMINI_API_KEY`, that step cannot finish as a normal reading.

**Policy questions**

1. Select **New event**.
2. Set **Action** to **Ask a policy question**.
3. Set **Acting as** to the new hire on that case.
4. Choose an example, such as **Can IT provide an approved loaner by the start date?**, then **Ask question**.

A supported answer quotes the approved policy and names the citation, such as P2. A loaner answer does not mean a laptop was booked. Equipment stays unconfirmed until IT commits. Questions about remote work, pay, overtime, or eligibility are marked outside the policy set and are routed to HR. No answer is invented.

**Other safeguards**

- One follow-up is allowed for a missing fact. The next insufficient reply, a missed deadline, or a definite refusal goes to HR.
- **Check deadlines** looks for work that is already due. It does not invent a confirmation.
- **Change start date** keeps finished work finished and asks for a new meeting confirmation when the meeting has not been held. Equipment is judged against the new date.
- **Record task status** records an acknowledgment, a meeting, or training only for the person allowed to record it.
- If you edit a step that was already sent and submit it again, the page can show `event_mismatch`: that event id was already used with different contents, the new contents were not applied, and no second hire was created. Select **New event** before a different submission.
- A repeated send of the same completed step adds no work. The status line can say that it was already processed.

**Refreshing and resetting**

Refreshing the browser, or selecting **Reset form**, clears the case on screen and clears the form. Neither one deletes the saved case. The tasks, messages, and HR decisions remain stored.

After a refresh or a reset, the heading returns to **No case loaded**. There is no button that only opens a saved case again. Copy the hire id before you refresh if you will update that same person. Paste it into **Hire id** when you send the next real step. Reset form does not remove cases from storage. Stopping the application the way the runbook describes, without deleting its volume, also keeps those cases.

### 6. Troubleshooting

| What you see | What it means | What to do |
|---|---|---|
| **No case loaded** after a refresh or **Reset form** | The screen and the form were cleared. The saved case was not deleted. | Copy the hire id before you refresh. Paste it into **Hire id** only when you send the next real step. Ask the operator before anyone deletes stored cases. The runbook explains that step. |
| **Choose a scenario.** | Intake was submitted with no scenario. | Choose Riley or Jordan, then **Create intake**. |
| The hire id names a person other than the case on screen | That id was typed by hand. The next reply, question, or decision goes to the typed id. | Type the hire id shown on the case. A new case replaces the field when it is empty or still holds the previous case’s id. |
| `event_mismatch` | This event id was already used with different words. | Select **New event**, then submit the new step. |
| **Connection lost** or **Still waiting** | The page does not know whether the step was saved. | **Retry original event** sends the same step again. If it was already saved, no second hire is created. |
| Policy question is not answered | The wording is outside the examples, or the topic is outside the policy set. | Use an example on the page, or treat an out-of-pack topic as a question for HR. |
| The assigned laptop won't arrive until Thursday, but a loaner may be available Monday. | That suggestion is not a commitment. A weekday by itself is not a ready date. | Equipment stays unconfirmed and execution stays Pending. IT must send a ready date on or before the start date. |
| HR approval left equipment unfinished | That is expected. | Approval starts a held plan. It does not confirm missing evidence. |
| The page asks for **Demo access** | A demo token is set. | On this computer the token should be empty. Ask the operator to leave `DEMO_ACCESS_TOKEN` blank and restart. |
| The browser cannot open the page | The application is not running, or another program is using port 8000. | Run the health command in section 3. The operator steps are in the deployment runbook. |
| Health is not `"status": "ok"` | The case file could not be read. | Stop and start Compose without `-v`. If you restored a backup, the file must be readable by the application user. See the runbook. |

The application writes its progress to the terminal where Compose is running. It does not write a separate log file for the evaluator. The key is not printed there.

A warning about an unclosed socket can appear in the automated tests. The tests still pass. It is not a failure of the page.

### 7. Deployment Notes (operators)

Evaluators do not need this section. Start, stop, health, backup, and rollback are in `project-context/3.deliver/deploy.md`. Follow that runbook rather than a public host. The withdrawn Fly.io steps are not part of this demonstration.

Saved cases stay when the on-screen case is cleared. They are removed only by the delete step named in the runbook.

The 2026-12-08 local check passed 64 automated tests in 0.953s with no language-service call, and the page was checked against the Riley and Jordan vignettes above. The 2026-12-09 maintenance check passed 69 tests in 1.063s with no provider call, then two equipment readings with no retries. Those readings returned no dollar amount. The earlier approved P2 sample also has an unverified total cost, so EC-008 is not passed. GitHub Actions already passed Lint, Test, and Build on the Sprint 5 push to `main` (run 47998278637, commit `0b1546ed`). That run does not validate this maintenance release. A new push still has to run those three jobs. None of these checks deploy the application or put it on a public website.

## Sources

- `project-context/1.define/prd.md`, including Appendix A and the four tasks.
- `project-context/1.define/ux.md` for submission and retry, and `project-context/2.build/ux.md` for Case position, Process steps, Activity, and the hire-id rule.
- `workspace/index.html` and `workspace/src/main.js`. Labels, examples, and the refresh behavior.
- `project-context/2.build/integration.md`. Connected actions and the limits of the examples.
- `project-context/2.build/qa.md`. The 2026-12-08 functional MVP pass and the 2026-12-09 equipment-reader check. `submission/ASSIGNMENT.md` uses the same suggested equipment sentences as this guide. The 2026-11-26 screenshots are earlier captures.
- `project-context/3.deliver/deploy.md` and `submission/HOSTING.md`. Local launch, health, and the volume.
- `project-context/2.build/security.md`. Local demonstration only. The sender menu is not authentication.

## Assumptions

- The reader is at the same computer that runs Compose.
- `setup.md` is absent, so this guide uses the deployment runbook for installation.
- Riley’s menu intake and Jordan’s held intake match the scenarios on the page. Later hire ids are assigned by the server and will not match older demonstration ids such as H-1010.
- The Blocked chip after “No loaner.” remains untested on the page. The unit suite covers that denial.
- A language-service step is optional for the first walkthrough. Intake and HR approval do not need it.

## Open Questions

- There is still no control that only redisplays a saved case after a refresh.
- Policy wording outside the examples, and a provider-wide stop after repeated language-service failures, remain open in the architecture notes. This guide does not change them.

## Audit

- **Timestamp:** 2026-12-08T05:22:52Z
- **Persona ID:** devops-eng
- **Action:** document-user-guide
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target` and the image setting. Warning: the environment variable was not set in the shell.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor for this guide. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. This guide describes the existing workspace. It does not include a product prompt or a secret.
- **Tool use:** Read the user-guide template, the workspace page, the integration limits, the PRD task table, and the deployment runbook. Did not change application code, Compose, the workflow, or `deploy.md`. Did not call the language service. Did not commit.
- **Outcome:** `project-context/3.deliver/user-guide.md` written for an evaluator. Installation points at local Compose. Refresh is documented as clearing the screen and keeping the saved case.

- **Timestamp:** 2026-12-08T05:26:00Z
- **Persona ID:** devops-eng
- **Action:** document-user-guide
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target` and the image setting.
- **Prompt trace:** Omitted. No product prompt and no secret.
- **Outcome:** The same guide now separates what the demonstration does from later work, points installation and rollback at `deploy.md`, and states that refresh and **Reset form** clear only the screen. Application code, deployment files, and CI were not changed.

- **Timestamp:** 2026-12-08T06:00:34Z
- **Persona ID:** devops-eng
- **Action:** document-deploy
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target` and the image setting.
- **Prompt trace:** Omitted. No product prompt and no secret.
- **Tool use:** Updated the CI status sentences to match GitHub Actions run 47998278637. Did not change application code, deployment files, or CI configuration. Did not commit.
- **Outcome:** The guide now says Lint, Test, and Build succeeded on the Sprint 5 push. That run is a check, not a public deployment.

- **Timestamp:** 2026-12-08T13:47:00-08:00
- **Persona ID:** frontend-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Prompt trace:** Omitted. This entry records one approved sentence replacement. It does not call the product model and it does not embed secrets.
- **Tool use:** Replaced the troubleshooting row for a hire id that names a different person. Justified by `syncActionTarget` in `workspace/src/main.js`.
- **Outcome:** The operator approved the update. The row now says a typed hire id stays, and a new case replaces the field when it is empty or still holds the previous case’s id. PRD, SAD, and application code were not edited.

- **Timestamp:** 2026-12-08T16:25:00-08:00
- **Persona ID:** devops-eng
- **Action:** document-user-guide
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target`. Warning: the environment variable was not set in the shell.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor for this guide. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. This guide describes the existing workspace. It does not include a product prompt or a secret.
- **Tool use:** Read the final QA report, the approved UX increment, and the current guide. Did not change application code, Compose, the workflow, or `deploy.md` in this action. Did not call the language service. Did not commit.
- **Outcome:** The Riley and Jordan vignettes now name Case position, Process steps, the next person, blockers, and the Activity label. Validation is split among the latest local QA pass, the earlier live P2 approval, the previous GitHub run, and CI that is still pending for this tree. EC-008, local-only security approval, visual regression, sequential Tab, and the untested Blocked chip remain recorded.

- **Timestamp:** 2026-12-08T16:45:00-08:00
- **Persona ID:** devops-eng
- **Action:** document-user-guide
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target`.
- **Prompt trace:** Omitted. No product prompt and no secret.
- **Outcome:** Removed the open question that said `submission/ASSIGNMENT.md` still required a hire-id and test-count correction. `@integration.eng` has completed that update. No other file was changed. Nothing was committed.

- **Timestamp:** 2026-12-09T14:30:00-08:00
- **Persona ID:** devops-eng
- **Action:** document-user-guide
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target`.
- **Prompt trace:** Omitted. This guide describes the current suggestions and clocks. It does not include a product prompt or a secret.
- **Tool use:** Read `qa.md`, `frontend.md`, and the current guide. Did not change application code or call the language service. Did not commit.
- **Outcome:** The guide now uses the live-validated equipment suggestions, the day-before reply clock, the 69-test maintenance check, and the two live readings. The 2026-12-08 QA pass, EC-008, the untested Blocked chip, visual regression, and sequential Tab remain recorded. Run 47998278637 stays the previous CI success.
