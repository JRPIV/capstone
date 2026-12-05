"""Last write check. Python refuses a prohibited activation or fabricated evidence."""

HR_ACTOR = "actor-alex-rivera"
HR_ROLE = "hr_coordinator"
GATED = {"held", "proposed"}
INTAKE_ACTIVATIONS = {"active", "held", "proposed", "review"}


class NeverAction(Exception):
    """The case write is refused. No new activation and no new evidence are stored."""

    def __init__(self, message: str) -> None:
        super().__init__(message)
        self.message = message


def allow_initial_intake(event: dict, activation: str) -> None:
    """BR-1. A brand-new hire is not a transition out of a held or proposed plan.

    A complete supported intake may be active. A blank role may be held.
    An unsupported role or location may be review.
    """
    if event.get("event_type") != "intake":
        raise NeverAction("A new plan can be opened only by intake.")
    if activation not in INTAKE_ACTIVATIONS:
        raise NeverAction("This intake activation is not allowed.")


def enforce_transition(
    current_activation: str,
    next_activation: str,
    current_tasks: list,
    next_tasks: list,
    event: dict,
    decision: dict | None,
) -> None:
    """A held or proposed plan becomes active only through HR approval.

    That approval copies the existing tasks. It cannot add evidence,
    mark a task confirmed, or mark a task complete.
    """
    approval = _is_hr_approval(event)
    activating = current_activation in GATED and next_activation == "active"
    if activating and (current_activation != "proposed" or not approval):
        raise NeverAction("A held or proposed plan was not activated. No evidence was added.")
    if approval and (
        _approval_adds_evidence(current_tasks, next_tasks) or _decision_adds_evidence(decision)
    ):
        raise NeverAction("HR approval did not add evidence. The plan was not changed.")


def _is_hr_approval(event: dict) -> bool:
    body = event.get("body")
    return (
        event.get("event_type") == "hr_decision"
        and event.get("actor_id") == HR_ACTOR
        and event.get("actor_role") == HR_ROLE
        and isinstance(body, dict)
        and body.get("decision_type") == "approve_held_plan"
    )


def _approval_adds_evidence(current_tasks: list, next_tasks: list) -> bool:
    current = {task["name"]: task for task in current_tasks}
    if set(current) != {task["name"] for task in next_tasks}:
        return True
    for task in next_tasks:
        before = current[task["name"]]
        if set(before.get("evidence_refs") or []) != set(task.get("evidence_refs") or []):
            return True
        if before.get("readiness") != task.get("readiness"):
            return True
        if before.get("execution_status") != task.get("execution_status"):
            return True
    return False


def _decision_adds_evidence(decision: dict | None) -> bool:
    if not isinstance(decision, dict):
        return False
    return bool(decision.get("evidence_refs"))
