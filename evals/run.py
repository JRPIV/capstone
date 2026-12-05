"""Run the deterministic eval set and the non-model demo on a clean database.

Live Gemini is not called. The dollar cap in SAD section 9 is unset.
"""

import json
import os
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from evals.checks.suite import run_checks  # noqa: E402
from onboarding.usage import append_trace  # noqa: E402


TRACE = ROOT / "project-context" / "2.build" / "logs"
DATA = ROOT / "onboarding" / "data"
HOST = "127.0.0.1"
PORT = 8766


def main() -> int:
    load_dotenv(ROOT / ".env", override=False)
    os.environ["ONBOARDING_TRACE_DIR"] = str(TRACE)
    TRACE.mkdir(parents=True, exist_ok=True)
    before = _snapshot(DATA)
    results = run_checks()
    demo = _demo()
    results.extend(demo["rows"])
    append_trace(
        {
            "kind": "scored_run",
            "task": "deterministic",
            "model": os.environ.get("GEMINI_MODEL_NAME", ""),
            "provider_calls": 0,
            "usage_supplied": False,
            "prompt_tokens": None,
            "completion_tokens": None,
            "total_tokens": None,
            "successful_requests": 0,
            "tool_calls": [],
            "stop_reason": "live Gemini was not called",
            "dollar_cap": None,
        }
    )
    secret = os.environ.get("GEMINI_API_KEY", "").strip()
    usage_text = (TRACE / "usage.jsonl").read_text(encoding="utf-8") if (TRACE / "usage.jsonl").exists() else ""
    if secret and secret in usage_text:
        results.append({"id": "SEC-SECRET", "category": "security", "passed": False, "detail": "provider key reached the trace", "provider_call": False})
    results.append(
        {
            "id": "COST-UNSET",
            "category": "cost",
            "passed": "live Gemini was not called" in usage_text and (not secret or secret not in usage_text),
            "detail": "No provider call. Dollar cap is unset. Token counts were not supplied.",
            "provider_call": False,
        }
    )
    unit = subprocess.run(
        [sys.executable, "-m", "unittest", "discover", "-s", "onboarding/tests"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=False,
    )
    after = _snapshot(DATA)
    report = {
        "runtime": "crewai",
        "live_gemini": False,
        "dollar_cap": None,
        "demo_database": demo["database"],
        "existing_data_unchanged": before == after,
        "unittest_exit": unit.returncode,
        "unittest_tail": "\n".join((unit.stderr or unit.stdout).strip().splitlines()[-4:]),
        "results": results,
        "dataset_ids": _dataset_ids(),
    }
    missing = sorted(set(report["dataset_ids"]) - {item["id"] for item in results})
    report["missing_ids"] = missing
    report["passed_ids"] = [item["id"] for item in results if item["passed"]]
    report["failed_ids"] = [item["id"] for item in results if not item["passed"]]
    destination = TRACE / "eval-run.json"
    text = json.dumps(report, indent=2, sort_keys=True)
    if secret:
        text = text.replace(secret, "[redacted]")
    destination.write_text(text + "\n", encoding="utf-8")
    print(f"existing_data_unchanged={report['existing_data_unchanged']}")
    print(f"unittest_exit={unit.returncode}")
    print(report["unittest_tail"])
    print(f"failed={report['failed_ids']}")
    print(f"missing={missing}")
    print(f"wrote {destination}")
    if unit.returncode != 0 or missing or report["failed_ids"] or not report["existing_data_unchanged"]:
        return 1
    return 0


def _demo() -> dict:
    database = TRACE / "demo.sqlite"
    for suffix in ("", "-wal", "-shm"):
        path = Path(str(database) + suffix)
        if path.exists():
            path.unlink()
    env = os.environ.copy()
    env["ONBOARDING_DB_PATH"] = str(database)
    env["ONBOARDING_HOST"] = HOST
    env["PORT"] = str(PORT)
    env["ONBOARDING_TRACE_DIR"] = str(TRACE)
    log_path = TRACE / "demo-server.log"
    log = log_path.open("w", encoding="utf-8")
    process = subprocess.Popen(
        [sys.executable, "-m", "onboarding.server"],
        cwd=ROOT,
        env=env,
        stdout=log,
        stderr=subprocess.STDOUT,
    )
    rows = []
    try:
        _wait_for_health()
        page, _elapsed = _request("GET", "/")
        script, _elapsed = _request("GET", "/src/main.js")
        rows.append(_row("SMOKE-PAGE", "smoke", page.status == 200 and b"Create intake" in page.body and b"event_mismatch:" in script.body, f"page={page.status}"))
        ack_ms = []
        result_ms = []
        status, body, elapsed = _json("POST", "/events", _intake("demo-jordan", "Jordan Lee", "2026-03-02", "", "Sam Ortiz", "2026-02-27T09:00:00-06:00"))
        ack_ms.append(elapsed)
        hire = _hire(body["hire_id"], result_ms)
        held = hire["activation"] == "held" and hire["tasks"] == [] and "The role was not on the intake." in hire["readiness_reasons"]
        status, _body, elapsed = _json("POST", "/events", _event(hire["hire_id"], "demo-sam", "actor-sam-ortiz", "hiring_manager", "reply", "We hired a CSR"))
        ack_ms.append(elapsed)
        hire = _wait_hire(hire["hire_id"], "demo-sam", result_ms)
        proposed = status == 202 and hire["activation"] == "proposed"
        status, _body, elapsed = _json(
            "POST",
            "/events",
            _event(
                hire["hire_id"],
                "demo-hr",
                "actor-alex-rivera",
                "hr_coordinator",
                "hr_decision",
                {"decision_type": "approve_held_plan", "rationale": "Role is CSR.", "plan_version": hire["plan_version"]},
            ),
        )
        ack_ms.append(elapsed)
        hire = _hire(hire["hire_id"], result_ms)
        equipment = next(task for task in hire["tasks"] if task["name"] == "Equipment readiness")
        approved = status == 202 and hire["activation"] == "active" and hire["plan_version"] == 2 and equipment["evidence_refs"] == []
        status, body, elapsed = _json("POST", "/events", _intake("demo-riley", "Riley Chen", "2026-03-16", "Customer Support Representative", "Morgan Hale", "2026-03-13T09:00:00-05:00"))
        ack_ms.append(elapsed)
        riley = _hire(body["hire_id"], result_ms)
        complete = status == 202 and riley["activation"] == "active" and riley["plan_version"] == 1 and len(riley["tasks"]) == 4 and riley["hire_id"] != hire["hire_id"]
        mismatch, _elapsed = _request(
            "POST",
            "/events",
            _event(hire["hire_id"], "demo-sam", "actor-sam-ortiz", "hiring_manager", "reply", "A different reply"),
        )
        mismatch_body = json.loads(mismatch.body)
        jordan_after = _hire(hire["hire_id"], result_ms)
        mismatch_ok = mismatch.status == 400 and mismatch_body["code"] == "event_mismatch" and jordan_after["plan_version"] == 2 and jordan_after["activation"] == "active"
        rows.append(_row("DEMO-PATH", "smoke", held and proposed and approved and complete and mismatch_ok, f"held={held} proposed={proposed} approved={approved} riley={complete} mismatch={mismatch_ok}"))
        rows.append(_row("LAT-ACK", "latency", max(ack_ms) < 2000, f"max_ack_ms={round(max(ack_ms), 1)}"))
        rows.append(_row("LAT-RESULT", "latency", max(result_ms) < 60000, f"max_result_ms={round(max(result_ms), 1)} model_path=not_timed"))
        log.flush()
        secret = os.environ.get("GEMINI_API_KEY", "").strip()
        server_log = log_path.read_text(encoding="utf-8")
        if secret and secret in server_log:
            server_log = server_log.replace(secret, "[redacted]")
            log_path.write_text(server_log, encoding="utf-8")
            rows.append(_row("SEC-LOG", "security", False, "provider key was in the server log and has been redacted"))
    finally:
        process.terminate()
        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()
        log.close()
    return {"rows": rows, "database": str(database)}


def _wait_for_health() -> None:
    deadline = time.perf_counter() + 10
    while time.perf_counter() < deadline:
        try:
            status, _body, _elapsed = _json("GET", "/health")
            if status == 200:
                return
        except (urllib.error.URLError, ConnectionError, TimeoutError, socket.timeout):
            time.sleep(0.1)
    raise RuntimeError("The clean-database server did not answer /health.")


def _hire(hire_id: str, samples: list[float]) -> dict:
    status, body, elapsed = _json("GET", f"/hires/{hire_id}")
    samples.append(elapsed)
    if status != 200:
        raise RuntimeError(body)
    return body


def _wait_hire(hire_id: str, event_id: str, samples: list[float]) -> dict:
    deadline = time.perf_counter() + 5
    while time.perf_counter() < deadline:
        hire = _hire(hire_id, samples)
        event = next((item for item in hire["events"] if item["event_id"] == event_id), None)
        if event and event["state"] != "in_flight":
            return hire
        time.sleep(0.05)
    raise RuntimeError(event_id)


def _json(method: str, path: str, payload: dict | None = None):
    response, elapsed = _request(method, path, payload)
    return response.status, json.loads(response.body), elapsed


def _request(method: str, path: str, payload: dict | None = None):
    data = None if payload is None else json.dumps(payload).encode()
    headers = {}
    if payload is not None:
        headers["Content-Type"] = "application/json"
    token = os.environ.get("DEMO_ACCESS_TOKEN", "").strip()
    if token:
        headers["X-Demo-Token"] = token
    request = urllib.request.Request(f"http://{HOST}:{PORT}{path}", data=data, headers=headers, method=method)
    started = time.perf_counter()
    try:
        with urllib.request.urlopen(request, timeout=5) as response:
            body = response.read()
            status = response.status
    except urllib.error.HTTPError as error:
        body = error.read()
        status = error.code
    elapsed = (time.perf_counter() - started) * 1000
    return type("Response", (), {"status": status, "body": body})(), elapsed


def _intake(event_id, name, start, role, manager, occurred) -> dict:
    return {
        "event_id": event_id,
        "event_type": "intake",
        "actor_id": "actor-alex-rivera",
        "actor_role": "hr_coordinator",
        "occurred_at": occurred,
        "body": {
            "employee_name": name,
            "start_date": start,
            "role": role,
            "office": "Austin",
            "manager_name": manager,
        },
    }


def _event(hire_id, event_id, actor_id, actor_role, event_type, body) -> dict:
    return {
        "event_id": event_id,
        "event_type": event_type,
        "hire_id": hire_id,
        "actor_id": actor_id,
        "actor_role": actor_role,
        "occurred_at": "2026-02-27T15:00:00-06:00",
        "body": body,
    }


def _row(item_id: str, category: str, passed: bool, detail: str) -> dict:
    return {"id": item_id, "category": category, "passed": bool(passed), "detail": detail, "provider_call": False}


def _dataset_ids() -> list[str]:
    found = []
    for path in sorted((ROOT / "evals" / "dataset").glob("*.jsonl")):
        for line in path.read_text(encoding="utf-8").splitlines():
            if line.strip():
                found.append(json.loads(line)["id"])
    return found


def _snapshot(path: Path) -> dict:
    if not path.exists():
        return {}
    return {
        item.name: (item.stat().st_mtime_ns, item.stat().st_size)
        for item in path.iterdir()
        if item.is_file()
    }


if __name__ == "__main__":
    raise SystemExit(main())
