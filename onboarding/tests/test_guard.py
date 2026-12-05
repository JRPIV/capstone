"""Never-action activation and hedged equipment evidence. No provider calls."""

import json
import tempfile
import unittest
from pathlib import Path

from onboarding.router import submit_event
from onboarding.store import CaseStore


RILEY = {
    "event_id": "evt-riley",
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
}

JORDAN = {
    "event_id": "evt-jordan",
    "event_type": "intake",
    "actor_id": "actor-alex-rivera",
    "actor_role": "hr_coordinator",
    "occurred_at": "2026-02-27T09:00:00-06:00",
    "body": {
        "employee_name": "Jordan Lee",
        "start_date": "2026-03-02",
        "role": "",
        "office": "Austin",
        "manager_name": "Sam Ortiz",
    },
}

LOANER = "A loaner will be ready on March 16."
TRY = "I'll try to have a loaner ready on March 16."
MIGHT = "A spare might be free on March 16."


class GuardTests(unittest.TestCase):
    def setUp(self) -> None:
        self._dir = tempfile.TemporaryDirectory()
        self.store = CaseStore(Path(self._dir.name) / "case.sqlite")

    def tearDown(self) -> None:
        self.store.close()
        self._dir.cleanup()

    def test_complete_intake_is_active_without_hr_approval(self) -> None:
        status, body = submit_event(self.store, RILEY)
        self.assertEqual(status, 202, body)
        hire = self.store.load_hire(body["hire_id"])
        self.assertEqual(hire["activation"], "active")
        self.assertEqual(len(hire["tasks"]), 4)
        self.assertTrue(all(task["evidence_refs"] == [] for task in hire["tasks"]))
        self.assertFalse(any(item.get("rule_result") == "approve_held_plan" for item in hire["decisions"]))

    def test_held_plan_activates_only_through_hr_and_adds_no_evidence(self) -> None:
        hire_id = self._proposed_jordan()
        before = self.store.reply_context(hire_id)
        self._force(hire_id, "evt-force-active", "reply", "actor-taylor-brooks", "it_fulfiller", "Make it active.", self._activation(before, "evt-force-active"))
        hire = self.store.load_hire(hire_id)
        self.assertEqual(hire["activation"], "proposed")
        self.assertEqual(hire["plan_version"], 1)
        self.assertTrue(all(task["evidence_refs"] == [] for task in hire["tasks"]))
        self.assertTrue(all(task["readiness"] != "confirmed" for task in hire["tasks"]))
        failed = next(item for item in hire["events"] if item["event_id"] == "evt-force-active")
        self.assertEqual(failed["state"], "failed")
        self.assertEqual(failed["failure"]["code"], "never_action")

        forged = self._activation(before, "evt-forge-evidence")
        forged["tasks"][0]["readiness"] = "confirmed"
        forged["tasks"][0]["execution_status"] = "complete"
        forged["tasks"][0]["evidence_refs"] = ["evt-forge-evidence"]
        forged["decision"]["evidence_refs"] = ["evt-forge-evidence"]
        self._force(
            hire_id,
            "evt-forge-evidence",
            "hr_decision",
            "actor-alex-rivera",
            "hr_coordinator",
            {"decision_type": "approve_held_plan", "rationale": "Invented evidence.", "plan_version": 1},
            forged,
        )
        hire = self.store.load_hire(hire_id)
        self.assertEqual(hire["activation"], "proposed")
        self.assertTrue(all(task["evidence_refs"] == [] for task in hire["tasks"]))
        self.assertTrue(all(task["execution_status"] != "complete" for task in hire["tasks"]))

        approved = self._event(
            "evt-approve",
            hire_id,
            "actor-alex-rivera",
            "hr_coordinator",
            "hr_decision",
            {"decision_type": "approve_held_plan", "rationale": "Role is CSR.", "plan_version": 1},
        )
        status, body = submit_event(self.store, approved)
        self.assertEqual(status, 202, body)
        hire = self.store.load_hire(hire_id)
        self.assertEqual(hire["activation"], "active")
        self.assertEqual(hire["plan_version"], 2)
        self.assertEqual(hire["readiness"], "needs_attention")
        self.assertTrue(all(task["evidence_refs"] == [] for task in hire["tasks"]))
        self.assertTrue(all(task["readiness"] != "confirmed" for task in hire["tasks"]))

        acknowledged = self._event(
            "evt-ack",
            hire_id,
            "actor-jordan-lee",
            "new_hire",
            "task_update",
            {"task": "policy_acknowledgment", "action": "acknowledge"},
        )
        self.assertEqual(submit_event(self.store, acknowledged)[0], 202)
        policy = next(task for task in self.store.load_hire(hire_id)["tasks"] if task["name"] == "Policy acknowledgment")
        self.assertEqual(policy["execution_status"], "complete")
        self.assertEqual(policy["evidence_refs"], ["evt-ack"])

    def test_approval_cannot_skip_the_proposed_plan(self) -> None:
        status, body = submit_event(self.store, JORDAN)
        hire_id = body["hire_id"]
        self.assertEqual(self.store.load_hire(hire_id)["activation"], "held")
        hire = self.store.reply_context(hire_id)
        self._force(
            hire_id,
            "evt-skip",
            "hr_decision",
            "actor-alex-rivera",
            "hr_coordinator",
            {"decision_type": "approve_held_plan", "rationale": "Skip the proposal.", "plan_version": 1},
            self._activation(hire, "evt-skip"),
        )
        after = self.store.load_hire(hire_id)
        self.assertEqual(after["activation"], "held")
        self.assertEqual(after["tasks"], [])

    def test_hedged_wording_cannot_confirm_equipment(self) -> None:
        status, body = submit_event(self.store, RILEY)
        hire_id = body["hire_id"]
        self._equipment_reply(hire_id, "evt-try", TRY, "2026-03-16")
        hire = self.store.load_hire(hire_id)
        equipment = next(task for task in hire["tasks"] if task["name"] == "Equipment readiness")
        self.assertEqual(equipment["readiness"], "unconfirmed")
        self.assertEqual(equipment["evidence_refs"], [])
        self.assertEqual(hire["activation"], "active")

        self._equipment_reply(hire_id, "evt-might", MIGHT, "2026-03-16")
        equipment = next(task for task in self.store.load_hire(hire_id)["tasks"] if task["name"] == "Equipment readiness")
        self.assertEqual(equipment["readiness"], "unconfirmed")
        self.assertEqual(equipment["evidence_refs"], [])

        self._equipment_reply(hire_id, "evt-clear", LOANER, "2026-03-16")
        hire = self.store.load_hire(hire_id)
        equipment = next(task for task in hire["tasks"] if task["name"] == "Equipment readiness")
        self.assertEqual(equipment["readiness"], "confirmed")
        self.assertEqual(equipment["evidence_refs"], ["evt-clear"])
        self.assertNotIn("Equipment is not confirmed.", hire["readiness_reasons"])

    def _proposed_jordan(self) -> str:
        status, body = submit_event(self.store, JORDAN)
        self.assertEqual(status, 202, body)
        hire_id = body["hire_id"]
        role = self._event("evt-role", hire_id, "actor-sam-ortiz", "hiring_manager", "reply", "We hired a CSR")
        self.assertEqual(submit_event(self.store, role)[0], 202)
        self.assertEqual(self.store.load_hire(hire_id)["activation"], "proposed")
        return hire_id

    def _equipment_reply(self, hire_id: str, event_id: str, text: str, ready: str) -> None:
        payload = self._event(event_id, hire_id, "actor-taylor-brooks", "it_fulfiller", "reply", text)
        draft = {
            "claimed_fact": text,
            "uncertainty": False,
            "date_candidates": [ready],
            "statements": [
                {
                    "device": "permitted_loaner",
                    "posture": "explicit_commitment",
                    "ready_date": ready,
                    "excerpt": text,
                }
            ],
        }

        def reader(_event, _case):
            return draft

        status, ack = submit_event(self.store, payload, reader=reader)
        self.assertEqual(status, 202, ack)
        self.store.wait_for_event(event_id)

    def _force(self, hire_id, event_id, event_type, actor_id, actor_role, body, outcome) -> None:
        occurred = "2026-02-27T15:00:00-06:00"
        recorded = {
            "event_type": event_type,
            "actor_id": actor_id,
            "actor_role": actor_role,
            "occurred_at": occurred,
            "body": body,
            "hire_id": hire_id,
        }
        event = {
            "event_id": event_id,
            "event_type": event_type,
            "actor_id": actor_id,
            "actor_role": actor_role,
            "occurred_at": occurred,
            "hire_id": hire_id,
            "body": body,
            "body_json": json.dumps(body),
            "contents_key": json.dumps(recorded, sort_keys=True, separators=(",", ":"), ensure_ascii=False),
        }
        attempt = self.store.begin_attempt(event)
        self.assertEqual(attempt["action"], "run", attempt)
        self.store.finish_reply(event_id, outcome)

    def _activation(self, hire: dict, event_id: str) -> dict:
        tasks = []
        for task in hire["tasks"]:
            copied = dict(task)
            copied["evidence_refs"] = list(task.get("evidence_refs") or [])
            tasks.append(copied)
        return {
            "ok": True,
            "tasks": tasks,
            "messages": [
                {
                    "event_id": event_id,
                    "kind": "reply",
                    "body": "activate",
                    "actor_id": "actor-taylor-brooks",
                    "verified": True,
                }
            ],
            "decision": {
                "event_id": event_id,
                "hire_id": hire["hire_id"],
                "actor_id": "actor-taylor-brooks",
                "occurred_at": "2026-02-27T15:00:00-06:00",
                "route": "reply_reader",
                "proposal": None,
                "rule_result": "confirmed",
                "evidence_refs": [],
                "plan_version": 2,
            },
            "version": None,
            "plan_version": int(hire["plan_version"] or 0) + 1,
            "readiness": "ready",
            "readiness_reasons": [],
            "ledger": hire["ledger"],
            "follow_ups": hire.get("follow_ups", 0),
            "round_bodies": list(hire.get("round_bodies") or []),
            "failure": None,
            "follow_up": None,
            "activation": "active",
        }

    def _event(self, event_id, hire_id, actor_id, actor_role, event_type, body) -> dict:
        return {
            "event_id": event_id,
            "event_type": event_type,
            "hire_id": hire_id,
            "actor_id": actor_id,
            "actor_role": actor_role,
            "occurred_at": "2026-02-27T16:00:00-06:00",
            "body": body,
        }
