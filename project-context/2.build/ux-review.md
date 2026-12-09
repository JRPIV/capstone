# UX Review

## Context & Instructions

Rendered review of the final Case position increment against `project-context/2.build/ux.md` and the submission rules in `project-context/1.define/ux.md`. The earlier review in this file described the Sprint 3 stub page. This review replaces that record for the live workspace.

## Input Requirements

**UX specification**: `project-context/2.build/ux.md` (approved), including Process steps UX-118–UX-124 and Action target UX-125. Submission and retry: `project-context/1.define/ux.md`.
**PRD / stories**: `project-context/1.define/prd.md` Appendix A. US-001, US-002, US-006, US-007.
**frontend.md**: `project-context/2.build/frontend.md`
**Renderer**: Cursor browser
**Viewports inspected**: 1280×800 and 1024×768

### 1. Scope

- **Exercised:** `/` on `http://127.0.0.1:8011`. Empty idle. Riley Chen complete intake. Replay of Jordan Lee’s unchanged held intake. Jordan held, then Sam Ortiz’s “We hired a CSR,” then Alex Rivera’s approval. Riley Chen, unsupported office, with a typed hire id. Cleared hire id on a reply. Dropped intake request, then Retry original event. Activity after Riley, Jordan, the approval, and the review case.
- **Not tested:** Equipment replies, policy questions, a Ready case with a task still pending, and a start-date change. Those need a model call or a longer case. A full keyboard pass. A measured contrast checker. Playwright snapshots.
- **Tool and viewports:** Cursor browser. 1280×800 for the approved Jordan case. 1024×768 for the unsupported-office case. `documentElement.scrollWidth` was 1024 at that width.
- **Evidence:** Browser session text and screenshots `jordan-approved-1280.png` and `review-office-1024.png` in the browser screenshot store. They were not copied into the repository.

### 2. Functional gate

| ID | Route | State | Viewport | Result | Evidence | Notes |
|----|-------|-------|----------|--------|----------|-------|
| F-001 | `/` | empty | 1280×800 | passed | Snapshot | “No case loaded.” Record Pending, “No case yet.” No Process steps. No Ready label. |
| F-002 | `/` | done, Riley | 1280×800 | passed | Page text | H-1001. Plan “Active. Approval not required.” Riley Chen, then “Record the policy acknowledgment.” Policy Current. Activity “Rules only. No assistant reading.” |
| F-003 | `/` | done, Jordan held | 1280×800 | passed | Page text | H-1002. Sam Ortiz Awaiting action. “No tasks were created.” Hire id moved from H-1001 to H-1002. |
| F-004 | `/` | done, replay | 1280×800 | passed | Status line | Same Jordan event id. “Already processed. No additional work added.” |
| F-005 | `/` | done, proposed | 1280×800 | passed | Page text | Plan “Proposed. Not active until HR approves it.” Tasks “Not active.” Role confirmation Completed for Sam Ortiz. |
| F-006 | `/` | done, approved | 1280×800 | passed | Screenshot and Activity text | Plan “Active. HR approved the held plan.” Activity row “HR decision.” No process row Awaiting action. Readiness reasons remain. |
| F-007 | `/` | done, review | 1024×768 | passed | Screenshot | “Review employee record” Awaiting action. Role confirmation Not required. No tasks. Typed hire id H-1099 stayed while the case was H-1003. |
| F-008 | `/` | validation | 1280×800 | passed | Reply error | Cleared hire id stayed empty. “Enter the hire id.” No request. |
| F-009 | `/` | running, then uncertain error, then retry | 1280×800 | passed | Status text | Band titled “Last verified case” with the review rows. Retry reused event `4e138a9b-caca-453b-a8b2-c620314dabd0`. Still H-1003. |
| F-010 | `/` | assistant reading, Ready with a pending task, start-date change | — | not tested | — | Not submitted. A model call was out of scope. |

### 3. Mechanical gate

| ID | Check | Tool | Result | Evidence | Notes |
|----|-------|------|--------|----------|-------|
| M-001 | Keyboard, primary task | — | not tested | — | The primary path was exercised with clicks. A Tab sequence was not completed. |
| M-002 | Visible focus | stylesheet | not tested | `:focus-visible` is a 3px action outline | The ring was not observed in this pass. |
| M-003 | Contrast spot check | existing tokens | not tested | `--text` `#17263C`, `--success` `#21644F`, `--action` `#2858C7`, `--attention` `#885009` on white or the paired backgrounds | No checker was run. No new color was introduced. |
| M-004 | Target size | computed layout | passed | Existing controls keep `min-height: 40px`. The band adds no control. | 1024×768 screenshot. |
| M-005 | Automated a11y scan | none | not tested | — | No scanner was run. |
| M-006 | Visual regression | Playwright Test | not tested | — | See section 3b. |

### 3b. Visual regression

- **Command:** none
- **Browser channel and viewports:** not run
- **Snapshot directory:** none
- **Last baseline Audit:** none
- **Skip rationale:** This increment adds no package and no Playwright dependency. A first baseline also waits until Human judgment has no open high-severity finding, or the operator accepts the findings.

### 4. Human judgment gate

The person who acts next is the largest line in the band. Milestones stay a single row. Process steps use the same compact row as Tasks, and the Awaiting action name is heavier than the other step names and smaller than the next-action name. State words are readable without color. Rules-only history and the HR approval are different labels. The page still looks like the existing workspace.

| ID | Finding | Route | State | Viewport | User impact | Severity | Resolution | Evidence |
|----|---------|-------|-------|----------|-------------|----------|------------|----------|
| H-001 | None at high severity against the approved band | `/` | done | 1280×800 and 1024×768 | — | — | — | Screenshots and page text |

### 5. Findings

No open high-severity finding. F-010, M-001, M-002, M-003, M-005, and M-006 are not tested. They are not passes.

### 6. Remaining limitations

- Assistant readings, a Ready case that still has an open task, and a start-date change were not rendered.
- Keyboard traversal and measured contrast were not confirmed.
- Playwright snapshots were not created.

## Sources

- `project-context/2.build/ux.md`
- `project-context/1.define/ux.md`
- `project-context/2.build/frontend.md`
- Cursor browser session on `http://127.0.0.1:8011/`

## Assumptions

- The temporary server used a case file that was deleted after the review. Hire ids H-1001, H-1002, and H-1003 belong to that file.
- The Sprint 3 review that this file used to contain is no longer the current record.

## Open Questions

- Whether the operator wants a Playwright baseline after accepting this review. None was taken.

## Audit

- **Persona ID:** frontend-eng
- **Action:** review-ui
- **Timestamp:** 2026-12-08T13:46:00-08:00
- **Renderer:** Cursor browser
- **Viewports:** 1280×800 and 1024×768
- **Resolved project.mode:** greenfield (`aamad.config.yml`)
- **Resolved runtime:** crewai, from `aamad.config.yml` `runtime.target`. `AAMAD_TARGET_RUNTIME` was not set.
- **Prompt trace:** Omitted. The review records what the browser showed. It does not call the product model and it does not embed secrets.
- **Visual regression:** not tested. No Playwright dependency was added.
