# Hosting handoff

Updated 2026-12-09 for the maintenance release. The 2026-12-08 demonstration record remains below. The approved host is local Docker Compose on this computer. Nothing in this file is a secret. There is no public address.

The 2026-11-26 recommendation to create a Fly.io app is withdrawn. `fly.toml` is not in the repository. Do not run `fly auth login`, `fly apps create`, `fly volumes create`, `fly secrets set`, or `fly deploy`.

## Recommendation

GitHub Pages cannot run this demonstration. The page is the front of a Python process. That process writes a SQLite file and, on a model route, calls Gemini with `GEMINI_API_KEY`. The key has to stay on the machine that runs the process.

The Sprint 5 release runs that process in one local container. Compose publishes port 8000 on `127.0.0.1` only. The case file is the named volume `onboarding-sqlite`, mounted at `/data`. On this computer the Docker volume name is `capstone_onboarding-sqlite`. The full runbook is `project-context/3.deliver/deploy.md`.

## What a local operator can and cannot do

`DEMO_ACCESS_TOKEN` stays empty for this release. The health response then reports `demo_lock: false`, and `POST /events` does not require a token. The hourly model counter is off while the token is empty.

The page is a simulator. The sender menu is not login. **Case position** shows four milestones, the next person, Process steps, and blockers. **Activity** labels each event as rules only, an assistant reading, or an HR decision. A new case fills **Hire id** when the field is empty or still holds the previous case’s id. An id typed by hand stays. Refreshing the browser clears the case on screen and does not delete the SQLite row. Read the stored case with `GET /hires/{hire_id}`.

`docker compose down` keeps the volume. `docker compose down -v` deletes it. Reset form on the page clears the form only. There is no public reset address. The people and the office stay fictional.

A model route needs `GEMINI_API_KEY` in `.env` or the environment. Do not commit the key. Health and a non-model intake do not need it. Standard CI does not call Gemini and does not read the key.

## Local verification

Completed on 2026-12-07 and 2026-12-08. These checks used the local container and the deterministic suite. They did not call Gemini.

| Check | Result |
|---|---|
| Image build from `requirements.lock` | Succeeded |
| `docker compose` launch | Container started |
| Container health | Healthy |
| `GET /health` | `status: ok`, `demo_lock: false` |
| Port mapping | `127.0.0.1:8000` only |
| Employee intake | Active case, four tasks |
| Stored cases | `H-1001` and `H-1002` still readable after a browser refresh |
| Browser refresh | Screen returns to “No case loaded.” The database rows remain. |
| Unit tests, earlier the same day | 64 tests OK in 0.923s. No Gemini call. |
| Syntax and indentation | `compileall` and `tabnanny` passed |
| Final local QA, later on 2026-12-08 | 64 tests OK in 0.953s. No provider call. Rendered Riley’s automatic activation, Jordan’s held path through HR approval, Case position, Process steps, equipment uncertainty, confirmation, and revocation, the policy Activity label, hire-id targeting, and event-id retry. Functional MVP pass. EC-008 is not passed. The Blocked equipment chip was not rendered. That is an untested page scenario, not a defect. |
| Equipment-reader maintenance check, 2026-12-09 | 69 tests OK in 1.063s. No provider call in the suite. Two live equipment readings, no retries. The explicit commitment confirmed readiness and left execution Pending. The uncertain sentence stayed unconfirmed, left execution Pending, and stored one follow-up. No dollar amount was returned. EC-008 is not passed. |

These checks are not the same evidence.

| Evidence | What it covers | What it does not cover |
|---|---|---|
| GitHub Actions run [47998278637](https://github.com/JRPIV/capstone/actions/runs/47998278637) | Previous success. Lint, Test, and Build on commit `0b1546ed05db0ea81c14e346b901fe55ca86626c`, pushed to `main` on 2026-12-08. Build includes the runner health smoke. | This maintenance release. That commit also does not contain the 2026-12-08 Case position workspace. CI for this maintenance release is pending until this tree is pushed. |
| Local QA, 2026-12-08 | The 64-test run in 0.953s and the rendered demonstration above. Stand-in drafts. No Gemini call. | A GitHub run of that same tree. The 2026-12-09 live equipment readings. |
| Previously validated live model | The 2026-11-26 P2 answer and equipment reply. List-price estimate $0.0008476. Not an invoice. | EC-008. The 2026-12-08 QA pass did not repeat this call. |
| Equipment-reader live check, 2026-12-09 | Two readings, no retries, on separate temporary Jordan Lee cases. Commitment confirmed readiness and left execution Pending. The uncertain sentence stayed unconfirmed with one follow-up. Token totals 808 and 816. No dollar amount. | EC-008. GitHub Actions on this tree. The Riley suggestion for 16 March 2026 was not a separate live call. |

The GitHub run checks the repository at that commit. It does not start Compose on this computer, publish an image, or create a public address. The workflow has no deploy job. Launch stays the manual commands below. A later push to `main`, or a pull request into `main`, runs Lint, Test, and Build again. That run is pending for this maintenance release. This documentation turn did not rebuild the image.

The image copies `requirements.txt`, `requirements.lock`, `onboarding/`, and `workspace/`. `.dockerignore` excludes `.env`, `.venv`, and `onboarding/data`. Compose passes `GEMINI_API_KEY` and `DEMO_ACCESS_TOKEN` through the environment. Neither file contains a value.

## Recording fallback

Record the local page with the script in `ASSIGNMENT.md` under “Demonstration script.” Show Jordan Lee’s held intake, Sam Ortiz’s role reply, and Alex Rivera’s approval, including Process steps and the “HR decision” Activity row. Then show Riley Chen’s complete intake activating without HR approval. Do not clear **Hire id** before Riley. The field moves when it still holds Jordan’s id. Continue on Riley with the suggested policy question, the suggested uncertain equipment reply, the suggested loaner commitment for 16 March 2026, and the revocation when those steps are in the recording. A policy question or an equipment reply calls Gemini only when `GEMINI_API_KEY` is set. The 2026-12-08 QA showed those screens with stand-in drafts. The 2026-12-09 live readings used Jordan’s commitment sentence and the same uncertain sentence. QuickTime’s screen recording is enough. The recording does not need the API key in the picture.

## Commands

From the repository root. Leave `DEMO_ACCESS_TOKEN` empty. Supply `GEMINI_API_KEY` only when a model route will be used.

```
docker compose build
docker compose up
curl -sS http://127.0.0.1:8000/health
docker compose down
```

Open `http://127.0.0.1:8000/`. Stop without `-v` if the case volume should remain.

## Sources

- `Dockerfile`, `.dockerignore`, `docker-compose.yml`, `requirements.lock`, `.github/workflows/ci.yml`, `.env.example`.
- `project-context/3.deliver/deploy.md`.
- Operator validation on 2026-12-07: healthy localhost container, intake, and hire retrieval. Local tests on 2026-12-08, including the final QA run of 64 tests in 0.953s. Maintenance check on 2026-12-09: 69 tests in 1.063s and two live equipment readings.
- `submission/ASSIGNMENT.md` demonstration script and `project-context/2.build/qa.md`.
- GitHub Actions run 47998278637 on commit `0b1546ed05db0ea81c14e346b901fe55ca86626c`. Lint, Test, and Build concluded `success` on 2026-12-08. That commit is not this maintenance release.

## Assumptions

- One operator, this computer, and fictional cases. One container and one SQLite volume are enough.
- A public grader address is not part of this release. The recording is the fallback when a reviewer is not at the machine.
- Gemini billing, when a model route is used, stays on the operator’s key. CI does not use that key.

## Open Questions

- There is no public demo URL. This release does not create one.
- CI for this maintenance release is pending. The last green GitHub run is commit `0b1546ed`. That commit also does not contain the 2026-12-08 Case position workspace.

## Audit

- **Persona:** devops-eng
- **Action:** prepare deployment configuration and the hosting handoff. No Fly app, volume, secret, or deploy was created.
- **Timestamp:** 2026-11-26T22:45:00Z
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset.
- **Prompt trace:** omitted. No product prompt and no secret.
- **Outcome:** The original handoff recommended Fly.io. That recommendation is withdrawn below.

- **Persona ID:** devops-eng
- **Action:** document-deploy
- **Timestamp:** 2026-12-08T05:02:16Z
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. The image sets `crewai`.
- **Prompt trace:** omitted. This handoff names the local host. It does not include a model prompt or a secret.
- **Outcome:** Fly.io instructions replaced with local Docker Compose. No application code, Compose file, workflow, or commit was changed.

- **Persona ID:** devops-eng
- **Action:** document-deploy
- **Timestamp:** 2026-12-08T06:09:00Z
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. The image sets `crewai`.
- **Prompt trace:** omitted. This handoff records the completed GitHub Actions run. It does not include a model prompt or a secret.
- **Outcome:** The handoff now records Lint, Test, and Build as successful on the Sprint 5 push to `main`. That run is a check. Local Compose remains a manual launch. No other file was changed, and nothing was committed.

- **Persona ID:** devops-eng
- **Action:** document-deploy
- **Timestamp:** 2026-12-08T16:40:00-08:00
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. The image sets `crewai`.
- **Prompt trace:** omitted. This handoff names the local host and the demonstration script. It does not include a model prompt or a secret.
- **Outcome:** The recording fallback now follows the final demonstration script, including Case position, Process steps, Riley’s automatic activation, and the equipment continuation. The 64-test final QA pass is recorded separately from the previous GitHub success. CI for the final workspace remains pending. No deployment configuration, application code, or other document was changed. Nothing was committed.

- **Persona ID:** devops-eng
- **Action:** prepare-release, document-deploy
- **Timestamp:** 2026-12-09T14:30:00-08:00
- **Resolved runtime:** crewai. `AAMAD_TARGET_RUNTIME` was unset in the shell. The image sets `crewai`.
- **Prompt trace:** omitted. This handoff names the local host and the maintenance check. It does not include a model prompt or a secret.
- **Outcome:** The handoff keeps the 2026-12-08 64-test pass and run 47998278637 as earlier evidence. It records the 69-test suite, the two live equipment readings, and pending CI for this maintenance release. EC-008 remains not passed. No deployment configuration, application code, or image rebuild was changed. Nothing was committed.
