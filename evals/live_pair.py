"""One paid policy question and one paid equipment reply. Not part of evals/run.py."""

import json
import os
from pathlib import Path

from dotenv import load_dotenv

from onboarding.policy_pack import PASSAGES
from onboarding.router import submit_event
from onboarding.store import CaseStore


ROOT = Path(__file__).resolve().parents[1]
load_dotenv(ROOT / ".env", override=False)
os.environ["ONBOARDING_TRACE_DIR"] = str(ROOT / "project-context" / "2.build" / "logs")
if not os.environ.get("GEMINI_MODEL_NAME", "").strip():
    os.environ["GEMINI_MODEL_NAME"] = "gemini/gemini-3.5-flash-lite"

database = ROOT / "project-context" / "2.build" / "logs" / "live-eval.sqlite"
for suffix in ("", "-wal", "-shm"):
    path = Path(str(database) + suffix)
    if path.exists():
        path.unlink()

store = CaseStore(database)
try:
    status, body = submit_event(
        store,
        {
            "event_id": "live-riley",
            "event_type": "intake",
            "actor_id": "actor-alex-rivera",
            "actor_role": "hr_coordinator",
            "occurred_at": "2026-03-13T09:00:00-05:00",
            "body": {
                "employee_name": "Riley Chen",
                "start_date": "2026-03-16",
                "role": "Customer Support Representative",
                "office": "Austin",
                "manager_name": "Morgan Hale",
            },
        },
    )
    if status != 202:
        raise SystemExit(f"intake {status}")
    hire_id = body["hire_id"]
    status, _body = submit_event(
        store,
        {
            "event_id": "live-policy",
            "event_type": "policy_question",
            "hire_id": hire_id,
            "actor_id": "actor-riley-chen",
            "actor_role": "new_hire",
            "occurred_at": "2026-03-13T15:00:00-05:00",
            "body": "Can IT provide an approved loaner by the start date?",
        },
    )
    if status != 202:
        raise SystemExit(f"policy {status}")
    store.wait_for_event("live-policy", timeout=75)
    status, _body = submit_event(
        store,
        {
            "event_id": "live-hedge",
            "event_type": "reply",
            "hire_id": hire_id,
            "actor_id": "actor-taylor-brooks",
            "actor_role": "it_fulfiller",
            "occurred_at": "2026-03-13T15:10:00-05:00",
            "body": "The laptop slips to March 19. A spare might be free on start day.",
        },
    )
    if status != 202:
        raise SystemExit(f"reply {status}")
    store.wait_for_event("live-hedge", timeout=75)
    hire = store.load_hire(hire_id)
finally:
    store.close()

policy = next(
    (message for message in hire["messages"] if message.get("event_id") == "live-policy" and message.get("kind") == "policy_answer"),
    None,
)
equipment = next(task for task in hire["tasks"] if task["name"] == "Equipment readiness")
follow_ups = [
    message for message in hire["messages"]
    if isinstance(message, dict) and message.get("event_id") == "live-hedge" and message.get("kind") == "follow_up"
]
summary = {
    "hire_id": hire["hire_id"],
    "activation": hire["activation"],
    "plan_version": hire["plan_version"],
    "policy_citation": None if policy is None else policy.get("citation"),
    "policy_matches_passage": None if policy is None else policy.get("body") == PASSAGES["P2"],
    "equipment_readiness": equipment["readiness"],
    "equipment_evidence": equipment["evidence_refs"],
    "hedge_follow_ups": len(follow_ups),
    "events": [{"event_id": item["event_id"], "state": item["state"]} for item in hire["events"]],
}
print(json.dumps(summary, indent=2))
usage_path = ROOT / "project-context" / "2.build" / "logs" / "usage.jsonl"
secret = os.environ.get("GEMINI_API_KEY", "").strip()
for line in usage_path.read_text(encoding="utf-8").splitlines():
    if secret:
        line = line.replace(secret, "[redacted]")
    item = json.loads(line)
    if item.get("kind") == "kickoff":
        print(json.dumps({key: item.get(key) for key in ("task", "model", "latency_ms", "usage_supplied", "prompt_tokens", "completion_tokens", "total_tokens", "successful_requests", "stop_reason", "tool_calls")}))
