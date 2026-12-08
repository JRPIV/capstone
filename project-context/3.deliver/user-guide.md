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

- Start Riley Chen’s complete intake and see four onboarding tasks on an active plan.
- Start Jordan Lee’s intake with no role, send the manager’s reply, and have HR approve the plan before it becomes active.
- Record an equipment reply and ask a policy question from the examples on the page.
- See what is ready, what is missing, who owns the next step, and what HR decided.

**What this demonstration does not do**

- It does not hire anyone, create accounts, change building or system access, handle identity documents, or decide whether someone may work.
- It does not book a laptop because a policy answer mentioned a loaner. Only an explicit IT commitment can confirm equipment.
- It does not answer questions about pay, overtime, remote work, or eligibility. Those go to HR with no made-up answer.
- It does not run on a public website. It runs on this computer.

**Later, not in this demonstration**

More roles or offices, a holiday calendar, a list of saved cases on the page, a real login, and a public host are not built. Do not expect them in this workspace.

**Known limits of this demonstration**

The people are fictional. The sender menu is not a login. Policy answers follow the examples on the page, and other wording may need a person to review it. The story clock is 13 March 2026, so some due dates already look overdue. A language-service step is tried once. Its total cost was not fully verified. Intake and HR approval do not use that service. Refreshing or **Reset form** clears the screen only.

### 2. Prerequisites

- Docker, with Compose, on the computer where you will open the page.
- A current desktop browser. The page was exercised in the Cursor browser. Keyboard traversal and a measured contrast check were not completed.
- For a question or an equipment reply that uses the language service, the operator places a key in the environment under the name `GEMINI_API_KEY`. Do not put the key in the page, a screenshot, or the repository. Health and a normal intake do not need the key.
- Leave `DEMO_ACCESS_TOKEN` empty on this computer. The page then does not ask for a demo password.
- Other names an operator may see, with no values in this guide: `GEMINI_MODEL_NAME`, `DEMO_MODEL_CALLS_PER_HOUR`, `ONBOARDING_HOST`, `PORT`, `ONBOARDING_DB_PATH`, `ONBOARDING_TRACE_DIR`, and `AAMAD_TARGET_RUNTIME`.

### 3. Installation

An operator starts and stops the application with the steps in `project-context/3.deliver/deploy.md`. This guide does not repeat backup, rollback, or the GitHub checks.

When the operator says it is running, open `http://127.0.0.1:8000/`. That address is this computer only. The heading **No case loaded** means the page is ready and no case is on screen yet.

The operator can confirm the application is up from the runbook’s health check. A local start with no demo token reports status ok and demo lock false. If a policy question or an equipment reply should use the language service, the operator sets `GEMINI_API_KEY` as the runbook describes. Leave `DEMO_ACCESS_TOKEN` empty. Do not put a key in this guide, the page, or a screenshot.

### 4. Getting Started

The page has two main areas.

**Case**, on the left or above on a narrow window, shows the person, the plan, and what needs attention. Tabs are **Tasks**, **Activity**, **Policy**, and **Decisions**. Before any intake, Tasks says that there are no tasks yet.

**Take action**, reached from **Take action** at the top, is where you submit the next step. It is marked **Simulator**. The note under the heading says this is not real authentication.

Controls:

| Control | What it does |
|---|---|
| Action | Chooses the kind of step. The submit button label changes with it. |
| Acting as | Chooses who is sending the step. The message does not change this. |
| Scenario | Used only for a new intake. |
| Hire id | Used after a case exists. Paste the id of the case you mean to update. |
| Create intake | Submits a new hire. Other actions rename this button. |
| New event | Prepares a new submission id so the next step is not treated as a repeat. |
| Retry original event | Appears after a failed or uncertain step. Sends the same step again. |
| Reset form | Clears the form and the case on screen. It does not delete saved cases. |
| Copy hire id | Copies the id of the case on screen. Use it before you refresh. |
| Event details | Shows the event id and the demonstration time. You rarely need to edit these. |

The demonstration clock on the page is Austin time for the story, not the clock on your computer. The usual time shown for a later step is 13 March 2026, 3:00 p.m. Austin time. Some due dates are already past that story clock, so overdue marks are expected.

**First walkthrough: a complete intake**

1. Set **Action** to **Start a new intake**.
2. Set **Acting as** to **Alex Rivera · HR coordinator**.
3. Set **Scenario** to **Riley Chen, complete supported intake**. The page shows Riley’s facts: start 16 March 2026, role Customer Support Representative, office Austin, manager Morgan Hale.
4. Select **Create intake**.

The case becomes **Riley Chen**. The plan is active at version 1. The page can say that this case did not require an approval hold. Readiness is **Needs attention**, not Ready, because the four tasks are not finished. Copy the hire id before you leave or refresh. The server assigns that id. It is not H-002. H-002 is only the example id in the product notes.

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

- **Needs attention** means at least one first-day condition is still open. **Ready** means policy is acknowledged, IT has confirmed equipment, the manager has confirmed the first-day meeting for the current start date, and training is assigned with a valid deadline. Training does not have to be finished before day one.
- **Plan** shows whether work has started. **Held** means no tasks yet. **Proposed** means the tasks exist but HR has not approved them. **Active** means the plan has started.
- A task can be pending or complete, and confirmed, unconfirmed, or blocked. Those are separate. An HR decision to proceed does not turn a missing fact into confirmation.
- **Activity** keeps each message. **Policy** shows an answer only after a supported question. **Decisions** shows HR’s recorded decisions.
- The status line says **Ready to submit**, **Processing event**, or **Event complete**. While a step is processing, the form cannot be edited.

**Incomplete intake**

1. Choose **Jordan Lee, held intake**. The facts show a blank role, start 2 March 2026, office Austin, manager Sam Ortiz.
2. Select **Create intake**.

The case stays held. There are no tasks. The reason is that the role was not on the intake. The next owner is Sam Ortiz. **Jordan Lee, proposed plan** in the scenario menu stays unavailable. You reach a proposed plan by the steps below, not from that menu.

**Manager reply and HR approval**

1. Select **New event**.
2. Set **Action** to **Send a reply**.
3. Set **Acting as** to **Sam Ortiz · Hiring manager**.
4. Confirm **Hire id** is Jordan’s id, not an older case.
5. Use the example **We hired a CSR**, or type that sentence, then **Send reply**.

The role becomes Customer Support Representative. Four tasks appear. The plan is **proposed**. It is not active until HR approves it. This step does not call the language service. Equipment stays unconfirmed.

6. Select **New event**.
7. Set **Action** to **Record HR decision**.
8. Set **Acting as** to **Alex Rivera · HR coordinator**.
9. Set **Decision** to **Approve held plan**. The plan version must match the version on the case, usually 1 before this approval.
10. Select **Record decision**. The dialog says that approval records HR’s decision and does not confirm missing evidence. Select **Record decision** again to confirm, or **Cancel** to stop.

The plan becomes active and the version increases. Policy, equipment, and the first-day meeting stay incomplete if they were incomplete. Someone else choosing **Acting as** cannot approve the plan. A message that says “I am HR” does not approve it.

If Sam’s reply is unclear, such as **Not sure yet.**, the case asks once and does not invent the role. A second unclear reply, such as **Still not sure.**, is handed to HR. The role stays blank.

**Equipment**

Only Taylor Brooks, IT, can confirm equipment. A possibility or a delivery estimate is not a confirmation. The example **The laptop slips to March 19. A spare might be free on start day.** leaves equipment unconfirmed and asks IT once for a commitment and a date. **A loaner will be ready on March 16.** can confirm a laptop when Taylor sends it and the date covers the start date. **No loaner.** blocks equipment and does not ask the same question again.

The examples are tested sentences, not every sentence the reader can accept. Choosing an example fills the message. It does not send it. Set **Acting as** and **Hire id** yourself before **Send reply**. An equipment reply can use the language service. If the operator has not set `GEMINI_API_KEY`, that step cannot finish as a normal reading.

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
| Hire id still shows an older case | The next reply or question goes to that case. | Replace it with the hire id you intend to update. |
| `event_mismatch` | This event id was already used with different words. | Select **New event**, then submit the new step. |
| **Connection lost** or **Still waiting** | The page does not know whether the step was saved. | **Retry original event** sends the same step again. If it was already saved, no second hire is created. |
| Policy question is not answered | The wording is outside the examples, or the topic is outside the policy set. | Use an example on the page, or treat an out-of-pack topic as a question for HR. |
| A sentence such as “a spare might be free” | That is not a commitment. | Equipment stays unconfirmed. IT must send a clear ready date. |
| HR approval left equipment unfinished | That is expected. | Approval starts a held plan. It does not confirm missing evidence. |
| The page asks for **Demo access** | A demo token is set. | On this computer the token should be empty. Ask the operator to leave `DEMO_ACCESS_TOKEN` blank and restart. |
| The browser cannot open the page | The application is not running, or another program is using port 8000. | Run the health command in section 3. The operator steps are in the deployment runbook. |
| Health is not `"status": "ok"` | The case file could not be read. | Stop and start Compose without `-v`. If you restored a backup, the file must be readable by the application user. See the runbook. |

The application writes its progress to the terminal where Compose is running. It does not write a separate log file for the evaluator. The key is not printed there.

A warning about an unclosed socket can appear in the automated tests. The tests still pass. It is not a failure of the page.

### 7. Deployment Notes (operators)

Evaluators do not need this section. Start, stop, health, backup, and rollback are in `project-context/3.deliver/deploy.md`. Follow that runbook rather than a public host. The withdrawn Fly.io steps are not part of this demonstration.

Saved cases stay when the on-screen case is cleared. They are removed only by the delete step named in the runbook. On this computer, 64 automated tests passed. GitHub Actions has also run Lint, Test, and Build successfully on the Sprint 5 push to `main`. That run checks the project. It does not deploy the application or put it on a public website.

## Sources

- `project-context/1.define/prd.md`, including Appendix A and the four tasks.
- `project-context/1.define/ux.md`. The workspace shows the case returned by the step that just ran. It has no hire list.
- `workspace/index.html` and `workspace/src/main.js`. Labels, examples, and the refresh behavior.
- `project-context/2.build/integration.md`. Connected actions and the limits of the examples.
- `project-context/2.build/qa.md` and `submission/ASSIGNMENT.md`. The held intake, the HR approval, and the four-task intake.
- `project-context/3.deliver/deploy.md` and `submission/HOSTING.md`. Local launch, health, and the volume.
- `project-context/2.build/security.md`. Local demonstration only. The sender menu is not authentication.

## Assumptions

- The reader is at the same computer that runs Compose.
- `setup.md` is absent, so this guide uses the deployment runbook for installation.
- Riley’s menu intake and Jordan’s held intake match the scenarios on the page. Later hire ids are assigned by the server and will not match older demonstration ids such as H-1010.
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
