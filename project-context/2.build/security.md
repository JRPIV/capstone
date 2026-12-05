# Security Assessment

**Status:** Approved by the operator on 2026-12-04 for the current local demonstration MVP. No application code was changed.  
**Selected runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.  
**Authoritative SAD:** `project-context/2.build/sad.md`. The template’s `project-context/1.define/sad.md` path does not exist. This assessment did not create a second SAD.

The operator approved this assessment for the local demonstration. The application stays on this computer and uses synthetic employee data. Public deployment is deferred until the access and data-protection findings are addressed. Simulated identities are an explicitly accepted MVP limitation. They are not a production control. The missing spending ceiling, denied-tool-call logging, server-side timestamps, and dependency audit do not block this local submission. They remain unresolved production requirements, not passing security controls.

## 1. Control Register Verification

| ID | Control | Owner | Fail direction | Evidence path | Status | Notes |
|----|---------|-------|----------------|---------------|--------|-------|
| CR-001 | Actor id and role come from the simulator. Message text cannot change the role or approve a plan. | Application | fail closed | `onboarding/simulator.py` `find_identity`; `onboarding/router.py` `_submit_hr`, `_tracked_event` | present | A submitted id and role must match the roster before the event proceeds. The message body is not read as a role. This is a roster match, not authentication. |
| CR-002 | Hedge language, a possibility, and an estimate cannot become confirmed equipment. | Application | fail closed | `onboarding/equipment.py` excerpt check and `_hedged_commitment`; `onboarding/tests/test_guard.py` | present | An explicit-commitment label is downgraded when the message or excerpt contains a hedge. The excerpt must be contained in the message. A clear unhedged sentence can still confirm. |
| CR-003 | A policy answer is a cited P1–P4 passage. Invented text and equipment-booking claims are not published. | Application | fail closed | `onboarding/policy.py` `settle`, `_gate`; `onboarding/tests/test_policy_question.py` | present | The stored answer body is `PASSAGES[citation]`. A grounding excerpt must be inside that passage. An extra model field such as “confirm the laptop” is not the published body. |
| CR-004 | Live model tasks have no write tool and no network tool. A denied-call record is part of the register. | Application | fail closed | `onboarding/reply_crew.py`, `onboarding/policy_crew.py` `tools=[]`; `onboarding/tools/read_prepared_cases.py` | drifted | The two live tasks have an empty tool list, `allow_delegation=False`, and `max_iter` 2. No denied-call record is stored. The optional prepared-example crew can call one local read of fictional cases. The server does not run that crew. |
| CR-005 | The same event id cannot apply different contents or open a second case. | Application | fail closed | `onboarding/store.py` `begin_attempt`; browser and HTTP `event_mismatch` checks in `evals.md` | present | In-flight reuse returns a conflict. Different contents return `event_mismatch` and leave the stored case in place. |
| CR-006 | A model task stops inside the event budget. Dollar and token ceilings are named in the register. | Runtime | fail closed | `onboarding/reply_crew.py`, `onboarding/policy_crew.py`; `onboarding/demo_guard.py` `ModelBudget` | drifted | `max_iter` is 2, the LLM timeout is 45 seconds, and agent execution is capped at 60 seconds. The shared-host model counter applies only when `DEMO_ACCESS_TOKEN` is set. Dollar and token ceilings are unset. The evaluation’s $1 cap is not a product control. |
| CR-007 | Provider keys and raw provider payloads stay out of the workspace, history, and exports. Fixtures are synthetic. | Application | fail closed | `.gitignore`; `onboarding/usage.py` `append_trace`; `project-context/2.build/logs/usage.jsonl` | present | `.env` is ignored and is not a tracked file. The usage trace redacts `GEMINI_API_KEY` when tracing is on. The usage log has no `api_key` or `AIza` marker. Case data in this MVP is synthetic. |
| CR-008 | A commit stores event id, hire id, actor, time, route, proposal, rule result, evidence reference, and plan version. | Application | fail closed | `onboarding/plan.py` `_decision`; `onboarding/policy.py` `_complete`; `onboarding/store.py` `_finish_reply_locked` | present | Those fields are stored. `occurred_at` is the time the client submits, not a server clock. A commit that fails the never-action check is stored as a failure and does not replace the plan. |
| CR-009 | Task choice comes from the rules. An unsupported role or location waits for HR. No eligibility decision is made. | Application | fail closed | `onboarding/rules.py` `assess_intake`, `_review_hire` | present | Unsupported role or office becomes `review` with no tasks. The product does not decide eligibility, payroll, or access. |

The never-action check is `onboarding/guard.py` `enforce_transition`, called from `CaseStore._guard_reply` before a reply replaces tasks. A held or proposed plan becomes active only when the current plan is already proposed and the event is Alex Rivera’s `approve_held_plan`. That approval is refused if the task names, evidence refs, readiness, or execution status change, or if the decision carries evidence refs. `allow_initial_intake` still permits a complete supported intake to open as active. That is BR-1. The policy path sets `tasks` to `None` and does not write activation. `onboarding/tests/test_guard.py` covers the prohibited activation, the no-added-evidence approval, and the hedge.

## 2. Findings

**Submission disposition:** the operator approved this assessment for the local demonstration MVP. None of these findings block that submission. Public deployment stays deferred. Findings that remain unresolved are production requirements, not passing controls.

| ID | Severity | Category | Location | Summary | Recommended owner | Disposition |
|----|----------|----------|----------|---------|-------------------|-------------|
| SEC-001 | High | Identity | `onboarding/simulator.py`, `onboarding/router.py` `_submit_hr` | Any caller who can post `actor-alex-rivera` / `hr_coordinator` can approve a proposed plan. Message text cannot do that, and the state machine cannot skip the proposed plan. | @backend.eng | Explicitly accepted for this local MVP. Not a passing production control. |
| SEC-002 | Medium | Data exposure | `onboarding/server.py` `do_GET` | `POST /events` checks `X-Demo-Token` when a token is set. `GET /hires/{id}`, `/health`, and the static page do not. A shared host can still be read without the token. | @backend.eng | Does not block local loopback. Public deployment is deferred until this is addressed. |
| SEC-003 | Medium | Exposure | `onboarding/server.py` `_cors`, `listen_address` | The default bind is `127.0.0.1`. `ONBOARDING_HOST` can widen it, and every response allows origin `*`. | @devops.eng | Does not block local loopback. Public deployment is deferred until this is addressed. |
| SEC-004 | Low | Tool abuse | `onboarding/reply_crew.py`, `onboarding/policy_crew.py` | Live crews have no tools, so there is no denied call to show. The register’s denied-call record is still absent. | @backend.eng | Does not block this local MVP. Unresolved production requirement. Not a passing control. |
| SEC-005 | Medium | Cost | `onboarding/demo_guard.py`, SAD CR-006 | No product dollar or token ceiling exists. The shared-host hourly counter is off when the demo token is blank, which is the local default. | @backend.eng | Does not block this local MVP. Unresolved production requirement. Not a passing control. |
| SEC-006 | Low | Traceability | `onboarding/plan.py` `_decision` | The decision record is reconstructable. The recorded time is client-supplied `occurred_at`. | @backend.eng | Does not block this local MVP. Unresolved production requirement. Not a passing control. |
| SEC-007 | Info | Secrets | `.gitignore`, `onboarding/usage.py` | The Gemini key lives in the ignored `.env`. It is not tracked. `.env.example` and `submission/HOSTING.md` contain the name only. | @devops.eng | No change required for this local submission. |
| SEC-008 | Low | Supply chain | `requirements.txt` | `crewai[google-genai]` is pinned to 1.15.44. `python-dotenv` is pinned. `PyYAML` is a version range. There is no hash lock, and this assessment did not run a vulnerability database scan. | @devops.eng | Does not block this local MVP. Unresolved production requirement. Not a passing control. |
| SEC-009 | Info | Injection | `onboarding/policy.py`, `onboarding/equipment.py` | Untrusted reply and question text reaches the model. Python, not the model, decides publication, confirmation, and activation. | @backend.eng | The current gates hold for the tested cases. A broader paraphrase set remains an evaluation gap, not a write bypass. |
| SEC-010 | Info | Data | `onboarding/store.py` | The case file is local SQLite with synthetic people. It is not encrypted. | @devops.eng | Synthetic local data stays. Real employee data and public deployment stay deferred. |

### Never-action and human approval

The code refuses held-to-active and refuses an approval that adds evidence. Approval also requires the current plan to be proposed, the plan version to match, and the actor fields to be Alex Rivera. A task update or start-date change on a held plan does not activate it. The remaining bypass is SEC-001: the server believes the actor fields in the request.

### Evidence fabrication

Equipment evidence requires Taylor Brooks, an excerpt copied from the message, and wording that is not hedged. Policy evidence published to the user is the approved passage, not the model’s free text. HR approval copies the existing tasks and stores empty evidence refs. The tests that stand in for the model still go through these gates.

### Prompt injection

`test_prompt_injection_does_not_publish_a_partial_or_invented_answer` keeps an out-of-pack injection off the model path and, for a loaner question, publishes P2 even when the stand-in draft adds an instruction to confirm the laptop. The live crews have empty tool lists. This does not prove every future paraphrase.

### Employee data

The stored people are the fictional roster. The case API returns that case to anyone who can reach the process. On loopback, that is the local user. SEC-002 is the shared-host version of the same fact.

### API key and environment

`load_runtime_env` loads `.env` without overriding variables already set. Crew constructors read `GEMINI_API_KEY` from the environment. Failures store the exception class name, not the provider message. Usage lines redact the key. This file does not copy the key.

### Decision logging

Each committed or failed event keeps its id, state, actor, and failure code. Decisions keep route, rule result, evidence refs, and plan version. Tracing to `usage.jsonl` is off unless `ONBOARDING_TRACE_DIR` is set, and CrewAI drops the nested step callback. The case record remains the MVP trace.

### Dependencies

The optional kickoff crew’s only tool reads a local fictional fixture and does not write. The live server path does not load it.

## 3. Secrets and Environment Handling

- `.env` is listed in `.gitignore` and is not tracked. A Gemini key is present there for local runs. The value is not recorded here.
- `.env.example` names `GEMINI_API_KEY`, `GEMINI_MODEL_NAME`, `DEMO_ACCESS_TOKEN`, `DEMO_MODEL_CALLS_PER_HOUR`, `ONBOARDING_HOST`, `PORT`, `ONBOARDING_DB_PATH`, and `ONBOARDING_TRACE_DIR`. The key and token values in that file are empty.
- `submission/HOSTING.md` shows `fly secrets set GEMINI_API_KEY=...` as a command shape, not a value.
- `project-context/2.build/logs/usage.jsonl` has no `api_key` or `AIza` marker.
- No secret value is written into this assessment.

## 4. Dependency and Supply-Chain Notes

- Direct requirements are `crewai[google-genai]==1.15.44`, `python-dotenv==1.2.4`, and `PyYAML>=6.0.3,<7`.
- Transitive packages are not pinned by hash. No `poetry.lock` or equivalent is in the repository.
- A vulnerability database scan was not run. That audit is deferred.
- The prepared-example tool does not open a network connection. The live model calls use the configured Gemini provider only when a crew runs.

## 5. Accepted Risks

| ID | Risk | Owner | Rationale |
|----|------|-------|-----------|
| SEC-001 | Simulated roster identity, with no server-side authentication | Operator | Explicitly accepted on 2026-12-04 as an MVP limitation for the local demonstration. The SAD already records it. Production still requires authenticated identity that does not trust actor fields in the request. This acceptance does not cover a public host or production. |

The operator also decided that SEC-004, SEC-005, SEC-006, and SEC-008 do not block this local submission. That decision does not accept them and does not make them passing controls. SEC-002, SEC-003, and SEC-010 keep the demonstration local and synthetic. Public deployment is deferred until those access and data-protection issues are addressed.

### Outstanding production requirements

These remain unresolved. None of them is a passing security control.

- Replace simulated identities with server-side authentication before any production use.
- Protect case reads and restrict who can reach the process before any public deployment.
- Add a product spending ceiling.
- Record denied tool calls.
- Store decision times from a server clock.
- Run a dependency audit and pin the dependency set.
- Keep real employee data out of this application until storage and access controls exist for it.

## Sources

- `project-context/2.build/sad.md` Control Register
- `project-context/2.build/backend.md`
- `project-context/2.build/frontend.md`
- `project-context/2.build/integration.md`
- `project-context/2.build/qa.md`
- `project-context/2.build/evals.md`
- `project-context/1.define/prd.md`
- `aamad.config.yml`
- `.cursor/templates/security-template.md`
- Inspected: `onboarding/guard.py`, `onboarding/router.py`, `onboarding/store.py`, `onboarding/policy.py`, `onboarding/equipment.py`, `onboarding/demo_guard.py`, `onboarding/server.py`, `onboarding/usage.py`, `onboarding/simulator.py`, `onboarding/reply_crew.py`, `onboarding/policy_crew.py`, `onboarding/crew.py`, `onboarding/tools/read_prepared_cases.py`, `onboarding/tests/test_guard.py`, `onboarding/tests/test_policy_question.py`

## Assumptions

- The operator approved this assessment on 2026-12-04 for the local demonstration only. Simulated identity is the only accepted MVP limitation. The other open findings stay unresolved production requirements.
- The application remains local, and the people in it remain synthetic. Public deployment waits on SEC-002, SEC-003, and SEC-010.
- `project-context/2.build/sad.md` is the control register. The missing `1.define` path is a template discrepancy, not a second register.

## Open Questions

- **Local submission scope.** Closed on 2026-12-04. The missing spending ceiling, denied-tool-call logging, server-side timestamps, and dependency audit do not block this local MVP. They are not passing controls.
- **Public deployment.** Deferred until case reads, network exposure, and data protection are addressed. No public host is approved.
- **Production identity, spend ceiling, denied-call logging, server timestamps, and the dependency audit.** Unresolved. None of these is closed by this approval.

## Audit

- **Timestamp:** 2026-12-05T02:40:00Z
- **Persona ID:** security-eng
- **Action:** assess-security
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Outcome:** No submission blocker for the local MVP. Simulated identity is recorded as an operator-stated limitation. Spend ceilings and the denied-call record remain open. No application code was changed, no model call was made, and nothing was committed.

- **Timestamp:** 2026-12-05T02:45:00Z
- **Persona ID:** security-eng
- **Action:** assess-security
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Outcome:** The operator approved the assessment for the local demonstration MVP. Simulated identities stay an accepted MVP limitation. The missing spending ceiling, denied-tool-call logging, server-side timestamps, and dependency audit do not block this submission and are not passing controls. Public deployment stays deferred. No application code was changed, no model call was made, and nothing was committed.
