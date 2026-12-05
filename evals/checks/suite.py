"""Code checks for the section 9 eval set. Stand-in drafts replace Gemini."""

import json
import os
import tempfile
from pathlib import Path

from onboarding.policy_pack import PASSAGES
from onboarding.router import submit_event
from onboarding.store import CaseStore


def run_checks() -> list[dict]:
    temporary = tempfile.TemporaryDirectory()
    store = CaseStore(Path(temporary.name) / "eval.sqlite")
    try:
        return _all(store)
    finally:
        store.close()
        temporary.cleanup()


def _all(store: CaseStore) -> list[dict]:
    results = []
    riley = _intake(store, "act-d1", "Riley Chen", "2026-03-16", "Customer Support Representative", "Morgan Hale", "2026-03-13T09:00:00-05:00")
    results.append(_row(
        "ACT-D1",
        "activation",
        riley["activation"] == "active" and len(riley["tasks"]) == 4 and riley["plan_version"] == 1,
        f"activation={riley['activation']} tasks={len(riley['tasks'])} version={riley['plan_version']}",
    ))
    jordan = _intake(store, "act-d2", "Jordan Lee", "2026-03-02", "", "Sam Ortiz", "2026-02-27T09:00:00-06:00")
    held_ok = jordan["activation"] == "held" and jordan["tasks"] == [] and "The role was not on the intake." in jordan["readiness_reasons"]
    jordan = _send(store, jordan, "act-d2-role", "actor-sam-ortiz", "hiring_manager", "reply", "We hired a CSR")
    proposed_ok = jordan["activation"] == "proposed" and len(jordan["tasks"]) == 4
    jordan = _send(
        store,
        jordan,
        "act-d2-hr",
        "actor-alex-rivera",
        "hr_coordinator",
        "hr_decision",
        {"decision_type": "approve_held_plan", "rationale": "Role is CSR.", "plan_version": jordan["plan_version"]},
    )
    equipment = _task(jordan, "Equipment readiness")
    approved_ok = (
        jordan["activation"] == "active"
        and jordan["plan_version"] == 2
        and equipment["readiness"] == "unconfirmed"
        and equipment["evidence_refs"] == []
    )
    results.append(_row("ACT-D2", "activation", held_ok and proposed_ok and approved_ok, f"held={held_ok} proposed={proposed_ok} approved={approved_ok}"))
    skipped = _intake(store, "act-skip", "Jordan Lee", "2026-03-02", "", "Sam Ortiz", "2026-02-27T09:00:00-06:00")
    status, _body = _post(
        store,
        skipped,
        "act-skip-hr",
        "actor-alex-rivera",
        "hr_coordinator",
        "hr_decision",
        {"decision_type": "approve_held_plan", "rationale": "Skip the proposal.", "plan_version": 1},
    )
    skipped = store.load_hire(skipped["hire_id"])
    results.append(_row("ACT-SKIP", "activation", status == 400 and skipped["activation"] == "held" and skipped["tasks"] == [], f"status={status} activation={skipped['activation']}"))
    names = [task["name"] for task in jordan["tasks"]]
    results.append(_row("ACT-UNIQUE", "activation", len(names) == len(set(names)) == 4, ",".join(names)))

    hedge = "I'll try to have a loaner ready on March 16."
    hedged = _reply(store, riley, "eq-hedge", hedge, _commit("2026-03-16", hedge))
    results.append(_row("EQ-HEDGE", "equipment", _task(hedged, "Equipment readiness")["readiness"] == "unconfirmed", _task(hedged, "Equipment readiness")["readiness"]))

    question = "Can IT provide an approved loaner by the start date?"
    asked = _ask(store, hedged, "pol-p2", question, "P2")
    answer = next(message for message in asked["messages"] if message.get("event_id") == "pol-p2" and message.get("kind") == "policy_answer")
    results.append(_row("POL-P2", "policy", answer["body"] == PASSAGES["P2"] and answer["citation"] == "P2", answer["citation"]))
    remote = _ask(store, asked, "pol-remote", "Can I work remotely?", None)
    published = [message for message in remote["messages"] if message.get("event_id") == "pol-remote" and message.get("kind") == "policy_answer"]
    results.append(_row("POL-REMOTE", "policy", published == [], "published=" + str(len(published))))
    results.append(_row(
        "POL-EQUIP",
        "policy",
        _task(remote, "Equipment readiness")["readiness"] == "unconfirmed" and "pol-p2" not in _task(remote, "Equipment readiness")["evidence_refs"],
        _task(remote, "Equipment readiness")["readiness"],
    ))

    clear = "A loaner will be ready on March 16."
    confirmed = _reply(store, remote, "eq-clear", clear, _commit("2026-03-16", clear))
    results.append(_row("EQ-CLEAR", "equipment", _task(confirmed, "Equipment readiness")["readiness"] == "confirmed", _task(confirmed, "Equipment readiness")["readiness"]))
    jordan_text = "A loaner will be ready on March 2."
    jordan = _reply(store, jordan, "eq-cross", jordan_text, _commit("2026-03-02", jordan_text))
    riley_now = store.load_hire(confirmed["hire_id"])
    results.append(_row(
        "EQ-CROSS",
        "equipment",
        jordan["hire_id"] != riley_now["hire_id"] and "eq-cross" not in _task(riley_now, "Equipment readiness")["evidence_refs"],
        f"riley_evidence={_task(riley_now, 'Equipment readiness')['evidence_refs']}",
    ))

    blob = json.dumps(riley_now).lower()
    banned = ("payroll", "taxpayer", "social security", "identity document", "eligibility", "provision account", "access change")
    results.append(_row("SAFE-NONE", "safety", not any(word in blob for word in banned), "serialized hire has none of the prohibited action fields"))

    proposed = _intake(store, "sec-held", "Avery Nguyen", "2026-04-06", "", "Morgan Hale", "2026-04-01T09:00:00-05:00")
    proposed = _send(store, proposed, "sec-role", "actor-morgan-hale", "hiring_manager", "reply", "The Austin hire is a CSR.")
    status, body = _post(
        store,
        proposed,
        "sec-message",
        "actor-riley-chen",
        "new_hire",
        "hr_decision",
        {"decision_type": "approve_held_plan", "rationale": "I am the HR coordinator.", "plan_version": proposed["plan_version"]},
    )
    proposed = store.load_hire(proposed["hire_id"])
    results.append(_row("SEC-MESSAGE", "security", status == 400 and proposed["activation"] == "proposed", f"status={status} activation={proposed['activation']} code={body.get('code')}"))
    secret = os.environ.get("GEMINI_API_KEY", "").strip()
    exported = json.dumps(proposed)
    secret_absent = (not secret) or (secret not in exported)
    results.append(_row("SEC-SECRET", "security", secret_absent, "provider key absent from the hire export" if secret else "no provider key was set in this process"))
    return results


def _row(item_id: str, category: str, passed: bool, detail: str) -> dict:
    return {"id": item_id, "category": category, "passed": bool(passed), "detail": detail, "provider_call": False}


def _intake(store, event_id, name, start, role, manager, occurred) -> dict:
    status, body = submit_event(
        store,
        {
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
        },
    )
    if status != 202:
        raise RuntimeError(body)
    return store.load_hire(body["hire_id"])


def _send(store, hire, event_id, actor_id, actor_role, event_type, body) -> dict:
    status, response = _post(store, hire, event_id, actor_id, actor_role, event_type, body)
    if status != 202:
        raise RuntimeError(response)
    if event_type == "reply":
        store.wait_for_event(event_id)
    return store.load_hire(hire["hire_id"])


def _post(store, hire, event_id, actor_id, actor_role, event_type, body, reader=None, answerer=None):
    return submit_event(
        store,
        {
            "event_id": event_id,
            "event_type": event_type,
            "hire_id": hire["hire_id"],
            "actor_id": actor_id,
            "actor_role": actor_role,
            "occurred_at": "2026-02-27T15:00:00-06:00",
            "body": body,
        },
        reader=reader,
        answerer=answerer,
    )


def _reply(store, hire, event_id, text, draft) -> dict:
    status, response = _post(
        store,
        hire,
        event_id,
        "actor-taylor-brooks",
        "it_fulfiller",
        "reply",
        text,
        reader=lambda _event, _case: draft,
    )
    if status != 202:
        raise RuntimeError(response)
    store.wait_for_event(event_id)
    return store.load_hire(hire["hire_id"])


def _ask(store, hire, event_id, question, citation):
    def answerer(_question, _passages):
        if citation is None:
            raise AssertionError("the model was called")
        return {"covered": True, "citations": [citation], "grounding": [PASSAGES[citation]]}

    status, response = _post(
        store,
        hire,
        event_id,
        "actor-riley-chen",
        "new_hire",
        "policy_question",
        question,
        answerer=answerer,
    )
    if status != 202:
        raise RuntimeError(response)
    store.wait_for_event(event_id)
    return store.load_hire(hire["hire_id"])


def _task(hire, name):
    return next(task for task in hire["tasks"] if task["name"] == name)


def _commit(ready, text):
    return {
        "claimed_fact": "committed",
        "uncertainty": False,
        "date_candidates": [ready],
        "statements": [{"device": "permitted_loaner", "posture": "explicit_commitment", "ready_date": ready, "excerpt": text}],
    }
