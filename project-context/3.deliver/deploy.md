# Deploy Runbook

**Product:** Automated Employee Onboarding. This is an employee onboarding assistant for one fictional Austin office and the Customer Support Representative role. It is not a recruitment assistant.  
**Release:** `sprint-5-local`. The repository has no package version.  
**Release decision:** Local Docker Compose on the developer machine. No paid host, no public address, and no live deploy.

## Context & Instructions

This runbook records the local delivery. The 2026-12-08 record is the Case position increment and that day’s QA pass. The 2026-12-09 record is the maintenance release: the equipment-reader instructions, the suggestion list, 69 deterministic tests, and two live equipment readings. It does not embed secrets. CI and image configuration already exist. This action does not change them.

## Input Requirements

**QA / evals / security:** `project-context/2.build/qa.md`, `evals.md`, `security.md`  
**SAD:** `project-context/2.build/sad.md`. `project-context/1.define/sad.md` is absent. QA, security, and integration treat the build-path SAD as authoritative.  
**Selected Runtime:** crewai

## Runbook

### 1. Release scope

Version `sprint-5-local`. Final reconciliation 2026-12-08. Maintenance reconciliation 2026-12-09. One local Python process serves the workspace and the case API, stores synthetic hires in SQLite, and calls CrewAI only to draft an equipment reading or an in-pack policy answer. Python applies the rules and writes the case. HR approves a plan that was held for a missing role.

The workspace shows Case position with four milestones (Record, Role, Plan, Day one), the next person and the action under that name, blockers, and Process steps with the responsible person. Activity labels each event as rules only, an assistant reading, or an HR decision. Intake generates the event id before send. An unchanged retry keeps that id. Changed intake contents receive a new id. The hire-id field follows the case on screen unless the operator typed a different id.

**In this release:** FR-01 through FR-07, BR-1 through BR-7, Customer Support Representative including the alias “CSR,” Austin, policy passages P1–P4, `POST /events`, `GET /hires/{hire_id}`, `GET /health`, and a repeatable local launch.

**Out of this release:** recruitment or candidate screening; production HR, IT, identity, messaging, accounts, access, eligibility, payroll, or tax; a public address; a product dollar or token ceiling; closing EC-008.

| Gate | Status | Scoped limitation |
|---|---|---|
| QA | Met for this MVP | Functional MVP pass on 2026-12-08: 64 unit tests in 0.953s, no provider call, and a rendered acceptance pass. No material defect. Maintenance check on 2026-12-09: 69 tests OK in 1.063s, no provider call, then two live equipment readings with no retries. Functional evaluation remains the earlier approval. EC-008 is not passed. |
| Evals | Present and required | D1–D12 and the live P2 answer were approved on 2026-12-05. EC-008 is not passed. The 2026-12-08 QA pass did not repeat a live model call. The 2026-12-09 maintenance check made two equipment readings and returned no dollar amount. |
| Security | Approved for the local demonstration on 2026-12-04 | Public deployment is not approved. CR-004 and CR-006 remain drifted. Simulated identity is an accepted local limitation, not a production control. |
| UX review | Present for the live workspace | `ux-review.md` covers the 2026-12-08 Case position review. QA later rendered equipment, Ready, and the start-date change with stand-in drafts. No Playwright baseline exists. Sequential Tab order was not demonstrated. |

Accepted evaluation gaps, not passing criteria: no live P1; most rows used deterministic checks or simulated drafts; the live sample is one policy question and one hedged equipment reply; total spend is unverified; the sample does not establish production-level AI reliability.

### 2. Hosting and CI

**Hosting target.** Docker Compose on the developer machine, as a simulated production launch. The SAD requires one local process, port 8000, and `GET /health`. It does not require a cloud region or a hosted uptime SLA. Compose packages that process without putting it on the public internet. `fly.toml` was removed. Paid hosting is out of this release.

**Architecture.** One container, image `onboarding-local:sprint-5`, from `Dockerfile`. Base image `python:3.12-slim`. Process user uid 10001. Start command `python -m onboarding.server`. That command is the case API. It is not `onboarding.kickoff` and it is not the prepared-example crew.

**CrewAI.** `AAMAD_TARGET_RUNTIME` resolves to `crewai` from `aamad.config.yml`. The image and Compose file set that name. The shell variable was unset. The two live tasks use an empty tool list, delegation off, memory off, `max_iter` 2, temperature 0, and one provider attempt. Python selects the task. Intake, HR approval, start-date changes, deadline checks, and out-of-pack questions do not call a model.

**Port.** Container port 8000. Host mapping `127.0.0.1:8000:8000`. Inside the container, `ONBOARDING_HOST` is `0.0.0.0` so the Docker proxy can reach the process. The developer machine does not publish port 8000 on other interfaces.

**Health.** `GET /health`. The router returns 200 `{"status": "ok"}` when SQLite answers, and 503 `{"status": "unavailable"}` when it does not. The server adds `demo_lock` and does not return a token or a key. The image check waits 40 seconds, then runs every 30 seconds, with a 5-second timeout and 3 retries.

**Dependencies.** `requirements.txt` declares `crewai[google-genai]==1.15.44`, `python-dotenv==1.2.4`, and `PyYAML>=6.0.3,<7`. `uv` 0.13.7 compiled `requirements.lock` with `uv pip compile --python-version 3.12 --universal --generate-hashes`. The lock has 127 packages. `PyYAML` is 6.0.4 in the lock. `google-genai==1.65.0` comes in through the CrewAI extra. The image installs the lock with `uv pip install --system --require-hashes` and then removes the `uv` binary. There is no `pyproject.toml` and no `uv.lock`. A native `uv.lock` would need a second dependency manifest. That file was not added. No CrewAI AMP service was added.

**Persistence.** Named volume `onboarding-sqlite`, mounted only at `/data`. On this machine the Docker volume name is `capstone_onboarding-sqlite`. `ONBOARDING_DB_PATH` is `/data/onboarding.sqlite`. That file is not `onboarding/data/onboarding.sqlite`. A new volume starts empty.

**CI.** `.github/workflows/ci.yml`.

| Item | Setting |
|---|---|
| Triggers | Push to `main`. Pull request targeting `main`. |
| Permissions | `contents: read` |
| Lint | Python 3.12. `python -m compileall -q onboarding` and `python -m tabnanny onboarding` |
| Test | `uv` 0.13.7 installs `requirements.lock` with `--require-hashes`, then `.venv/bin/python -m unittest discover -s onboarding/tests -q` |
| Build | Starts only after lint and test succeed. `docker build --tag onboarding-local:sprint-5 .` |
| Health validation | Container published on `127.0.0.1:8000` only. `GET /health` must include `"status": "ok"` and `"demo_lock": false`. The container is then removed. |
| Excluded from CI | `evals/live_pair.py`, `evals/run.py`, any Gemini call, image push, and deploy |
| Visual job | Not included. No Playwright script or baseline exists. |

**Completed validation**

| Check | Result |
|---|---|
| Image build with `requirements.lock` | Succeeded |
| `docker compose` launch | Container `capstone-onboarding-1` started |
| Container health | Healthy |
| `GET /health` | `{"status": "ok", "demo_lock": false}` |
| Port mapping | `127.0.0.1:8000->8000/tcp` |
| Employee intake | Active case with four onboarding tasks |
| SQLite retrieval | `GET /hires/H-1001` and `GET /hires/H-1002` returned 200. Each case is Riley Chen, active, plan version 1, four tasks. Eight tasks are stored. |
| Browser refresh | The page returns to “No case loaded.” The stored rows remain. This matches the workspace: the visible case is in memory for the event that just ran. |
| Unit tests | 64 tests OK in 0.923s on 2026-12-08. No Gemini call. |
| Local syntax and indentation | `compileall` and `tabnanny` passed on `onboarding` |
| GitHub Actions | Push of `0b1546ed05db0ea81c14e346b901fe55ca86626c` to `main`. Run [47998278637](https://github.com/JRPIV/capstone/actions/runs/47998278637) completed `success` on 2026-12-08. |
| Lint, Test, and Build | Each job succeeded. Build ran after Lint and Test and includes the runner health smoke. |

**Validation ledger.** These checks are not the same evidence.

| Evidence | What it covers | What it does not cover |
|---|---|---|
| GitHub Actions run [47998278637](https://github.com/JRPIV/capstone/actions/runs/47998278637) | Previously successful Lint, Test, and Build on commit `0b1546ed05db0ea81c14e346b901fe55ca86626c`, pushed to `main` on 2026-12-08. Build includes the runner health smoke. | This maintenance release. That commit also does not contain the 2026-12-08 Case position workspace. CI for this maintenance release is pending until this tree is pushed and Lint, Test, and Build succeed. |
| Local QA, 2026-12-08 | 64 tests OK in 0.953s. Rendered Riley, Jordan held, process steps, next action, blockers, hire-id targeting, event-id replay, and `event_mismatch`. Functional MVP pass. | A GitHub run of that same tree. Visual regression. Sequential Tab order. The Blocked equipment chip on the page. The 2026-12-09 equipment readings. |
| Stand-in validation, 2026-12-08 | The unit suite and the rendered equipment, policy, Ready, and start-date cases. Drafts were injected. Replaying a stored event returned 202 and did not call a provider. | The 2026-12-09 live equipment readings. |
| Previously validated live-model behavior | The operator-approved P2 answer and the one hedged equipment reply. List-price estimate $0.0008476. That is not an invoice. | EC-008. A live P1 question. Production AI reliability. The 2026-12-08 QA pass did not repeat this call. |
| Equipment-reader maintenance check, 2026-12-09 | 69 tests OK in 1.063s, no provider call. Two live readings of `gemini/gemini-3.5-flash-lite` at temperature 0, one application attempt each, and no retries. “A loaner will be ready on Monday, March 2, 2026.” confirmed equipment readiness, left execution Pending, and removed equipment as a blocker. “The assigned laptop won't arrive until Thursday, but a loaner may be available Monday.” produced two grounded statements, stayed Unconfirmed, left execution Pending, and stored one follow-up. Token totals were 808 and 816. No dollar amount was returned. | EC-008. A live P1 question. Production AI reliability. GitHub Actions on this tree. The Riley suggestion “A loaner will be ready on Monday, March 16, 2026.” was not a separate live call. |

The local health result above is the operator’s check of this computer. The GitHub Build job is a separate runner check of commit `0b1546ed`. Neither result deploys the application, publishes an image, or opens a public address. The workflow has no deploy job. A later push to `main`, or a pull request into `main`, runs the same three checks again. That run is pending for this maintenance release.

**Untested page scenario, not a defect.** UX-112, the Blocked equipment chip after “No loaner.”, was not rendered in the final QA pass. D5 in the unit suite already checks that denial. QA recorded no material defect.

### 3. Environment and access

Names come from `.env.example`. No values are recorded here. Compose reads `GEMINI_API_KEY` and the other interpolated names from the operator environment or the repository `.env` at start time. `.env` is gitignored and excluded from the image. Do not set `ONBOARDING_HOST=0.0.0.0` in the repository `.env`. That file is for the non-container process. Compose sets the container listen address itself.

| Name | Use | Required for the container |
|---|---|---|
| `AAMAD_TARGET_RUNTIME` | Runtime name. Image and Compose set `crewai`. | Set by the image |
| `GEMINI_API_KEY` | Operator-provided provider key. Model routes need it. Health and a non-model intake do not. | Optional for launch. Required before a live model route. |
| `GEMINI_MODEL_NAME` | Default `gemini/gemini-3.5-flash-lite` | Optional |
| `DEMO_ACCESS_TOKEN` | Leave empty on this computer. When set, `POST /events` requires `X-Demo-Token`. | Optional. Empty for this release. |
| `DEMO_MODEL_CALLS_PER_HOUR` | Default 8. Counts only when the demo token is set. | Optional |
| `ONBOARDING_HOST` | `.env.example` uses `127.0.0.1`. Compose sets `0.0.0.0` inside the container only. | Set by Compose |
| `PORT` | `8000` | Set by Compose |
| `ONBOARDING_DB_PATH` | Container path `/data/onboarding.sqlite`. Not taken from a host path in `.env`. | Set by Compose |
| `ONBOARDING_TRACE_DIR` | Commented out. Unset means no usage file. | Optional. Leave unset. |

**Secrets.** The image, Compose file, workflow, and this runbook contain no key and no token. `.dockerignore` excludes `.env`, `.venv`, `onboarding/data`, and SQLite files. CI does not declare `GEMINI_API_KEY`. A standard CI run needs no provider credential.

**Access.** The published port is loopback only. GitHub Actions may read repository contents. It cannot deploy and it cannot write packages. There is no cloud credential in this release. `GET /hires/{id}`, `/health`, and the page do not require the demo token. That read gap is SEC-002. It is acceptable on loopback and is why this release does not open a public port. The sender menu is a roster match, not login.

### 4. Live Control Register

Escalation for a case control is the operator, using the case record. Escalation for the bind, the volume, or CI is the operator stopping Compose. No paging service exists.

| ID | Control | Owner | Fail direction | Live evidence | Escalation path |
|----|---------|-------|----------------|---------------|-----------------|
| CR-001 | Actor id and role come from the simulator. Message text cannot approve a plan. This is not authentication. | Application | fail closed | `onboarding/simulator.py`, `onboarding/router.py`. Security status: present. | Operator. A wrong-role reply stays on the hire for HR. |
| CR-002 | Hedge language cannot confirm equipment. | Application | fail closed | `onboarding/equipment.py`, `onboarding/tests/test_guard.py`. Security status: present. | One follow-up, then HR. |
| CR-003 | A published policy answer is the approved P1–P4 passage. | Application | fail closed | `onboarding/policy.py`, `onboarding/tests/test_policy_question.py`. Security status: present. | Out-of-pack questions go to HR with no published answer. |
| CR-004 | Live model tasks have no write tool and no network tool. | Application | fail closed | `onboarding/reply_crew.py`, `onboarding/policy_crew.py`, empty `tools`. Security status: drifted. No denied-call record is stored. | Operator. Last verified facts stay. |
| CR-005 | The same event id cannot apply different contents or open a second case. | Application | fail closed | `onboarding/store.py` `begin_attempt`. Browser and HTTP `event_mismatch` checks. Security status: present. | The workspace shows the error. The stored case stays. |
| CR-006 | A model task stops inside the event budget. Dollar and token ceilings are unset. | Runtime | fail closed | `max_iter` 2, 45-second LLM timeout, 60-second task cap. `DEMO_MODEL_CALLS_PER_HOUR` applies only when a demo token is set. Security status: drifted. | Operator stops the event path. No provider-wide circuit breaker. |
| CR-007 | Provider keys and raw provider payloads stay out of the workspace, history, and exports. | Application | fail closed | `.gitignore`, `onboarding/usage.py`, empty secret fields in `.env.example`. Security status: present. | Operator. Do not commit `.env`. |
| CR-008 | A commit stores event id, hire id, actor, time, route, proposal, rule result, evidence reference, and plan version. | Application | fail closed | `onboarding/plan.py`, `onboarding/store.py`. `occurred_at` is client-supplied. Security status: present. | Operator reconstructs the step from the case. |
| CR-009 | Task choice comes from the rules. No eligibility decision. | Application | fail closed | `onboarding/rules.py`. Security status: present. | Unsupported role or office is labeled for HR. |

`onboarding/guard.py` refuses a held or proposed plan becoming active except through Alex Rivera’s approval of an already proposed plan, and that approval cannot add evidence. A complete supported intake may still start active.

### 5. Spend and rate posture

`aamad.config.yml` has no `spend` block and no `model.allowlist`. No per-request dollar ceiling and no `max_rpm` were added.

| Posture | Value in this release |
|---|---|
| Product dollar ceiling | Unset. CR-006 remains drifted. |
| Product token ceiling | Unset |
| Evaluation cap | $1 total for one policy question and one equipment reply. This is not a product control. EC-008 is not passed. |
| Completed-pair estimate | $0.0008476 list price for the earlier policy-and-equipment pair. Not an invoice. The interrupted attempt’s cost is unknown. |
| Hourly model counter | `DEMO_MODEL_CALLS_PER_HOUR` default 8, only when `DEMO_ACCESS_TOKEN` is set. Local launch leaves the token empty, so the counter is off. |
| Model name | `gemini/gemini-3.5-flash-lite`. Temperature 0 on the two live tasks. |
| 2026-12-09 equipment readings | 808 and 816 total tokens. No dollar amount was returned. Not an invoice. EC-008 is not passed. |
| CI | No provider call and no key |

### 6. Observability

**Per request.** The case record is the MVP trace: event id, hire id, actor, time, route, rule result, evidence, and plan version. When `ONBOARDING_TRACE_DIR` is set, `onboarding/usage.py` can also write model name, prompt tokens, completion tokens, total tokens, latency, stop reason, and tool calls, with the provider key removed. This release leaves the variable unset, so that file is not written. The server still prints listen and request lines. A live model call can print a token-count line. It does not print the key.

**Aggregate.** No dashboard is deployed. The SAD aggregate record is the results sheet: resolution time, human messages, unnecessary follow-ups, unresolved day-one conditions, timing, and usage when it exists. Estimated cost stays separate from billed spend. A live dashboard is P1 and is listed under Future Work.

**Business mapping.** Event success and the four readiness tasks correspond to unresolved day-one conditions. A held plan that becomes active without the HR approval path is a control failure. This evaluation does not claim time saved or money saved.

**Thresholds to watch by hand.** Acknowledgment at 2 seconds, and a result or visible failure at 60 seconds, are PRD planning targets. The localhost acknowledgment time is not a production baseline. An estimated policy-plus-equipment pair above the $1 evaluation cap would miss that evaluation cap. It is not an invoice and it is not a product ceiling.

### Outcome Document

- **Before metric:** Unresolved day-one conditions and coordination effort. The PRD says this has not been measured. The before value is “unmeasured.”
- **Auditable control:** CR-002 and BR-6. A possibility is not readiness. Ready requires completed policy acknowledgment, a valid IT equipment commitment that has not been revoked, a manager-confirmed meeting for the current start date, and training assigned with a valid deadline.
- **Measurement owner:** An independent reviewer records the Week 6 sheet. Joey is the product owner.
- **When the after metric will be recorded:** At the Week 6 demonstration, from D1 through D12. EC-008 remains not passed at that reading.
- **Reuse note:** The same control and the same unmeasured before value apply to a later local demonstration. They do not authorize a public host or a new model. A model or prompt change needs the rollback criterion below before the swap.

### 7. Rollback

**Model or prompt change.** The model name stays `gemini/gemini-3.5-flash-lite`. This maintenance release changes the equipment-reader instructions in `onboarding/config/reply_tasks.yaml`. Those instructions define an explicit commitment, a delivery estimate, a possibility, and a revocation, and they say a weekday alone is not a date. Python still decides the fact. Rollback restores the previous copy of that task file and the previous suggestion strings in `workspace/src/main.js`, then reruns the deterministic equipment tests. Do not run a paid call from CI to perform that replay. The recorded gate for this change is 69 tests with no provider call and two live equipment readings with no retries. There is no second model that invents a fact.

**Deployment rollback.**

1. From the repository root, run `docker compose down`. Omit `-v` so `capstone_onboarding-sqlite` remains.
2. Check out the last known-good revision of `Dockerfile`, `docker-compose.yml`, `requirements.lock`, and the application tree.
3. Run `docker compose build` and `docker compose up`.
4. Request `GET http://127.0.0.1:8000/health` and confirm `"status": "ok"`.
5. Read one stored hire with `GET /hires/{hire_id}` if the volume was kept.

The image tag `onboarding-local:sprint-5` is overwritten by the next build. Rollback is a rebuild from the previous revision, not a second published tag. `docker compose down -v` deletes the case volume. Use it only when the cases should be discarded.

**Backup.** Stop the container, copy `/data/onboarding.sqlite` out of `capstone-onboarding-1`, and start the container again. Keep that copy outside the repository.

```
docker compose stop
docker cp capstone-onboarding-1:/data/onboarding.sqlite ./onboarding-backup.sqlite
docker compose start
```

**Recovery.** Stop the container, copy the backup back to `/data/onboarding.sqlite`, and start again. The process user is uid 10001. If the copied file is not readable by that user, the health check returns unavailable. This copy does not touch `onboarding/data/onboarding.sqlite`.

**Manual launch and check.** From the repository root, with Docker running. Put `GEMINI_API_KEY` in `.env` or the environment only when a model route will be used. Leave `DEMO_ACCESS_TOKEN` empty.

```
docker compose build
docker compose up
curl -sS http://127.0.0.1:8000/health
docker compose down
```

A token-free start should report `"status": "ok"` and `"demo_lock": false`. `docker compose ps` should show `127.0.0.1:8000->8000/tcp`. After an intake, `GET /hires/{hire_id}` returns the case. Refreshing the browser clears the on-screen case and leaves the database row in place.

**GitHub check.** The push to `main` at commit `0b1546ed` has run. Lint, Test, and Build succeeded. The Actions page should show those three jobs and no deploy job. That success is the previous run. It does not validate this maintenance release. A new push has to run the same three jobs. A green run does not start Compose on this computer and does not create a public host. Launch remains the manual commands above. This documentation turn did not rebuild the image.

### Future Work

These items are outside the local MVP. They are not part of this release.

- Server-side authentication, protection of case reads, and a restricted CORS policy before any public host.
- A product dollar and token ceiling, a denied-call record, and decision times from a server clock.
- A dependency vulnerability scan, a `pyproject.toml` with `uv.lock`, and GitHub Action pins by commit SHA.
- A Playwright baseline after human judgment, then a visual CI job.
- An aggregate dashboard. The current aggregate record is the results sheet.
- Enterprise identity, SSO, concurrent operators, multi-region hosting, and real employee data.
- A live P1 evaluation and a billing export if verified spend is required later. Do not make another model call only to fill the interrupted attempt.

## Sources

- `project-context/2.build/qa.md`. Final local pass, 2026-12-08. 64 tests in 0.953s. Functional MVP verdict: pass. EC-008 not passed. UX-112 Blocked chip not rendered. Equipment-reader check, 2026-12-09: 69 tests in 1.063s, then two live readings with no retries.
- `project-context/2.build/evals.md`. Section 9 results and Production Monitoring Recommendations.
- `project-context/2.build/security.md`. Local-demonstration approval and the control-register evidence.
- `project-context/2.build/sad.md`. Pattern Decision, Control Register, Production Shape, §5, and §10.
- `project-context/1.define/prd.md`. MVP scope, local infrastructure, and the Week 6 demonstration.
- `project-context/2.build/backend.md`, `frontend.md`, `integration.md`, and `ux-review.md`.
- `aamad.config.yml` and `.cursor/templates/aamad-config-template.yml`.
- `.env.example`, `requirements.txt`, `requirements.lock`, `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.github/workflows/ci.yml`.
- `onboarding/server.py`, `onboarding/router.py`, `onboarding/demo_guard.py`, `workspace/src/main.js`.
- Operator validation on 2026-12-07 and the read-only hire retrieval the same day. Local unittest, `compileall`, and `tabnanny` on 2026-12-08.
- GitHub Actions run 47998278637 on commit `0b1546ed05db0ea81c14e346b901fe55ca86626c`. Lint, Test, and Build concluded `success` on 2026-12-08.
- `setup.md` is absent.

## Assumptions

- `project-context/2.build/sad.md` is the architecture for this release.
- Local Compose is simulated production only as a repeatable launch on this computer. It is not an uptime SLA.
- The two stored Riley Chen cases, `H-1001` and `H-1002`, are the intake evidence from the 2026-12-07 container check. Both remained readable after the browser was refreshed. Later QA hires used a temporary database that was removed.
- The $1 figure is an evaluation cap. It is not CR-006.
- `ux-review.md` is the 2026-12-08 rendered review of the live workspace. It is not a Playwright baseline. The final QA pass is the later evidence for equipment, Ready, and the start-date change.
- `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolution is `aamad.config.yml` and the image setting `crewai`.
- This documentation turn did not rebuild `onboarding-local:sprint-5`. Launch from this tree still runs `docker compose build` before `docker compose up`. The last GitHub build is commit `0b1546ed`.

## Open Questions

- Product spend, `max_rpm`, and a numeric CR-006 ceiling remain PRD Open Question 2.
- A dependency vulnerability scan is not required to close the local MVP. It is still not a passing control.
- CI for this maintenance release is pending. The last green GitHub run is commit `0b1546ed` on 2026-12-08. That commit does not contain the equipment-reader instructions, the current suggestion list, or the 69-test suite. It also does not contain the 2026-12-08 Case position workspace.
- Policy paraphrase coverage and a provider-wide circuit breaker stay with the SAD. They are not deployment questions.
- Whether to add `pyproject.toml` so a later change can produce `uv.lock`. The image does not need it.

## Audit

- **Timestamp:** 2026-12-07T20:01:04Z
- **Persona ID:** devops-eng
- **Action:** prepare-release
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset. Resolved from `aamad.config.yml` `runtime.target` and the adapter-registry default. Warning: the environment variable was not set.
- **Prompt trace:** Omitted. Gate status only. No product prompt and no secret.
- **Outcome:** QA gate met with scoped gaps. Security approved for the local demonstration only. Fly hosting rejected.

- **Timestamp:** 2026-12-07T22:18:45Z
- **Persona ID:** devops-eng
- **Action:** define-deploy
- **Resolved runtime:** crewai. The image and Compose file set it. The shell variable was unset.
- **Prompt trace:** Omitted. No product prompt and no secret.
- **Outcome:** Local Dockerfile, Compose file, ignore file, and hashed lock written. `fly.toml` removed. No container was started by that action.

- **Timestamp:** 2026-12-07T22:23:34Z
- **Persona ID:** devops-eng
- **Action:** sync-docs
- **Resolved runtime:** crewai
- **Prompt trace:** Omitted.
- **Outcome:** One approved sentence in `integration.md`. Fly is not the release host.

- **Timestamp:** 2026-12-08T04:54:21Z
- **Persona ID:** devops-eng
- **Action:** configure-cicd
- **Resolved runtime:** crewai
- **Prompt trace:** Omitted. No product prompt and no secret.
- **Outcome:** `.github/workflows/ci.yml` added. Local `compileall`, `tabnanny`, and 64 tests passed. GitHub had not run the workflow.

- **Timestamp:** 2026-12-08T05:02:16Z
- **Persona ID:** devops-eng
- **Action:** document-deploy
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target` and the image setting. Warning: the environment variable was not set in the shell.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor for this artifact. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. This action writes the runbook and the hosting handoff. It does not include a product prompt or a secret.
- **Tool use:** Read the deploy template, the existing runbook, `submission/HOSTING.md`, `.env.example`, the workflow, and SAD sections 4 and 10. Read the Docker volume name `capstone_onboarding-sqlite`. Did not change application code, Compose, the Dockerfile, the workflow, or the lock. Did not call Gemini. Did not commit.
- **Outcome:** Runbook completed on the template headings, with completed and pending validation separated. `submission/HOSTING.md` now describes local Compose. The 2026-11-26 Fly instructions are withdrawn.

- **Timestamp:** 2026-12-08T06:00:34Z
- **Persona ID:** devops-eng
- **Action:** document-deploy
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target` and the image setting. Warning: the environment variable was not set in the shell.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor for this artifact. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. This action records the completed GitHub Actions run. It does not include a product prompt or a secret.
- **Tool use:** Read the GitHub Actions run 47998278637 and its three jobs. Did not change application code, Compose, the Dockerfile, the workflow, or the lock. Did not call Gemini. Did not commit.
- **Outcome:** The runbook now records Lint, Test, and Build as successful on the Sprint 5 push to `main`. EC-008 remains not passed. Security approval remains local-only. The workflow still does not deploy.

- **Timestamp:** 2026-12-08T16:25:00-08:00
- **Persona ID:** devops-eng
- **Action:** prepare-release, document-deploy
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target`. Warning: the environment variable was not set in the shell.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor for this artifact. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. This action reconciles the runbook with the final QA report. It does not include a product prompt or a secret.
- **Tool use:** Read `qa.md`, `ux-review.md`, the user guide, and the existing runbook. Did not change application code, Compose, the Dockerfile, the workflow, or the lock. Did not call Gemini. Did not commit.
- **Outcome:** Release scope now includes the final Case position workspace. The validation ledger separates the previous GitHub success, the latest local QA pass, the earlier live-model approval, and the pending CI run for the uncommitted final tree. UX-112 remains an untested page scenario, not a defect. EC-008 and local-only security approval remain.

- **Timestamp:** 2026-12-09T14:30:00-08:00
- **Persona ID:** devops-eng
- **Action:** prepare-release, document-deploy
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. Resolved from `aamad.config.yml` `runtime.target`. Warning: the environment variable was not set in the shell.
- **Model / temperature / max_tokens:** Grok 4.7 via Cursor for this artifact. Temperature and max_tokens were not set by this persona. No application model call was made.
- **Prompt trace:** Omitted. This action records the maintenance release. It does not include a product prompt or a secret.
- **Tool use:** Read `qa.md`, `frontend.md`, the runbook, the user guide, `README.md`, `integration.md`, `submission/ASSIGNMENT.md`, and `submission/HOSTING.md`. Did not change application code, Compose, the Dockerfile, the workflow, or the lock. Did not call Gemini. Did not commit.
- **Outcome:** The runbook keeps the 2026-12-08 functional MVP pass and run 47998278637 as earlier evidence. It records the 69-test suite, the two live equipment readings, the equipment-reader rollback, and pending CI for this maintenance release. EC-008 remains not passed. The image was not rebuilt.
