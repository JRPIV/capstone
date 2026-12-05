"""Usage traces stay off unless a directory is set, and they omit the key."""

import os
import tempfile
import time
import unittest
from pathlib import Path

from onboarding.usage import record_kickoff


class UsageTraceTests(unittest.TestCase):
    def test_trace_records_token_counts_without_calling_a_provider(self) -> None:
        previous_dir = os.environ.get("ONBOARDING_TRACE_DIR")
        previous_key = os.environ.get("GEMINI_API_KEY")
        previous_model = os.environ.get("GEMINI_MODEL_NAME")
        try:
            with tempfile.TemporaryDirectory() as directory:
                os.environ["ONBOARDING_TRACE_DIR"] = directory
                os.environ["GEMINI_API_KEY"] = "synthetic-secret-value"
                os.environ["GEMINI_MODEL_NAME"] = "synthetic-secret-value"

                class Result:
                    token_usage = type(
                        "Usage",
                        (),
                        {
                            "prompt_tokens": 11,
                            "completion_tokens": 7,
                            "total_tokens": 18,
                            "successful_requests": 1,
                        },
                    )()

                record_kickoff("read_equipment_reply", time.perf_counter(), Result(), None)
                text = (Path(directory) / "usage.jsonl").read_text(encoding="utf-8")
        finally:
            _restore("ONBOARDING_TRACE_DIR", previous_dir)
            _restore("GEMINI_API_KEY", previous_key)
            _restore("GEMINI_MODEL_NAME", previous_model)
        self.assertIn('"total_tokens": 18', text)
        self.assertIn("[redacted]", text)
        self.assertNotIn("synthetic-secret-value", text)

    def test_trace_writes_nothing_when_the_directory_is_unset(self) -> None:
        previous = os.environ.pop("ONBOARDING_TRACE_DIR", None)
        try:
            with tempfile.TemporaryDirectory() as directory:
                record_kickoff("answer_policy_question", time.perf_counter(), None, None)
                self.assertEqual(list(Path(directory).iterdir()), [])
        finally:
            _restore("ONBOARDING_TRACE_DIR", previous)


def _restore(name: str, value: str | None) -> None:
    if value is None:
        os.environ.pop(name, None)
    else:
        os.environ[name] = value


if __name__ == "__main__":
    unittest.main()
