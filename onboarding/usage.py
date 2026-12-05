"""Redacted CrewAI usage records.

Writes only when ONBOARDING_TRACE_DIR is set. The file never stores the
provider key or the model text.
"""

import json
import os
import time
from pathlib import Path


def trace_directory() -> Path | None:
    raw = os.environ.get("ONBOARDING_TRACE_DIR", "").strip()
    if not raw:
        return None
    path = Path(raw)
    path.mkdir(parents=True, exist_ok=True)
    return path


def step_callback():
    """Return a CrewAI step callback, or None when tracing is off."""
    if trace_directory() is None:
        return None

    def _step(step: object) -> None:
        append_trace({"kind": "step", "step_type": type(step).__name__, "tool_calls": []})

    return _step


def record_kickoff(task: str, started: float, result: object, error: str | None) -> None:
    usage = getattr(result, "token_usage", None) if result is not None else None
    append_trace(
        {
            "kind": "kickoff",
            "task": task,
            "model": os.environ.get("GEMINI_MODEL_NAME", ""),
            "latency_ms": round((time.perf_counter() - started) * 1000, 1),
            "usage_supplied": usage is not None,
            "prompt_tokens": _number(usage, "prompt_tokens"),
            "completion_tokens": _number(usage, "completion_tokens"),
            "total_tokens": _number(usage, "total_tokens"),
            "successful_requests": _number(usage, "successful_requests"),
            "tool_calls": [],
            "stop_reason": error,
        }
    )


def append_trace(body: dict) -> None:
    directory = trace_directory()
    if directory is None:
        return
    safe = dict(body)
    safe["recorded_at"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    text = json.dumps(safe, sort_keys=True)
    secret = os.environ.get("GEMINI_API_KEY", "").strip()
    if secret:
        text = text.replace(secret, "[redacted]")
    with (directory / "usage.jsonl").open("a", encoding="utf-8") as handle:
        handle.write(text + "\n")


def _number(usage: object, name: str):
    if usage is None:
        return None
    value = getattr(usage, name, None)
    if value is None:
        return None
    try:
        return int(value)
    except (TypeError, ValueError):
        return None
