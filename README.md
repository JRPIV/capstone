# Automated Employee Onboarding Workflow

A local demonstration that keeps a new hire’s onboarding plan accurate when facts are missing, replies are uncertain, or the start date changes. It coordinates four tasks, asks the right person for missing facts, updates only the work those facts affect, and answers questions from an approved policy pack.

The live application is the case workspace and the Python API in one local process. The authoritative architecture is `project-context/2.build/sad.md`.

## Status

| Item               | State                                                                                                      |
| ------------------ | ---------------------------------------------------------------------------------------------------------- |
| Mode               | Greenfield (`aamad.config.yml`)                                                                            |
| Runtime target     | CrewAI workflow. Python routes and writes the case. CrewAI reads equipment replies and policy questions. |
| Define             | System description, market research, PRD, and user stories US-001 through US-007                           |
| Architecture       | Authoritative SAD: `project-context/2.build/sad.md`, including the Sprint 5 control register. `project-context/1.define/sad.md` is not in the repository. |
| Build and delivery | Live page and API. Functional MVP pass on 2026-12-08: 64 tests OK in 0.953s, no provider call. Maintenance check on 2026-12-09: 69 tests OK in 1.063s, then two live equipment readings with no retries. EC-008 is not passed. Demo: `submission/ASSIGNMENT.md`. Local host: Docker Compose on `127.0.0.1:8000`. No public address. |

The PRD is a proposed release contract, not a record that the product is approved or implemented. An earlier payroll concept is kept under `project-context/1.define/reference/payroll/` and is not this product.

## Run the application

The release launch is local Docker Compose. From the repository root, with Docker running. Leave `DEMO_ACCESS_TOKEN` empty. Put `GEMINI_API_KEY` in `.env` or the environment only when a policy question or an equipment reply should call the language service. Do not commit the key.

```
docker compose build
docker compose up
```

Open `http://127.0.0.1:8000/`. Confirm `GET http://127.0.0.1:8000/health` returns `"status": "ok"` and `"demo_lock": false`. The published port is `127.0.0.1` only. `docker compose down` keeps the case volume. `docker compose down -v` deletes it. Start, backup, and rollback are in `project-context/3.deliver/deploy.md`.

A process on this computer, without Compose, uses the same page and API:

```
.venv/bin/python -m onboarding.server
```

Copy the variable names from `.env.example`. The server loads `GEMINI_API_KEY` and optional `GEMINI_MODEL_NAME` from the repo-root `.env`.

The demonstration script is in `submission/ASSIGNMENT.md` under “Demonstration script.” Do not run `.venv/bin/python -m onboarding.reset_demo` before that demonstration. It deletes the local case file. Reset form on the page clears the form only.

Automated checks, with no provider call:

```
.venv/bin/python -m unittest discover -s onboarding/tests -v
```

Expected: `Ran 69 tests` and `OK`. The 2026-12-08 QA run was 64 tests in 0.953s. The 2026-12-09 suite is 69 tests: 1.072s in the backend record and 1.063s in the QA record. Those suite runs did not call Gemini. QA then recorded two live equipment readings with no retries.

**GitHub Actions.** `.github/workflows/ci.yml` runs Lint, Test, and Build on a push to `main` and on a pull request into `main`. It does not deploy and it does not call Gemini. The previous success is run [47998278637](https://github.com/JRPIV/capstone/actions/runs/47998278637) on commit `0b1546ed05db0ea81c14e346b901fe55ca86626c`. That run does not validate this maintenance release. CI for this release is pending until this tree is pushed.

## Optional prepared-example crew

This command is not the application entry point. It prints the prepared Sprint 3 examples. The page does not start it, and it does not listen for events.

```
.venv/bin/python -m onboarding.kickoff
```

It reads `GEMINI_API_KEY` and optional `GEMINI_MODEL_NAME` from the environment or `.env`. CrewAI 1.15.44 installs on Python 3.10 through 3.13. Use `.venv/bin/python` when the default `python` is newer.

## Who it is for

The demonstration uses fictional people at one Austin, Texas office and one role: Customer Support Representative (“CSR” is an accepted alias).

| Person | What they do |
| --- | --- |
| HR coordinator | Reviews the plan, approves a held plan, and handles escalations |
| Hiring manager | Confirms the role, arranges the first-day meeting, and owns training |
| IT fulfiller | Confirms an assigned laptop or an approved loaner |
| New hire | Acknowledges policies and asks onboarding questions |

One person can play every role. The simulator supplies who sent a message. Wording inside a message cannot change that person’s role or the policy pack.

## What the MVP does

A supported plan has exactly four tasks:

| Task | Owner | Due |
| --- | --- | --- |
| Policy acknowledgment | New hire | Two business days before the start date |
| Equipment readiness | IT | Start date |
| First-day meeting | Hiring manager | Start date |
| Customer-support tools orientation | Hiring manager | Five business days after the start date |

Day-one readiness is **Ready** only when policy acknowledgment is complete, equipment is confirmed, and the manager has confirmed the first-day meeting for the current start date. Training must be assigned with a valid deadline. It does not have to be finished before day one. Any other case is **Needs attention**, with the reason shown. An HR decision to proceed does not turn missing evidence into confirmation. When the case is Ready and a task is still open, the next-action block says there is no readiness action and names those tasks.

The page shows **Case position** above the tabs: four milestones (Record, Role, Plan, and Day one), the next person’s name, the action under that name, Process steps with the responsible person, and blockers. **Activity** is one row per event, labeled rules only, an assistant reading, or an HR decision.

The central case is an uncertain equipment reply. A possible loaner or a delivery estimate stays unconfirmed and prompts one targeted follow-up. Only an explicit, authorized commitment with a ready date on or before the start date confirms equipment. A later revocation returns that equipment to unconfirmed. A task that is already complete stays complete. The Blocked chip after “No loaner.” was not shown in the final page check. The unit suite covers that denial. It is an untested page scenario, not a defect.

Appendix A names Jordan Lee (H-001), whose role is missing at intake, and Riley Chen (H-002), whose record is complete. The running server assigns hire ids from H-1001 upward. Those appendix ids are not the ids on the page. A new case fills **Hire id** when the field is empty or still holds the previous case’s id. An id typed by hand stays. Intake generates the event id before send. An unchanged retry keeps that id. Changed intake contents receive a new id. Dates, policies P1–P4, and the people are fictional. The full fixtures are in `project-context/1.define/prd.md`, Appendix A.

## What this release does not do

- Create production accounts, change access, process identity documents, or decide work eligibility
- Calculate or change payroll or tax
- Connect to production HR, IT, identity, or messaging systems
- Answer pay, overtime, remote-work, or legal-eligibility questions (those go to HR)
- Add more roles or locations, a holiday calendar, live messaging, enterprise sign-in, or a commercial launch
- Publish a public address. Security approval is for this local demonstration only.
- Close EC-008. The 2026-12-05 approval is the P2 answer, and its total spend is unverified. The 2026-12-08 QA pass did not call the model. The 2026-12-09 equipment readings returned token counts and no dollar amount.
- Provide a visual-regression baseline, or a demonstrated sequential Tab order. Arrow keys move the case tabs. Rendered text contrast is at least 4.5:1.
- Authenticate the sender. The menu is a roster, not a login. Usage tracing is written only when `ONBOARDING_TRACE_DIR` is set. There is no denied-call record and no product dollar ceiling.

## Where the product is written down

| Artifact | Path |
| --- | --- |
| System description | `project-context/1.define/system-description.md` |
| Market research | `project-context/1.define/mrd.md` |
| Product requirements | `project-context/1.define/prd.md` |
| User stories | `project-context/1.define/user-stories/US-001.md` through `US-007.md` |
| Architecture | `project-context/2.build/sad.md` |
| Approved UX increment | `project-context/2.build/ux.md` |
| Final QA | `project-context/2.build/qa.md` |
| Runbook | `project-context/3.deliver/deploy.md` |
| User guide | `project-context/3.deliver/user-guide.md` |

The stories are: create a supported plan, resolve a missing role, resolve equipment uncertainty, replan after a start-date change, answer policy questions, review readiness and decisions, and preserve case integrity. The functional evaluation of D1–D12 is approved. EC-008 is not passed. Week 6 scoring still uses those scenarios. The 2026-12-08 functional MVP pass is the 64-test suite plus the rendered workspace in `project-context/2.build/qa.md`. The 2026-12-09 maintenance check is the 69-test suite and two live equipment readings in that same file.

This repository uses the AAMAD crew. Persona definitions and the phase checklist are in `AGENTS.md` and `CHECKLIST.md`. The authoritative Solution Architecture Document is `project-context/2.build/sad.md`. It defines the workflow, the agent boundaries, and the control register. `project-context/1.define/sad.md` is not in the repository. The page and `onboarding/router.py` are the live application. All seven actions call that API: intake, reply, policy question, start-date change, deadline check, HR decision, and task update. Python chooses the route and writes the case. CrewAI runs only when an equipment reply or a supported policy question needs a reading. Jordan Lee’s blank intake stays held until Sam Ortiz confirms a supported role and Alex Rivera approves that proposed plan. That approval does not add missing evidence. A complete Riley Chen intake can start active. Hedge language in an equipment reply cannot confirm equipment. The listed policy patterns do not cover arbitrary paraphrases. `.venv/bin/python -m onboarding.reset_demo` deletes only `onboarding/data/onboarding.sqlite` and its sidecar files. It does not read or change `.env`. Restart the server after a reset.

## Sources

- `project-context/1.define/prd.md` — proposed Week 6 baseline, revised November 5, 2026
- `project-context/1.define/system-description.md`
- `project-context/1.define/mrd.md`
- `project-context/1.define/user-stories/US-001.md` through `US-007.md`
- `aamad.config.yml` — `project.mode: greenfield`, `runtime.target: crewai`
- `project-context/2.build/qa.md` — 64 tests on 2026-12-08, and 69 tests plus two live equipment readings on 2026-12-09
- `project-context/3.deliver/deploy.md` — local Compose, the previous GitHub Actions run, and pending CI for this maintenance release
- `project-context/2.build/ux.md` and `project-context/3.deliver/user-guide.md` — Case position, Process steps, Activity, and hire-id behavior

## Assumptions

- Austin, the Customer Support Representative role, the dates, and policies P1–P4 are fictional evaluation data.
- A complete supported intake activates without an extra approval. A missing role holds the plan until the designated manager supplies a supported role and HR approves it.
- A confirmed device stays reserved until onboarding completes unless IT revokes it.
- The model on the two live tasks is `gemini/gemini-3.5-flash-lite` at temperature 0. No product dollar or token ceiling is set. EC-008 is not passed. No customer interview has validated usefulness.

## Open Questions

1. What product spend limit and `max_rpm` should govern a later run? The model name is set. The dollar and token ceilings are not. EC-008 stays open.
2. Is an HR or IT practitioner available to review the workflow? If not, Week 6 can still score the specified behavior.
3. When will this maintenance release be pushed so GitHub Actions runs Lint, Test, and Build on that tree? The previous green run is commit `0b1546ed` and does not cover it.

## Audit

- **Timestamp:** 2026-11-06
- **Persona ID:** product-mgr
- **Action:** Replace the scaffold framework README with the current product state from the Define artifacts.
- **Resolved runtime:** `crewai`, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not rechecked.
- **Timestamp:** 2026-11-21T00:05:00Z
- **Persona ID:** backend-eng
- **Action:** sync-docs
- **Resolved runtime:** `crewai`, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was unset.
- **Outcome:** Applied the three approved README sentences for the Sprint 3 crew. The SAD was not edited.
- **Timestamp:** 2026-11-26T16:28:00Z
- **Persona ID:** integration-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was unset.
- **Outcome:** Operator approved the update. The supported intake on the page is described as calling the local intake API. Reply, policy answers, and HR approval remain unconnected. The SAD was not edited.
- **Timestamp:** 2026-11-26T17:50:00Z
- **Persona ID:** integration-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was unset.
- **Outcome:** Operator approved the descriptive update. The page now calls the API for a reply on the displayed hire. Policy answers and HR approval stay unconnected. The SAD was not edited.
- **Timestamp:** 2026-11-26T21:20:00Z
- **Persona ID:** backend-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target` and the adapter-registry default. `AAMAD_TARGET_RUNTIME` was unset.
- **Outcome:** Operator approved this change set’s descriptive updates in advance. The page sentence now includes policy questions and says HR approval is not connected. The SAD was not edited.
- **Timestamp:** 2026-11-26T21:40:00Z
- **Persona ID:** backend-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset.
- **Outcome:** The page sentence now includes held-plan approval, start-date change, and deadline. Arbitrary policy paraphrases and task completion remain open. The PRD was not edited.
- **Timestamp:** 2026-12-04T00:55:00Z
- **Persona ID:** integration-eng
- **Action:** log-integration
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not read.
- **Outcome:** The status table, local run instructions, and optional kickoff label match the live page and API. The four-minute script is `submission/ASSIGNMENT.md`. The authoritative SAD path is recorded. Application code was not changed. The PRD was not edited.
- **Timestamp:** 2026-12-08T16:35:00-08:00
- **Persona ID:** project-mgr
- **Action:** document-setup
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was unset.
- **Prompt trace:** Omitted. This entry reconciles the README with the final QA and delivery records. No product model was called. No secret is recorded.
- **Outcome:** The README now records 64 deterministic tests, local Compose, the previous GitHub Actions success, and pending CI for the final workspace. Case position, Process steps, Activity, and the hire-id rule match the approved UX. EC-008, local-only security approval, visual regression, sequential Tab, and the untested Blocked chip remain. Application code was not changed. Doc sync was not run because this turn edits only `README.md`.

- **Timestamp:** 2026-12-09T14:05:00-08:00
- **Persona ID:** backend-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was unset.
- **Prompt trace:** Omitted. This entry records the approved test-count sentence. No product model was called.
- **Outcome:** Operator approved the README test-count update. The expected suite output is `Ran 69 tests`. The 2026-12-08 QA record remains 64 tests in 0.953s. No other document was edited.

- **Timestamp:** 2026-12-09T14:30:00-08:00
- **Persona ID:** devops-eng
- **Action:** prepare-release
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was unset.
- **Prompt trace:** Omitted. This entry reconciles the README with the maintenance release. No product model was called. No secret is recorded.
- **Outcome:** The README keeps the 2026-12-08 functional MVP pass and names the 69-test check, the two live equipment readings, and pending CI for this maintenance release. EC-008 remains open. Application code was not changed.
