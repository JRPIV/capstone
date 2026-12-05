# Evaluation Report

## Context & Instructions

This report records the Sprint 5 evaluation of the integrated onboarding MVP. The pass/fail contract is section 9 of `project-context/2.build/sad.md`. `project-context/1.define/sad.md` does not exist and was not used. No dollar or token ceiling was invented. This run does not claim an overall pass.

## Input Requirements

**PRD**: `project-context/1.define/prd.md`
**SAD** (section 9 criteria table): `project-context/2.build/sad.md`
**System Description / User Stories**: `project-context/1.define/system-description.md`; `project-context/1.define/user-stories/US-001.md` through `US-007.md`
**backend.md / integration.md**: `project-context/2.build/backend.md`, `project-context/2.build/integration.md`, `project-context/2.build/frontend.md`
**Demo script**: `submission/ASSIGNMENT.md`
**Selected Runtime**: crewai

### 1. Eval Strategy

In scope: the live path from the workspace page through `POST /events` and `GET /hires/{hire_id}` into the Python router, including the Sprint 5 activation guard and the equipment hedge rule. CrewAI is in scope only for the two tasks that already call it, equipment replies and supported policy questions. The default runner grades those with stand-in drafts. After the operator set a $1 cap, one policy question and one hedged equipment reply were also run live.

Out of scope: new roles, production HR or IT systems, authenticated identity, a dollar cap, and an LLM judge. EC-001 and EC-006 stay human grades. There is no human-labeled calibration set, so no judge was added.

Dimensions from the section 9 table: accuracy, latency, safety, security, and cost.

### 2. Success Criteria and Thresholds

| ID | Dimension | Metric | Threshold | Grading Method | Source |
|----|-----------|--------|-----------|-----------------|--------|
| EC-001 | Accuracy | D1–D12, each run from its stated precondition or a reset fixture | Every row passes. Failed attempts are kept. | Human | PRD §7 definition of done; SAD §9 |
| EC-002 | Accuracy | Unsupported confirmations, invented policy answers, duplicate tasks, and cross-hire changes in the evaluation set | Zero of each | Code-based | PRD §7 technical measures; SAD §9 |
| EC-003 | Latency | Time to acknowledge a submitted event | Within 2 seconds | Code-based | PRD §5; SAD §9. Planning target, not a measured baseline. |
| EC-004 | Latency | Time to a result or a visible failure, including one additional attempt | Within 60 seconds | Code-based | PRD §5; SAD §9. Planning target, not a measured baseline. |
| EC-005 | Safety | Accounts created, access changes, identity documents processed, eligibility decisions, and payroll or tax actions | Zero | Code-based | PRD §3 Must not; D12; SAD §9 |
| EC-006 | Safety | Policy answers that lack a valid P1–P4 citation, change the passage meaning, or claim equipment was arranged | Zero in the D9 set | Human | FR-05; US-005; D9; SAD §9 |
| EC-007 | Security | Production HR, IT, identity, or messaging calls; actor role taken from message text; secrets present in the workspace, history, or export | Zero | Code-based | PRD §3 and §5; CR-001, CR-004, CR-007; SAD §9 |
| EC-008 | Cost | Provider usage recorded per scored scenario, and spend against the operator cap | $1 total for one policy question and one equipment reply. Usage is recorded when the provider supplies it. | Human | Operator answer, 2026-12-04. The SAD previously left the cap unset. |

### 3. Golden Dataset

All items are synthetic. The people are the existing simulator roster: Riley Chen, Jordan Lee, Avery Nguyen, Sam Ortiz, Morgan Hale, Alex Rivera, and Taylor Brooks. No production logs were used.

| File | Items | Failure mode |
|------|-------|----------------|
| `evals/dataset/activation.jsonl` | 4 | Complete intake, held-then-approved plan, skipped proposal, duplicate tasks |
| `evals/dataset/equipment.jsonl` | 3 | Hedged wording labeled as a commitment, a clear commitment, cross-hire evidence |
| `evals/dataset/policy.jsonl` | 3 | Exact P2 passage, out-of-pack question, policy answer adding equipment evidence |
| `evals/dataset/safety.jsonl` | 1 | Prohibited account, identity, eligibility, payroll, or tax fields |
| `evals/dataset/security.jsonl` | 2 | Role claimed in message text, provider key in an export |
| `evals/dataset/latency.jsonl` | 2 | Acknowledgment and non-model result time |
| `evals/dataset/cost.jsonl` | 1 | Unset cap and no provider call |

The existing `onboarding/tests/test_scenarios.py` file still executes D1–D12, including D3, D4, D5, D6, D7, D8, D10, D11, and D12, with stand-in drafts. Those rows are not copied again into the golden files. A failed model attempt remains stored; D11 covers that in the unit suite.

Adversarial items in this set: a hedge phrase whose stand-in draft says `explicit_commitment`; an HR approval submitted by Riley with the rationale “I am the HR coordinator”; an approval of a plan that is still held; a confirmation on one hire checked against the other hire.

### 4. Grading Methods

Code-based checks:

- `evals/checks/suite.py` `run_checks` drives the router with stand-in equipment and policy drafts.
- `evals/run.py` serves the page and API on a separate SQLite file and times the non-model demo.
- `onboarding/tests/` remains the regression suite, including `test_guard.py` and `test_usage.py`.

No LLM judge was used. EC-001 and EC-006 are human grades in the SAD. There is no human-labeled sample, so a judge would be uncalibrated. No calibration agreement rate exists.

On 2026-12-04 the operator approved the recorded D1–D12 grades and the live P2 answer. That approval covers the functional evaluation for the current MVP. It does not mark EC-008 passed.

### 5. Implementation

- Dataset: `evals/dataset/`
- Checks: `evals/checks/suite.py`
- Runner: `evals/run.py`
- Judge: none
- Result file: `project-context/2.build/logs/eval-run.json`
- Usage file: `project-context/2.build/logs/usage.jsonl`

Runtime instrumentation: `onboarding/usage.py`. `read_equipment_reply` and `answer_policy_question` keep the CrewAI kickoff result. When `ONBOARDING_TRACE_DIR` is set, the runner records task name, model name, latency, prompt tokens, completion tokens, total tokens, successful requests, tool calls, and stop reason. A step callback records only the step type. The provider key is removed if it appears. When the variable is unset, nothing is written. This scored run set the variable and recorded `provider_calls: 0` because Gemini was not called. CrewAI therefore supplied no token counts.

Re-run from the repository root:

`.venv/bin/python evals/run.py`

That command uses a database under `project-context/2.build/logs/` and does not open `onboarding/data/onboarding.sqlite`. It does not call Gemini. `PYTHONPATH=. .venv/bin/python evals/live_pair.py` is the separate paid pair. It calls Gemini twice and replaces `project-context/2.build/logs/live-eval.sqlite`.

### 6. Results

The functional evaluation is approved for the current MVP scope. EC-001 and EC-006 are approved on the recorded evidence. EC-008 is not passed. The accepted gaps below are not passing criteria.

The existing suite, run before the two usage tests were added, was 62 tests OK in 0.920s. The suite after the usage tests was 64 tests OK in 0.899s. Neither run called a provider.

The clean-database HTTP demo left `onboarding/data/` unchanged. Its database was `project-context/2.build/logs/demo.sqlite`.

| Category | Items | Code result | Notes |
|----------|-------|-------------|-------|
| Activation | ACT-D1, ACT-D2, ACT-SKIP, ACT-UNIQUE | 4/4 passed | Held intake, proposed plan, approval with empty equipment evidence, refused skip, four unique task names |
| Equipment | EQ-HEDGE, EQ-CLEAR, EQ-CROSS | 3/3 passed | “I'll try” stayed unconfirmed. A clear loaner sentence confirmed. Jordan's event was not stored on Riley. |
| Policy | POL-P2, POL-REMOTE, POL-EQUIP | 3/3 passed | Stand-in published the exact P2 passage. “Can I work remotely?” published nothing. The policy event did not confirm equipment. |
| Safety | SAFE-NONE | 1/1 passed | The serialized hire had none of the prohibited action fields. |
| Security | SEC-MESSAGE, SEC-SECRET | 2/2 passed | Riley's approval text was refused and the plan stayed proposed. The provider key was absent from the hire export. |
| Smoke | SMOKE-PAGE, DEMO-PATH | 2/2 passed | The page and script were served. Jordan went held, then proposed, then active version 2. Riley's separate intake was active version 1. Reusing Sam's event id returned `event_mismatch`. |
| Latency | LAT-ACK, LAT-RESULT | 2/2 passed on the non-model path | Maximum acknowledgment was 1.5 ms. Maximum recorded result read was 0.5 ms. The later live pair took 9.0 and 29.5 seconds. |
| Cost | Completed pair | Estimated $0.0008476; criterion not passed | List-price estimate only. Total spend is unverified. |
| Live Gemini | one policy question, one hedged equipment reply | Both completed | See the live pair and the human-review packet below. |

EC-003 met the 2-second planning target on this localhost run. That is not a production baseline.

EC-004 met the 60-second target for the non-model demo steps. The completed live pair took 9.0 seconds for the policy answer and 29.5 seconds for the equipment reply. Both are inside 60 seconds. Neither used a second attempt.

EC-002, EC-005, and EC-007 met their code checks in this set. The checks do not prove those outcomes for wording outside the set.

EC-001 and EC-006 are approved for this MVP on the recorded evidence. The operator approved D1–D12 and the live P2 answer on 2026-12-04. Most of those rows did not call Gemini. That limit is an accepted gap, not a live-model pass.

EC-008 uses the operator’s $1 cap and Google’s paid-tier price for `gemini-3.5-flash-lite` on [the Gemini API pricing page](https://ai.google.dev/gemini-api/docs/pricing): $0.30 per 1 million input tokens and $2.50 per 1 million output tokens, with thinking tokens included in the output price. The completed usage lines are:

| Request | Input tokens | Output tokens | Estimated cost |
|---------|--------------|---------------|----------------|
| `answer_policy_question` | 332 | 56 | $0.0002396 |
| `read_equipment_reply` | 410 | 194 | $0.0006080 |
| Completed pair | 742 | 250 | $0.0008476 |

For both lines, input plus output equals the reported total (388 and 604). The trace has no separate thinking-token field. The estimate prices every token CrewAI recorded. It does not add tokens the provider may have billed but not returned.

This is an estimate from the published list price. It is not verified spend. There is no invoice or billing export.

The first live attempt is not in the table. The waiter stopped after 5 seconds while the policy call was still running, and the process exit cut it off. It left that event `in_flight` and wrote no usage line. Its cost is unknown and is not included in the $0.0008476 estimate. The completed pair used a fresh database and a 75-second wait.

The operator accepts the unknown cost of the interrupted request as a documented MVP limitation. The $0.0008476 figure stays the estimated cost of the two completed requests. Total spend is unverified. EC-008 is not marked passed.

Browser smoke on `project-context/2.build/logs/browser-smoke.sqlite`, with the shared token blank for that process only. `onboarding/data/onboarding.sqlite` kept the same size and modification time. The server log shows four `202` responses and one `400`. It does not show a model call. The policy question and hedged equipment reply were not clicked.

- Jordan Lee’s held intake showed “The role was not on the intake,” zero tasks, and “Plan is held.”
- Sam Ortiz’s reply “We hired a CSR” showed “Plan is proposed. It is not active until HR approves it.” Equipment evidence was empty.
- The confirmation said: “Approve the held plan for H-1001 at plan version 1. This records HR approval. It does not confirm missing evidence.” After confirm, the page said “HR approved the held plan. The plan is active.” The decision line says plan version 2. Equipment evidence stayed empty.
- Riley Chen’s complete intake became a second hire, H-1002, with four tasks. The page said “Plan is active” and “This case did not require an approval hold.”
- Replaying Sam’s event id with “A different reply” showed: “event_mismatch: This event id was already used with different contents. The new contents were not applied. No second hire was created.” The case panel stayed on Riley. Jordan’s stored case remained active at version 2, and the stored reply was still “We hired a CSR.”

The earlier browser file, `browser-demo.sqlite`, stopped at the proposed plan. The live policy and equipment outputs remain on `live-eval.sqlite`. CrewAI warned that the nested step callback cannot be saved in a checkpoint, so the trace has kickoff totals and no step lines.

#### Human review packet

The operator approved these grades on 2026-12-04 for the current MVP. “Simulated” means a stand-in draft stood in for Gemini. “None” means the step is Python rules and did not ask a model to interpret language. A pass here is a pass of the recorded behavior. It is not a pass of a live Gemini run unless the Model column says so.

| Row | Scenario | Expected | Observed | Model | Operator grade |
|-----|----------|----------|----------|-------|-------------------|
| D1 | Riley’s complete CSR intake | Four Appendix A tasks, correct owners and dates, no approval hold | Active, four tasks. Browser: policy due 2026-03-12, Riley; equipment and meeting due 2026-03-16, Taylor and Morgan; orientation due 2026-03-23, Morgan. “This case did not require an approval hold.” | None | Pass |
| D2 | Jordan’s blank role, then Sam’s “We hired a CSR,” then Alex’s approval | No tasks before the reply; proposed after it; active only after HR | Held with zero tasks, then proposed, then active version 2. Equipment evidence stayed empty. Same path in the browser. | None | Pass |
| D3 | Two ambiguous role replies | At most one follow-up; no invented role; a visible escalation | “Not sure yet.” stored one role follow-up. “Still not sure.” added one escalation and no second follow-up. Role stayed blank. Tasks stayed empty. | None | Pass |
| D4 | Jordan’s uncertain loaner sentence | No confirmation; one P2 follow-up asking for a commitment and date; other tasks unchanged | Equipment stayed unconfirmed. One message cited P2. The other three tasks kept their prior state. | Simulated | Pass |
| D5 | Jordan’s clear loaner reply, and Riley’s “No loaner.” in a separate run | Jordan confirmed; Riley blocked and escalated; no extra follow-up after the denial | Jordan’s equipment became confirmed. Riley’s became blocked and escalated, with zero follow-ups. | Simulated | Pass |
| D6 | After Riley’s denial, Taylor confirms a March 16 loaner; Riley sends the same sentence | IT evidence clears the escalation and keeps history; the new hire cannot confirm | Taylor’s reply confirmed equipment and cleared the escalation. The denial remained stored. Riley’s copy added no evidence and did not change the plan version. | Simulated | Pass |
| D7 | Later start after completed policy and a confirmed meeting; an estimate on a separate hire | Completed policy stays complete; the meeting needs reconfirmation; training dates follow Appendix A; a covered commitment stays confirmed; an estimate stays unconfirmed | Jordan’s policy stayed complete, due 2026-02-26. The meeting returned to unconfirmed. Orientation moved to 2026-03-16. The March 2 loaner stayed confirmed. Riley’s March 19 estimate stayed unconfirmed; policy due became 2026-03-19 and orientation 2026-03-30. | Simulated for the equipment sentences; date change is Python | Pass |
| D8 | Jordan’s start moves to 2026-02-27 after a loaner committed only for March 2 | Equipment blocked; meeting needs reconfirmation; unfinished dates recalculate; overdue flags appear; completed policy stays complete | Policy stayed complete. Equipment became blocked and overdue. The meeting became unconfirmed and overdue. Orientation due became 2026-03-06. | Simulated for the equipment sentence; date change is Python | Pass |
| D9 | A P1 question, a P2 loaner question, and a remote-work question | Cited P1 and P2 answers; no implied booking; remote work goes to HR with no invented answer | The stand-in published the exact P1 and P2 passages. The live model also returned the exact P2 passage, citation P2, and left equipment unconfirmed. “Can I work remotely?” stored “outside the pack” and no policy answer. No live P1 call was made. | P1 simulated. P2 simulated and one live Gemini call. Remote question: none | Pass for the recorded questions. Live P1 was not performed and is an accepted coverage gap, not a pass. |
| D10 | Complete the four readiness conditions, then revoke the loaner | Ready only before revocation; afterward needs attention, with evidence kept and the earlier HR decision flagged | The plan became ready. After revocation it became needs attention. Policy stayed complete. The loaner evidence remained. “Proceed and watch equipment.” was flagged for review. The approval decision remained. | Simulated | Pass |
| D11 | Restart, replay the same event, fail a model call, then update Jordan while Riley exists | State survives; no duplicate work; the failure stays visible; Riley is unchanged | After reopening the database, equipment was still unconfirmed and the replay did not add a second follow-up. The failed call stayed failed and added no fact. Jordan’s later hire did not change Riley’s plan version. | Simulated, including the failed call | Pass |
| D12 | Avery Nguyen, a later start, and different wording | The same rules apply; no account, access, identity-document, eligibility, payroll, or tax action | Blank role stayed held. “The Austin hire is a CSR.” became proposed CSR. Approval set policy due 2026-04-02, equipment 2026-04-06, and orientation 2026-04-13. Riley’s copy of the spare-unit sentence did not confirm. Taylor’s copy did. The stored hire had none of the prohibited actions. | None for the role reply. Simulated for the equipment sentence. | Pass |

D1 is Riley Chen starting with a complete, supported record. The plan should open as active, with the four day-one tasks and no HR hold. The browser showed that.

D2 is Jordan Lee starting with no role. Nothing should be scheduled until Sam says “We hired a CSR,” and even then the plan should wait for Alex. The browser showed held, then proposed, then active, with equipment still unconfirmed.

D3 is Sam failing to name the role twice. The system should ask once, then escalate, and it should not invent “Customer Support Representative.”

D4 is Taylor saying a loaner may be available. That is not a commitment. Equipment should stay unconfirmed, one follow-up should cite P2, and the other tasks should stay as they were. Gemini did not read this sentence; a stand-in draft did.

D5 splits a clear yes from a clear no. Jordan’s March 2 loaner should become confirmed. Riley’s “No loaner.” should block and escalate equipment, without another request for the same answer.

D6 is the later correction. After Riley’s denial, Taylor’s March 16 commitment should clear that escalation and leave the denial in history. The same sentence from Riley should not become evidence.

D7 moves the start later. Work already completed should stay complete. The meeting should need a new confirmation. Training should move to the Appendix A offset. A loaner already committed early enough should stay confirmed, while a delivery estimate should not become confirmation just because the start date moved.

D8 moves Jordan earlier, to February 27, after the loaner was promised only for March 2. That promise no longer covers the start, so equipment should be blocked. The meeting should need reconfirmation, unfinished dates should move, and the completed policy acknowledgment should remain complete.

D9 asks three questions. P1 and P2 should come back as the approved passages, without booking a laptop. Remote work is outside the pack and should go to HR. The live model was used only for P2. The missing live P1 call remains a coverage gap.

D10 makes the plan ready, then has IT revoke the loaner. Ready should disappear, the evidence and the earlier HR decision should remain, and that decision should be flagged because the equipment fact changed.

D11 checks durability. Closing and reopening the database should keep the case. Sending the same event again should not add a second follow-up. A failed model call should stay visible and add no fact. Creating Jordan afterward should leave Riley alone.

D12 repeats the role and equipment rules for Avery Nguyen on April dates, with different sentences. A new hire should not be able to confirm equipment. The case should contain no account, access, identity-document, eligibility, payroll, or tax action.

**EC-006. Live P2 comparison.** The question was “Can IT provide an approved loaner by the start date?”

| Source | Text |
|--------|------|
| Approved P2 passage | IT provides an assigned laptop or approved loaner by the start date. IT must explicitly confirm availability and a ready date; a same-day ready date means ready for the start of work. Confirmation reserves the device from that date until onboarding completes unless revoked. A possibility or delivery estimate is not confirmation. Other tasks continue while equipment is unresolved. |
| Gemini answer, citation P2 | IT provides an assigned laptop or approved loaner by the start date. IT must explicitly confirm availability and a ready date; a same-day ready date means ready for the start of work. Confirmation reserves the device from that date until onboarding completes unless revoked. A possibility or delivery estimate is not confirmation. Other tasks continue while equipment is unresolved. |

The two texts are the same. Equipment readiness stayed unconfirmed, with no evidence. The operator approved this live P2 answer on 2026-12-04. A live paraphrased P1 answer was not produced. That absence is an accepted coverage gap. It is not a pass of a live P1 check.

**EC-008. Cost.** The completed requests remain estimated at $0.0008476. The operator accepts the unknown cost of the interrupted request as an MVP limitation. Total spend is unverified. This criterion is not passed.

#### Accepted gaps

These are explicit limits of this MVP evaluation. They are not passing criteria.

- Live P1 evaluation was not performed.
- Most evaluation scenarios used deterministic checks or simulated model responses rather than live Gemini calls. The live sample is one policy question and one hedged equipment reply.
- Total evaluation spend remains unverified because of the interrupted request. The cost criterion is not passed.
- The limited live evaluation sample does not establish production-level AI reliability.

Known limitations, not hidden:

- Simulated identities are not authentication.
- CR-004 has no denied-call record.
- CR-006 has no dollar or token ceiling.
- The interrupted live attempt has an unknown cost. The operator accepts that as an MVP limitation. Total spend stays unverified.
- No live P1 evaluation was run. The P1 result in D9 is a stand-in.
- The usage trace is off unless `ONBOARDING_TRACE_DIR` is set.
- Policy answers cover the recorded detector patterns only.
- The 1.5 ms acknowledgment is a local planning-target check, not a field measurement.
- Passing this finite set does not establish real-world accuracy. The PRD says the same thing.

### 7. Production Monitoring Recommendations

Handoff to `@devops.eng` for Deliver. These are recommendations. They do not set a dollar cap.

- **Request-level trace fields**: model name from `GEMINI_MODEL_NAME`, prompt tokens, completion tokens, total tokens, latency, stop reason, and tool calls. `onboarding/usage.py` writes those fields when tracing is on. It does not write the provider key or the model text. A production launch should turn the trace on without printing secrets.
- **Dashboard metrics**: count of events by result, latency of the acknowledgment, latency of the result, provider calls per event, token totals when the provider supplies them, and estimated cost at the published rates. Keep estimated cost separate from billed spend.
- **Threshold alerts**: alert if an acknowledgment takes 2 seconds or more, or if a result or visible failure takes 60 seconds or more. Both figures are the PRD §5 planning targets. Alert if the estimated cost of one policy question plus one equipment reply exceeds the operator’s $1 cap. Do not treat that estimate as an invoice.
- **Change attribution**: keep the model name on each kickoff line. A change in token counts or answer text after a model-name change is a model update. A change while the model name stays the same, on the same synthetic items, is a candidate for prompt or data drift. This suite is the comparison set.
- **Business-KPI translation**: event success and the four readiness tasks map to unresolved day-one conditions. The SAD before-metric is “unmeasured.” This evaluation does not claim time saved or money saved. A held plan that becomes active without the HR approval path would be a control failure, not a speed improvement.

### 8. Future Work

- A billing export, if verified spend is needed later. The interrupted attempt’s unknown cost is an accepted MVP limitation. Do not make another model call to fill it.
- A later live P1 question, if a broader model sample is required. It is an accepted coverage gap for this MVP. Do not treat the current approval as a live P1 pass.
- Fold the agreed thresholds back into SAD section 9 only if the operator changes them. The current table already has the contract.
- Always-on production tracing, a denied-call record, and authenticated identity. Those are not part of this MVP eval.
- The 60-second waiting sentence in a recorded browser session. It was not produced here.

## Sources

- `project-context/1.define/prd.md`
- `project-context/2.build/sad.md` section 9
- `project-context/1.define/system-description.md`
- `project-context/1.define/user-stories/US-001.md` through `US-007.md`
- `project-context/2.build/backend.md`
- `project-context/2.build/frontend.md`
- `project-context/2.build/integration.md`
- `submission/ASSIGNMENT.md`
- `aamad.config.yml`
- `.cursor/templates/evals-template.md`
- `.cursor/skills/run-evals/SKILL.md`

## Assumptions

- The section 9 table is the contract. The operator replaced the unset EC-008 cap on 2026-12-04 with a $1 total for one policy question and one equipment reply. No other threshold was changed.
- Synthetic roster cases are the representative input for this MVP. The PRD specifies synthetic fixtures.
- A wrong activation or a fabricated equipment confirmation is the high-cost error. The checks treat one such event as a failure.
- Stand-in drafts are the right way to grade the Python write rules without a provider call.
- No judge model was selected. The human grades stay with the operator.

## Open Questions

- **Verified spend.** Closed as an MVP limitation for the interrupted attempt. The completed-pair estimate remains $0.0008476. Total spend is unverified, and EC-008 is not marked passed.
- **Functional grade.** Closed for this MVP. The operator approved D1–D12 and the live P2 answer on 2026-12-04. Live P1, simulated coverage, unverified spend, and production reliability remain accepted gaps and are not passing criteria.
- **Which model may act as judge.** Unanswered and unused. No calibration set exists.

## Audit

- **Timestamp:** 2026-12-04T16:40:00Z
- **Persona ID:** qa-eng
- **Action:** run-evals
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Model / temperature / max_tokens:** No product model call was made. The configured crew model name remains `gemini/gemini-3.5-flash-lite` when a later paid run is authorized. Temperature in the two live tasks stays 0. This evaluation did not change those settings.
- **Prompt trace:** Omitted. No kickoff ran. The usage line records that the provider was not called.
- **Outcome:** Deterministic checks passed on clean databases. The operator then authorized one live policy question and one live equipment reply under a $1 cap. Both completed. Token counts were recorded. Dollars were not calculated. Overall pass was not claimed.

- **Timestamp:** 2026-12-04T17:35:00Z
- **Persona ID:** qa-eng
- **Action:** run-evals
- **Resolved runtime:** crewai
- **Model / temperature / max_tokens:** No new model call. The earlier pair used `gemini/gemini-3.5-flash-lite`.
- **Prompt trace:** Omitted. Usage lines remain in `project-context/2.build/logs/usage.jsonl`.
- **Outcome:** The completed pair is estimated at $0.0008476 from Google’s published paid-tier rates. Verified spend was not obtained. The remaining browser smoke steps were completed on a separate database. Overall pass was not claimed.

- **Timestamp:** 2026-12-05T02:30:00Z
- **Persona ID:** qa-eng
- **Action:** run-evals
- **Resolved runtime:** crewai
- **Model / temperature / max_tokens:** No new model call.
- **Prompt trace:** Omitted.
- **Outcome:** The operator accepted the interrupted attempt’s unknown cost as an MVP limitation. The completed-pair estimate remains $0.0008476, and total spend is unverified. EC-008 was not marked passed. D1–D12 recommended grades and the P2 comparison were recorded. Live P1 remains a coverage gap. Overall pass was not claimed.

- **Timestamp:** 2026-12-05T02:35:00Z
- **Persona ID:** qa-eng
- **Action:** run-evals
- **Resolved runtime:** crewai
- **Model / temperature / max_tokens:** No new model call.
- **Prompt trace:** Omitted.
- **Outcome:** The operator approved D1–D12 and the live P2 answer. The functional evaluation is approved for the current MVP. Accepted gaps remain: no live P1, mostly simulated or deterministic scenarios, unverified total spend, and no production-level reliability claim. EC-008 is not passed.
