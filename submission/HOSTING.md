# Hosting handoff

Updated 2026-12-08. The approved host is local Docker Compose on this computer. Nothing in this file is a secret. There is no public address.

The 2026-11-26 recommendation to create a Fly.io app is withdrawn. `fly.toml` is not in the repository. Do not run `fly auth login`, `fly apps create`, `fly volumes create`, `fly secrets set`, or `fly deploy`.

## Recommendation

GitHub Pages cannot run this demonstration. The page is the front of a Python process. That process writes a SQLite file and, on a model route, calls Gemini with `GEMINI_API_KEY`. The key has to stay on the machine that runs the process.

The Sprint 5 release runs that process in one local container. Compose publishes port 8000 on `127.0.0.1` only. The case file is the named volume `onboarding-sqlite`, mounted at `/data`. On this computer the Docker volume name is `capstone_onboarding-sqlite`. The full runbook is `project-context/3.deliver/deploy.md`.

## What a local operator can and cannot do

`DEMO_ACCESS_TOKEN` stays empty for this release. The health response then reports `demo_lock: false`, and `POST /events` does not require a token. The hourly model counter is off while the token is empty.

The page is a simulator. The sender menu is not login. Refreshing the browser clears the case on screen and does not delete the SQLite row. Read the stored case with `GET /hires/{hire_id}`.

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
| Unit tests | 64 tests OK in 0.923s. No Gemini call. |
| Syntax and indentation | `compileall` and `tabnanny` passed |

GitHub Actions run [47998278637](https://github.com/JRPIV/capstone/actions/runs/47998278637) completed with conclusion `success` on the push of commit `0b1546ed05db0ea81c14e346b901fe55ca86626c` to `main`. Lint, Test, and Build each succeeded. Build includes the runner health smoke. That run checks the repository. It does not start Compose on this computer, publish an image, or create a public address. Launch stays the manual commands below.

The image copies `requirements.txt`, `requirements.lock`, `onboarding/`, and `workspace/`. `.dockerignore` excludes `.env`, `.venv`, and `onboarding/data`. Compose passes `GEMINI_API_KEY` and `DEMO_ACCESS_TOKEN` through the environment. Neither file contains a value.

## Recording fallback

Record the local page for about four minutes with the script in `ASSIGNMENT.md`. Capture the held intake, the plan staying inactive until Alex Rivera approves it, and, if a model route is shown, the Gemini answer with citation P2. QuickTime’s screen recording is enough. The recording does not need the API key.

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
- Operator validation on 2026-12-07: healthy localhost container, intake, and hire retrieval. Local tests on 2026-12-08.
- GitHub Actions run 47998278637 on commit `0b1546ed05db0ea81c14e346b901fe55ca86626c`. Lint, Test, and Build concluded `success` on 2026-12-08.

## Assumptions

- One operator, this computer, and fictional cases. One container and one SQLite volume are enough.
- A public grader address is not part of this release. The recording is the fallback when a reviewer is not at the machine.
- Gemini billing, when a model route is used, stays on the operator’s key. CI does not use that key.

## Open Questions

- There is no public demo URL. This release does not create one.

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
