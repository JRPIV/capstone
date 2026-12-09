const API = "";

const RILEY_FACTS =
  "Riley Chen, start 2026-03-16, role Customer Support Representative, office Austin, manager Morgan Hale";

const RILEY_BODY = {
  employee_name: "Riley Chen",
  start_date: "2026-03-16",
  role: "Customer Support Representative",
  office: "Austin",
  manager_name: "Morgan Hale",
};

const WORDS = {
  needs_attention: "Needs attention",
  ready: "Ready",
  pending: "Pending",
  complete: "Complete",
  confirmed: "Confirmed",
  unconfirmed: "Unconfirmed",
  blocked: "Blocked",
};

const HR_PERSON = { name: "Alex Rivera", role: "HR coordinator" };

const ACTOR_NAMES = {
  "actor-alex-rivera": "Alex Rivera",
  "actor-taylor-brooks": "Taylor Brooks",
  "actor-sam-ortiz": "Sam Ortiz",
  "actor-morgan-hale": "Morgan Hale",
  "actor-jordan-lee": "Jordan Lee",
  "actor-riley-chen": "Riley Chen",
};

const REASON_NEXT = [
  { reason: "Policy acknowledgment is not complete.", task: "Policy acknowledgment", action: "Record the policy acknowledgment." },
  { reason: "Equipment is not confirmed.", task: "Equipment readiness", action: "Confirm a device for the start date." },
  { reason: "No permitted device is available by the start date.", task: "Equipment readiness", action: null },
  { reason: "The first-day meeting is not confirmed.", task: "First-day meeting", action: "Confirm the meeting for the current start date." },
];

const RULE_SENTENCE = {
  active_plan: "The plan is active. This case did not require an approval hold.",
  held_for_missing_role: "The role was not on the intake. No tasks were created.",
  hr_review_unsupported: "This role or location is waiting for HR review. No tasks were created.",
  proposed_plan: "A plan was proposed. It is not active until HR approves it.",
  approve_held_plan: "HR approved the held plan. The plan is active. Approval does not confirm missing evidence.",
  escalation_disposition: "HR recorded an escalation decision. Missing evidence stays missing.",
  follow_up: "A follow-up was sent. The task was not confirmed.",
  confirmed: "The case confirmed this fact.",
  escalated: "The issue was escalated to HR.",
  contextual_denial: "No permitted device is available by the start date.",
  unchanged_reply: "This reply was already recorded. No additional work was added.",
  published: "A policy answer was published from the approved passage.",
  manual_review: "No policy conclusion was published.",
  outside_the_pack: "Outside the pack. Routed to HR. No policy answer was published.",
  sender_cannot_establish_equipment: "This person cannot confirm equipment. The message was kept.",
  role_follow_up: "The case asked the manager to confirm the role.",
  start_date_change: "The start date was updated. Completed work stays complete.",
  task_acknowledge: "The policy acknowledgment was recorded.",
  task_confirm: "The meeting was confirmed for the current start.",
  task_held: "The meeting was recorded as held.",
  task_assigned: "Orientation was assigned.",
  task_complete: "The task was recorded complete.",
  task_update_retained: "The update was kept. It did not change the task.",
};

const DEVICE_WORDS = {
  assigned_laptop: "Assigned laptop",
  permitted_loaner: "Permitted loaner",
  unspecified: "Device not specified",
};

const POSTURE_WORDS = {
  explicit_commitment: "Commitment",
  possibility: "Possibility",
  delivery_estimate: "Delivery estimate",
  denial: "Denial",
  revocation: "Revocation",
};

const LOST_CONTACT =
  "The page lost contact with the API. The outcome of this event is unknown. It is not recorded as a failed event. Retry sends the same event again.";

const POLL_TIMEOUT =
  "The page stopped waiting after 60 seconds. The outcome of this event is unknown. It is not recorded as a failed event. Retry sends the same event again.";

const JORDAN_BODY = {
  employee_name: "Jordan Lee",
  start_date: "2026-03-02",
  role: "",
  office: "Austin",
  manager_name: "Sam Ortiz",
};

const JORDAN_FACTS =
  "Jordan Lee, start 2026-03-02, role blank, office Austin, manager Sam Ortiz";

const DEFAULT_OCCURRED = "2026-02-27T11:00:00-06:00";
const ROLE_EXAMPLE = "We hired a CSR";
const UNCERTAIN_EXAMPLE = "The assigned laptop won't arrive until Thursday, but a loaner may be available Monday.";
const REVOKE_EXAMPLE = "The loaner commitment is revoked.";
const POLICY_EXAMPLE = "Can IT provide an approved loaner by the start date?";

const REVIEW_BODY = {
  employee_name: "Riley Chen",
  start_date: "2026-03-16",
  role: "Customer Support Representative",
  office: "Dallas",
  manager_name: "Morgan Hale",
};

const REVIEW_FACTS =
  "Riley Chen, start 2026-03-16, role Customer Support Representative, office Dallas, manager Morgan Hale";

const ACTOR_ROLES = {
  "actor-alex-rivera": "HR coordinator",
  "actor-taylor-brooks": "IT fulfiller",
  "actor-sam-ortiz": "Hiring manager",
  "actor-morgan-hale": "Hiring manager",
  "actor-jordan-lee": "New hire",
  "actor-riley-chen": "New hire",
};

const ACTORS = {
  "actor-alex-rivera": "hr_coordinator",
  "actor-taylor-brooks": "it_fulfiller",
  "actor-sam-ortiz": "hiring_manager",
  "actor-morgan-hale": "hiring_manager",
  "actor-jordan-lee": "new_hire",
  "actor-riley-chen": "new_hire",
};

const TRACKED = new Set([
  "reply",
  "policy_question",
  "start_date_change",
  "deadline_reached",
  "hr_decision",
  "task_update",
]);

const eventTypeSelect = document.querySelector("#event-type");
const intakeFields = document.querySelector("#intake-fields");
const replyFields = document.querySelector("#reply-fields");
const senderSelect = document.querySelector("#sender");
const hireIdInput = document.querySelector("#hire-id");
const replyEventInput = document.querySelector("#reply-event-id");
const occurredInput = document.querySelector("#occurred-at");
const replyBody = document.querySelector("#reply-body");
const replyBodyName = document.querySelector("#reply-body-name");
const hrFields = document.querySelector("#hr-fields");
const taskFields = document.querySelector("#task-fields");
const taskName = document.querySelector("#task-name");
const taskAction = document.querySelector("#task-action");
const decisionType = document.querySelector("#decision-type");
const planVersionInput = document.querySelector("#plan-version");
const replyError = document.querySelector("#reply-error");
const scenarioSelect = document.querySelector("#scenario");
const scenarioError = document.querySelector("#scenario-error");
const scenarioFacts = document.querySelector("#scenario-facts");
const runButton = document.querySelector("#run");
const resetButton = document.querySelector("#reset");
const retryButton = document.querySelector("#retry");
const crewStatus = document.querySelector("#crew-status");
const demoLock = document.querySelector("#demo-lock");
const demoTokenInput = document.querySelector("#demo-token");
let demoToken = sessionStorage.getItem("demo-token") || "";
if (demoTokenInput) {
  demoTokenInput.value = demoToken;
  demoTokenInput.addEventListener("input", () => {
    demoToken = demoTokenInput.value.trim();
    sessionStorage.setItem("demo-token", demoToken);
  });
}
const statusDot = document.querySelector("#status-dot");
const statusDetail = document.querySelector("#status-detail");
const inlineError = document.querySelector("#inline-error");
const lastUpdated = document.querySelector("#last-updated");
const results = document.querySelector("#results");
const actionForm = document.querySelector("#action-form");
const startDateInput = document.querySelector("#start-date");
const startDateLabel = document.querySelector("#start-date-label");
const suggestions = document.querySelector("#suggestions");
const suggestionList = document.querySelector("#suggestion-list");
const idWarning = document.querySelector("#id-warning");
const newEventButton = document.querySelector("#new-event");
const copyEventButton = document.querySelector("#copy-event");
const copyHireButton = document.querySelector("#copy-hire");
const scenarioClock = document.querySelector("#scenario-clock");
const statusLine = document.querySelector("#status-line");
const attention = document.querySelector("#attention");
const completion = document.querySelector("#completion");
const positionHeading = document.querySelector("#position-heading");
const positionBody = document.querySelector("#position-body");
const approveDialog = document.querySelector("#approve-dialog");
const approveCopy = document.querySelector("#approve-copy");
const approveConfirm = document.querySelector("#approve-confirm");
const approveCancel = document.querySelector("#approve-cancel");
const tabs = [...document.querySelectorAll("[role=tab]")];
const panels = {
  tasks: document.querySelector("#panel-tasks"),
  activity: document.querySelector("#panel-activity"),
  policy: document.querySelector("#panel-policy"),
  decisions: document.querySelector("#panel-decisions"),
};
let activeTab = "tasks";
let lastSubmitted = null;
let approveReady = false;

let machine = "idle";
let failedSnapshot = null;
let lastVerified = null;
let visibleError = null;
let validationError = false;
let updatedAt = null;
let statusText = "";
let savedEventId = null;
let savedIntakeKey = null;
let intakeDispatched = false;
let recordedHireId = null;
let replayNote = false;
let replyValidation = "";
let displayedHireId = null;
let hireIdManual = false;
let occurredManual = false;
let clockHireKey = "";

hireIdInput.addEventListener("input", () => {
  hireIdManual = true;
});

occurredInput.addEventListener("input", () => {
  occurredManual = true;
});

senderSelect.addEventListener("change", () => {
  render();
});

scenarioSelect.addEventListener("change", () => {
  if (scenarioSelect.value) {
    validationError = false;
  }
  render();
});

eventTypeSelect.addEventListener("change", () => {
  const defaults = {
    intake: "actor-alex-rivera",
    reply: "actor-taylor-brooks",
    policy_question: "actor-riley-chen",
    start_date_change: "actor-alex-rivera",
    deadline_reached: "actor-alex-rivera",
    hr_decision: "actor-alex-rivera",
    task_update: "actor-jordan-lee",
  };
  if (defaults[eventTypeSelect.value]) {
    senderSelect.value = defaults[eventTypeSelect.value];
  }
  if (TRACKED.has(eventTypeSelect.value)) {
    if (!hireIdInput.value.trim() && lastVerified && !hireIdManual) {
      hireIdInput.value = lastVerified.hire_id;
    }
    if (!replyEventInput.value.trim()) {
      replyEventInput.value = crypto.randomUUID();
    }
  }
  replyValidation = "";
  render();
});

actionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (machine === "running") {
    return;
  }
  if (
    eventTypeSelect.value === "hr_decision" &&
    decisionType.value === "approve_held_plan" &&
    !approveReady
  ) {
    const hire = hireIdInput.value.trim() || "this hire";
    approveCopy.textContent = `Approve the held plan for ${hire} at plan version ${planVersionInput.value}. This records HR approval. It does not confirm missing evidence.`;
    approveDialog.showModal();
    return;
  }
  approveReady = false;
  if (TRACKED.has(eventTypeSelect.value)) {
    const missing = missingReplyField();
    if (missing) {
      replyValidation = `Enter the ${missing.name}.`;
      render();
      missing.focus();
      return;
    }
    beginTracked(trackedSnapshot());
    return;
  }
  const scenarioId = scenarioSelect.value;
  if (!scenarioId) {
    validationError = true;
    render();
    scenarioSelect.focus();
    return;
  }
  begin(snapshotFor(scenarioId));
});

resetButton.addEventListener("click", () => {
  if (machine === "running") {
    return;
  }
  machine = "idle";
  failedSnapshot = null;
  visibleError = null;
  validationError = false;
  replayNote = false;
  statusText = "";
  scenarioSelect.value = "";
  eventTypeSelect.value = "intake";
  replyBody.value = "";
  occurredManual = false;
  clockHireKey = "";
  occurredInput.value = DEFAULT_OCCURRED;
  savedEventId = null;
  savedIntakeKey = null;
  intakeDispatched = false;
  lastSubmitted = null;
  updatedAt = new Date();
  render();
});

newEventButton.addEventListener("click", () => {
  if (machine === "running") return;
  replyEventInput.value = crypto.randomUUID();
  render();
});

suggestions.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || machine === "running") {
    return;
  }
  event.preventDefault();
  const before = {
    eventId: replyEventInput.value,
    sender: senderSelect.value,
    hireId: hireIdInput.value,
    occurred: occurredInput.value,
  };
  replyBody.value = button.textContent;
  replyEventInput.value = before.eventId;
  senderSelect.value = before.sender;
  hireIdInput.value = before.hireId;
  occurredInput.value = before.occurred;
  render();
});

copyEventButton.addEventListener("click", () => copyText(replyEventInput.value));
copyHireButton.addEventListener("click", () => copyText(lastVerified?.hire_id || hireIdInput.value));

approveCancel.addEventListener("click", () => approveDialog.close());
approveConfirm.addEventListener("click", () => {
  approveReady = true;
  approveDialog.close();
  actionForm.requestSubmit();
});

for (const tab of tabs) {
  tab.addEventListener("click", () => selectTab(tab.id.replace("tab-", "")));
  tab.addEventListener("keydown", (event) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const index = tabs.indexOf(tab);
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : event.key === "ArrowRight" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
    selectTab(tabs[next].id.replace("tab-", ""));
    tabs[next].focus();
  });
}

function selectTab(name) {
  activeTab = name;
  for (const tab of tabs) {
    const selected = tab.id === `tab-${name}`;
    tab.setAttribute("aria-selected", selected ? "true" : "false");
    tab.tabIndex = selected ? 0 : -1;
  }
  for (const [key, panel] of Object.entries(panels)) {
    panel.hidden = key !== name;
  }
}

function copyText(value) {
  if (!value) return;
  navigator.clipboard?.writeText(value).catch(() => {});
}

retryButton.addEventListener("click", () => {
  if (machine !== "idle" || !failedSnapshot || !visibleError) {
    return;
  }
  const again = cloneSnapshot(failedSnapshot);
  if (TRACKED.has(again.kind)) {
    beginTracked(again);
    return;
  }
  begin(again);
});

function intakeContentsKey(snapshot) {
  return JSON.stringify({
    scenario_id: snapshot.scenario_id,
    body: snapshot.body,
    occurred_at: snapshot.occurred_at,
  });
}

function snapshotFor(scenarioId) {
  const bodies = {
    "jordan-blank": JORDAN_BODY,
    "review-office": REVIEW_BODY,
  };
  const clocks = {
    "jordan-blank": "2026-02-27T09:00:00-06:00",
    "review-office": "2026-03-13T10:00:00-05:00",
  };
  const body = structuredClone(bodies[scenarioId] || RILEY_BODY);
  const occurred_at = clocks[scenarioId] || "2026-03-13T09:00:00-05:00";
  const key = intakeContentsKey({ scenario_id: scenarioId, body, occurred_at });
  const replacing = Boolean(savedEventId && intakeDispatched && key !== savedIntakeKey);
  if (!savedEventId || replacing) {
    savedEventId = crypto.randomUUID();
    intakeDispatched = false;
  }
  savedIntakeKey = key;
  return {
    scenario_id: scenarioId,
    event_id: savedEventId,
    body,
    occurred_at,
    fresh_intake: replacing,
  };
}

function syncActionTarget(nextHireId) {
  if (!nextHireId || nextHireId === displayedHireId) {
    return;
  }
  const previous = displayedHireId;
  const field = hireIdInput.value.trim();
  const typedOther = hireIdManual && field !== "" && field !== previous;
  if (!typedOther) {
    hireIdInput.value = nextHireId;
    hireIdManual = false;
  }
  displayedHireId = nextHireId;
}

function cloneSnapshot(snapshot) {
  return structuredClone(snapshot);
}

function missingReplyField() {
  const labels = {
    policy_question: "question",
    start_date_change: "new start date",
    hr_decision: "rationale",
  };
  const textName = labels[eventTypeSelect.value] ?? "message";
  const fields = [
    [hireIdInput, "hire id"],
    [replyEventInput, "event id"],
    [occurredInput, "occurred at"],
  ];
  if (eventTypeSelect.value === "start_date_change") {
    fields.push([startDateInput, textName]);
  } else if (eventTypeSelect.value !== "deadline_reached" && eventTypeSelect.value !== "task_update") {
    fields.push([replyBody, textName]);
  }
  for (const [field, name] of fields) {
    if (!field.value.trim()) {
      return { focus: () => field.focus(), name };
    }
  }
  return null;
}

function trackedSnapshot() {
  const actorId = senderSelect.value;
  const kind = eventTypeSelect.value;
  let body = replyBody.value.trim();
  if (kind === "hr_decision") {
    body = {
      decision_type: decisionType.value,
      rationale: replyBody.value.trim(),
      plan_version: Number(planVersionInput.value),
    };
  }
  if (kind === "task_update") {
    body = { task: taskName.value, action: taskAction.value };
  }
  if (kind === "start_date_change") {
    body = startDateInput.value;
  }
  return {
    kind,
    event_id: replyEventInput.value.trim(),
    hire_id: hireIdInput.value.trim(),
    actor_id: actorId,
    actor_role: ACTORS[actorId],
    occurred_at: occurredInput.value.trim(),
    body,
  };
}

async function begin(snapshot) {
  const frozen = cloneSnapshot(snapshot);
  intakeDispatched = true;
  machine = "running";
  validationError = false;
  visibleError = null;
  replayNote = false;
  statusText = frozen.fresh_intake
    ? "This is a new intake. The event is being submitted."
    : "The event is being submitted.";
  render();
  document.body.dataset.submittedScenario = frozen.scenario_id;
  document.body.dataset.eventId = frozen.event_id;

  let response;
  try {
    response = await fetch(`${API}/events`, {
      method: "POST",
      headers: eventHeaders(),
      body: JSON.stringify({
        event_id: frozen.event_id,
        event_type: "intake",
        actor_id: "actor-alex-rivera",
        actor_role: "hr_coordinator",
        occurred_at: frozen.occurred_at,
        body: frozen.body,
      }),
      signal: AbortSignal.timeout(60000),
    });
  } catch {
    fail(frozen, LOST_CONTACT);
    return;
  }

  const ack = await readJson(response);
  if (!response.ok) {
    fail(frozen, refusalText(ack));
    return;
  }
  if (ack.event_id !== frozen.event_id || typeof ack.hire_id !== "string" || !ack.hire_id) {
    fail(frozen, LOST_CONTACT);
    return;
  }

  statusText = `Accepted. Event ${ack.event_id}. Hire ${ack.hire_id}.`;
  render();

  let hireResponse;
  try {
    hireResponse = await fetch(`${API}/hires/${encodeURIComponent(ack.hire_id)}`, {
      signal: AbortSignal.timeout(60000),
    });
  } catch {
    fail(frozen, LOST_CONTACT);
    return;
  }
  const hire = await readJson(hireResponse);
  if (!hireResponse.ok || hire.hire_id !== ack.hire_id) {
    fail(frozen, "The intake was accepted, but the hire could not be read. Retry sends the same event again.");
    return;
  }
  if (hire.failure) {
    const failureText = hire.failure.message || "The hire has a failure recorded.";
    fail(frozen, failureText);
    return;
  }

  replayNote = recordedHireId === hire.hire_id;
  recordedHireId = hire.hire_id;
  syncActionTarget(hire.hire_id);
  lastVerified = hire;
  machine = "done";
  failedSnapshot = null;
  visibleError = null;
  statusText = `Event ${frozen.event_id}.`;
  lastSubmitted = cloneSnapshot(frozen);
  updatedAt = new Date();
  render();
}

async function beginTracked(snapshot) {
  const frozen = cloneSnapshot(snapshot);
  const prior = lastVerified;
  const alreadyComplete = Boolean(
    prior && (prior.events ?? []).some((event) => event.event_id === frozen.event_id && event.state === "complete"),
  );
  machine = "running";
  replyValidation = "";
  visibleError = null;
  replayNote = false;
  statusText = "The event is being submitted.";
  lastSubmitted = cloneSnapshot(frozen);
  render();
  document.body.dataset.eventId = frozen.event_id;

  let response;
  try {
    response = await fetch(`${API}/events`, {
      method: "POST",
      headers: eventHeaders(),
      body: JSON.stringify({
        event_id: frozen.event_id,
        event_type: frozen.kind,
        hire_id: frozen.hire_id,
        actor_id: frozen.actor_id,
        actor_role: frozen.actor_role,
        occurred_at: frozen.occurred_at,
        body: frozen.body,
      }),
      signal: AbortSignal.timeout(60000),
    });
  } catch {
    fail(frozen, LOST_CONTACT);
    return;
  }

  const ack = await readJson(response);
  if (!response.ok) {
    fail(frozen, refusalText(ack));
    return;
  }
  if (ack.event_id !== frozen.event_id || ack.hire_id !== frozen.hire_id) {
    fail(frozen, LOST_CONTACT);
    return;
  }

  statusText = `Accepted. Event ${ack.event_id}. Hire ${ack.hire_id}. A result or a visible failure is expected within 60 seconds.`;
  render();

  let polled;
  try {
    polled = await pollEvent(ack.hire_id, ack.event_id);
  } catch {
    fail(frozen, LOST_CONTACT);
    return;
  }
  if (polled.timedOut) {
    fail(frozen, POLL_TIMEOUT);
    return;
  }
  const found = (polled.hire.events ?? []).find((event) => event.event_id === ack.event_id);
  if (found && found.state === "failed") {
    syncActionTarget(polled.hire.hire_id);
    lastVerified = polled.hire;
    const code = found.failure && found.failure.code ? found.failure.code : "model_failure";
    const message = found.failure && found.failure.message ? found.failure.message : "The event failed.";
    const alreadySaid = message.includes("No new verified fact was written.");
    const suffix = frozen.kind === "policy_question" || alreadySaid ? "" : " No new verified fact was written.";
    fail(frozen, `${code}: ${message}${suffix}`);
    return;
  }

  replayNote = alreadyComplete;
  recordedHireId = polled.hire.hire_id;
  syncActionTarget(polled.hire.hire_id);
  lastVerified = polled.hire;
  machine = "done";
  failedSnapshot = null;
  visibleError = null;
  statusText = `Event ${frozen.event_id}.`;
  updatedAt = new Date();
  render();
}

async function pollEvent(hireId, eventId) {
  const deadline = Date.now() + 60000;
  while (Date.now() < deadline) {
    const response = await fetch(`${API}/hires/${encodeURIComponent(hireId)}`, {
      signal: AbortSignal.timeout(10000),
    });
    const hire = await readJson(response);
    if (!response.ok) {
      throw new Error("hire");
    }
    const found = (hire.events ?? []).find((event) => event.event_id === eventId);
    if (found && (found.state === "complete" || found.state === "failed")) {
      return { hire, timedOut: false };
    }
    statusText = `Processing event ${eventId}. The case on screen is the last verified case.`;
    render();
    await delay(500);
  }
  return { hire: null, timedOut: true };
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function fail(snapshot, message) {
  machine = "idle";
  failedSnapshot = cloneSnapshot(snapshot);
  visibleError = message;
  replayNote = false;
  statusText = "";
  updatedAt = new Date();
  render();
}

function eventHeaders() {
  const headers = { "Content-Type": "application/json" };
  if (demoToken) {
    headers["X-Demo-Token"] = demoToken;
  }
  return headers;
}

function refusalText(body) {
  if (body.code === "event_mismatch") {
    return "event_mismatch: This event id was already used with different contents. The new contents were not applied. No second hire was created.";
  }
  if (body.code === "conflict") {
    const id = body.event_id ? ` Event ${body.event_id}.` : "";
    return `conflict: One event is already running. This submission was not started.${id}`;
  }
  if (body.code === "unreadable_input") {
    const message = body.message || "The intake could not be read.";
    return `unreadable_input: ${message} No new verified fact was written.`;
  }
  if (body.code && body.message) {
    return `${body.code}: ${body.message}`;
  }
  if (body.message) {
    return body.message;
  }
  return "The intake API refused this event.";
}

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function austinOffset(isoDate) {
  if (isoDate >= "2026-03-08" && isoDate < "2026-11-01") return "-05:00";
  return "-06:00";
}

function replyClockBefore(startDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(startDate || "");
  if (!match) return DEFAULT_OCCURRED;
  const day = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  day.setUTCDate(day.getUTCDate() - 1);
  const iso = day.toISOString().slice(0, 10);
  return `${iso}T15:00:00${austinOffset(iso)}`;
}

function syncReplyClock(hire) {
  if (!hire?.hire_id || !hire.start_date) return;
  const key = `${hire.hire_id}|${hire.start_date}`;
  if (key === clockHireKey) return;
  clockHireKey = key;
  if (occurredManual) return;
  occurredInput.value = replyClockBefore(hire.start_date);
}

function confirmationExample(startDate) {
  if (startDate === "2026-03-02") {
    return "A loaner will be ready on Monday, March 2, 2026.";
  }
  return "A loaner will be ready on Monday, March 16, 2026.";
}

function visibleSuggestions() {
  const kind = eventTypeSelect.value;
  const sender = senderSelect.value;
  if (kind === "policy_question") return [POLICY_EXAMPLE];
  if (kind !== "reply") return [];
  if (sender === "actor-sam-ortiz") return [ROLE_EXAMPLE];
  if (sender === "actor-taylor-brooks") {
    return [UNCERTAIN_EXAMPLE, confirmationExample(lastVerified?.start_date), REVOKE_EXAMPLE];
  }
  return [];
}

function renderSuggestions() {
  const items = visibleSuggestions();
  suggestions.hidden = items.length === 0;
  suggestionList.replaceChildren();
  for (const text of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    suggestionList.append(button);
  }
}

function render() {
  const running = machine === "running";
  const showRetry = machine === "idle" && failedSnapshot !== null && visibleError !== null;
  const kind = eventTypeSelect.value;
  const label = statusLabel();

  crewStatus.textContent = label;
  statusLine.textContent = label;
  statusDetail.textContent = statusText === label ? "" : statusText;
  inlineError.hidden = !visibleError;
  inlineError.textContent = visibleError ?? "";
  lastUpdated.textContent = updatedAt
    ? `Last received: ${updatedAt.toLocaleString()}`
    : "Last received: not yet";
  syncReplyClock(lastVerified);
  scenarioClock.textContent = `Scenario clock: ${occurredInput.value || "not set"} · Austin time`;

  eventTypeSelect.disabled = running;
  const tracked = TRACKED.has(kind);
  intakeFields.hidden = kind !== "intake";
  replyFields.hidden = !tracked;
  hrFields.hidden = kind !== "hr_decision";
  taskFields.hidden = kind !== "task_update";
  const hideBody = kind === "intake" || kind === "task_update" || kind === "start_date_change";
  replyBody.hidden = hideBody;
  document.querySelector("#reply-body-label").hidden = hideBody;
  startDateLabel.hidden = kind !== "start_date_change";
  renderSuggestions();
  const names = {
    policy_question: "Question",
    hr_decision: "Rationale",
    deadline_reached: "Note",
  };
  replyBodyName.textContent = names[kind] ?? "Message";
  const submitLabels = {
    intake: "Create intake",
    reply: "Send reply",
    policy_question: "Ask question",
    start_date_change: "Update start date",
    deadline_reached: "Check deadlines",
    hr_decision: "Record decision",
    task_update: "Record status",
  };
  runButton.textContent = submitLabels[kind] ?? "Submit";
  scenarioSelect.disabled = running;
  senderSelect.disabled = running;
  hireIdInput.disabled = running;
  replyEventInput.disabled = running;
  occurredInput.disabled = running;
  replyBody.disabled = running;
  startDateInput.disabled = running;
  runButton.disabled = running;
  for (const button of document.querySelectorAll(".guide button")) {
    button.disabled = running;
  }
  resetButton.disabled = running;
  newEventButton.disabled = running;
  retryButton.hidden = !showRetry;
  retryButton.disabled = running || !showRetry;
  idWarning.hidden = !editedSubmittedId();

  if (validationError) {
    scenarioError.hidden = false;
    scenarioSelect.setAttribute("aria-invalid", "true");
  } else {
    scenarioError.hidden = true;
    scenarioSelect.removeAttribute("aria-invalid");
  }
  replyError.hidden = !replyValidation;
  replyError.textContent = replyValidation;
  const facts = { "riley-complete": RILEY_FACTS, "jordan-blank": JORDAN_FACTS, "review-office": REVIEW_FACTS };
  scenarioFacts.hidden = !facts[scenarioSelect.value];
  scenarioFacts.textContent = facts[scenarioSelect.value] ?? "";
  renderCase();
}

function statusLabel() {
  if (visibleError && visibleError.includes("lost contact")) {
    return "Connection lost — outcome unknown";
  }
  if (visibleError && visibleError.includes("stopped waiting")) {
    return "Still waiting — outcome unknown";
  }
  if (visibleError) {
    return "Event failed";
  }
  if (machine === "running") {
    return "Processing event";
  }
  if (machine === "done" && replayNote) {
    return "Already processed. No additional work added.";
  }
  if (machine === "done") {
    return "Event complete";
  }
  return "Ready to submit";
}

function editedSubmittedId() {
  if (!lastSubmitted || eventTypeSelect.value === "intake") {
    return false;
  }
  const current = trackedSnapshot();
  return current.event_id === lastSubmitted.event_id && JSON.stringify(current) !== JSON.stringify(lastSubmitted);
}

function bandIsPriorCase() {
  if (machine === "running") return true;
  return Boolean(visibleError && visibleError.includes("outcome of this event is unknown"));
}

function personFromOwner(owner) {
  if (!owner || !String(owner).trim()) return { name: "Owner not named", role: "" };
  const parts = String(owner).split(",");
  const name = parts[0].trim();
  const role = parts.slice(1).join(",").trim();
  return { name, role: role ? role.charAt(0).toUpperCase() + role.slice(1) : "" };
}

function taskNamed(hire, name) {
  return (hire.tasks ?? []).find((task) => task && task.name === name) ?? null;
}

function planWasApproved(hire) {
  return (hire.decisions ?? []).some((item) => item && item.rule_result === "approve_held_plan");
}

function positionCopy(hire) {
  const name = hire.employee_name || "This hire";
  if (hire.activation === "held") return `${name} is waiting for a role. No tasks were created.`;
  if (hire.activation === "review") return `${name} is waiting for HR review. No tasks were created.`;
  if (hire.activation === "proposed") return `${name} has a proposed plan. It is not active until HR approves it.`;
  if (hire.activation === "active" && hire.readiness === "ready") return `${name} is ready for day one.`;
  if (hire.activation === "active") return `${name} is on an active plan. Day one needs attention.`;
  return `${name} is on an onboarding case.`;
}

function nextAction(hire) {
  if (hire.activation === "held") {
    return { name: hire.manager_name || "Hiring manager", role: "Hiring manager", action: "Confirm the role.", taskName: "" };
  }
  if (hire.activation === "review") {
    return { ...HR_PERSON, action: "Review this record. No tasks were created.", taskName: "" };
  }
  if (hire.activation === "proposed") {
    return { ...HR_PERSON, action: "Approve the held plan. Approval does not confirm missing evidence.", taskName: "" };
  }
  if (hire.activation === "active" && hire.readiness === "ready") {
    const open = (hire.tasks ?? []).filter((task) => task && task.execution_status === "pending").map((task) => task.name);
    if (open.length === 0) return { name: "No further action is recorded.", role: "", action: "", taskName: "" };
    return { name: "No readiness action.", role: "", action: `Still open: ${open.join(", ")}.`, taskName: "" };
  }
  for (const reason of hire.readiness_reasons ?? []) {
    const match = REASON_NEXT.find((item) => item.reason === reason);
    if (!match) continue;
    const person = personFromOwner(taskNamed(hire, match.task)?.owner);
    return { name: person.name, role: person.role, action: match.action || reason, taskName: match.task };
  }
  const reasons = hire.readiness_reasons ?? [];
  if (reasons.length > 0) {
    return { name: "Owner not named on this reason.", role: "", action: reasons[0], taskName: "" };
  }
  return { name: "No next action is recorded on this case.", role: "", action: "", taskName: "" };
}

function caseStages(hire) {
  if (!hire) {
    return [
      { key: "Record", state: "pending", word: "Pending", label: "No case yet." },
      { key: "Role", state: "pending", word: "Pending", label: "" },
      { key: "Plan", state: "pending", word: "Pending", label: "" },
      { key: "Day one", state: "pending", word: "Pending", label: "" },
    ];
  }
  const record = { key: "Record", state: "complete", word: "Complete", label: "Record received." };
  let role;
  if (hire.activation === "held") {
    role = { key: "Role", state: "current", word: "Current", label: "Role not recorded." };
  } else if (hire.activation === "review") {
    role = { key: "Role", state: "current", word: "Current", label: "Waiting for HR review." };
  } else if ((hire.activation === "proposed" || hire.activation === "active") && String(hire.role || "").trim()) {
    role = { key: "Role", state: "complete", word: "Complete", label: hire.role };
  } else {
    role = { key: "Role", state: "current", word: "Current", label: "Role not recorded." };
  }
  let plan;
  if (hire.activation === "active") {
    plan = {
      key: "Plan",
      state: "complete",
      word: "Complete",
      label: planWasApproved(hire) ? "Active. HR approved the held plan." : "Active. Approval not required.",
    };
  } else if (hire.activation === "proposed") {
    plan = {
      key: "Plan",
      state: "current",
      word: "Current",
      label: "Proposed. Not active until HR approves it.",
      labelTone: "attention",
    };
  } else {
    plan = { key: "Plan", state: "pending", word: "Pending", label: "Not created." };
  }
  let day;
  if (hire.activation === "active" && hire.readiness === "ready") {
    day = { key: "Day one", state: "complete", word: "Complete", label: "Ready." };
  } else if (hire.activation === "active") {
    day = { key: "Day one", state: "current", word: "Current", label: "Needs attention.", labelTone: "attention" };
  } else {
    day = { key: "Day one", state: "pending", word: "Pending", label: "Waiting until the plan is active." };
  }
  return [record, role, plan, day];
}

function taskChipState(hire, task, next) {
  if (hire.activation === "proposed") return { state: "attention", word: "Not active" };
  if (task.readiness === "blocked") return { state: "blocked", word: "Blocked" };
  if (next.taskName && task.name === next.taskName) return { state: "current", word: "Current" };
  if (task.execution_status === "complete" && task.readiness === "confirmed") return { state: "complete", word: "Complete" };
  return { state: "pending", word: "Pending" };
}

function blockerItems(hire) {
  const reasons = (hire.readiness_reasons ?? []).filter((reason) => typeof reason === "string" && reason.trim());
  if (reasons.length === 0 && hire.readiness === "ready") return [{ text: "Nothing needs attention.", person: "", quiet: true }];
  if (reasons.length === 0) return [];
  return reasons.map((reason) => {
    const match = REASON_NEXT.find((item) => item.reason === reason);
    if (match) {
      const person = personFromOwner(taskNamed(hire, match.task)?.owner);
      const who = person.role ? `${person.name}, ${person.role}` : person.name;
      return { text: reason, person: who, quiet: false };
    }
    if (reason === "The role was not on the intake.") {
      return { text: reason, person: hire.manager_name ? `${hire.manager_name}, Hiring manager` : "Hiring manager", quiet: false };
    }
    if (reason === "This role or location is not supported and is waiting for HR review.") {
      return { text: reason, person: "Alex Rivera, HR coordinator", quiet: false };
    }
    return { text: reason, person: "Owner not named on this reason.", quiet: false };
  });
}

function partyFromActor(actorId) {
  if (!actorId) return { name: "", role: "HR coordinator" };
  const name = ACTOR_NAMES[actorId];
  if (!name) return { name: actorId, role: "" };
  return { name, role: ACTOR_ROLES[actorId] || "" };
}

function partyLine(party) {
  if (!party) return "";
  if (party.name && party.role) return `${party.name}, ${party.role}`;
  return party.name || party.role || "";
}

function intakeVersion(hire) {
  return (hire.versions ?? []).find((item) =>
    item &&
    item.route === "intake" &&
    ["active_plan", "held_for_missing_role", "hr_review_unsupported"].includes(item.rule_result)
  );
}

function processSteps(hire) {
  const intake = intakeVersion(hire);
  const approved = (hire.decisions ?? []).find((item) => item && item.rule_result === "approve_held_plan");
  const proposed = (hire.versions ?? []).find((item) => item && item.rule_result === "proposed_plan");
  const activation = hire.activation;
  const intakeParty = intake && intake.actor_id ? partyFromActor(intake.actor_id) : { name: "", role: "HR coordinator" };
  let roleStatus = "Not required";
  if (activation === "held") roleStatus = "Awaiting action";
  else if (proposed || (activation === "active" && approved)) roleStatus = "Completed";
  else if (activation === "review" || intake?.rule_result === "hr_review_unsupported") roleStatus = "Not required";
  else if (activation === "active") roleStatus = "Not required";
  const manager = hire.manager_name
    ? { name: hire.manager_name, role: "Hiring manager" }
    : { name: "", role: "Hiring manager" };
  const roleParty = roleStatus === "Completed" && proposed?.actor_id
    ? partyFromActor(proposed.actor_id)
    : manager;
  const approveName = activation === "review" ? "Review employee record" : "Approve onboarding plan";
  let approveStatus = "Waiting on prerequisite";
  if (activation === "held") approveStatus = "Waiting on prerequisite";
  else if (activation === "proposed" || activation === "review") approveStatus = "Awaiting action";
  else if (approved) approveStatus = "Completed";
  else if (activation === "active") approveStatus = "Not required";
  const approveParty = approveStatus === "Completed" && approved?.actor_id
    ? partyFromActor(approved.actor_id)
    : { ...HR_PERSON };
  const planStatus = activation === "active" ? "Completed" : "Waiting on prerequisite";
  return [
    { name: "Employee intake", party: intakeParty, status: "Completed" },
    { name: "Role confirmation", party: roleParty, status: roleStatus },
    { name: approveName, party: approveParty, status: approveStatus },
    { name: "Plan activation", party: { name: "Automated", role: "" }, status: planStatus },
  ];
}

function processList(hire) {
  const wrap = document.createElement("div");
  const title = document.createElement("h3");
  title.className = "group-title";
  title.textContent = "Process steps";
  const list = document.createElement("ul");
  list.className = "task-rows";
  for (const step of processSteps(hire)) {
    const row = document.createElement("li");
    row.className = step.status === "Awaiting action" ? "task-row is-awaiting" : "task-row";
    const copy = document.createElement("div");
    const name = document.createElement("p");
    name.className = "task-name";
    name.textContent = step.name;
    const who = document.createElement("p");
    who.className = "task-glance";
    who.textContent = partyLine(step.party);
    copy.append(name, who);
    const word = document.createElement("p");
    const tone = step.status === "Completed" ? "complete" : step.status === "Awaiting action" ? "current" : "muted";
    word.className = `row-status state-${tone}`;
    word.textContent = step.status;
    row.append(copy, word);
    list.append(row);
  }
  wrap.append(title, list);
  return wrap;
}

function milestoneItem(stage, index, previous) {
  const item = document.createElement("li");
  item.className = `step state-${stage.state}${previous && previous.state === "complete" ? " link-done" : ""}`;
  const mark = document.createElement("span");
  mark.className = "step-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = stage.state === "complete" ? "✓" : String(index + 1);
  const word = document.createElement("p");
  word.className = "step-word";
  word.textContent = stage.word;
  const name = document.createElement("p");
  name.className = "step-name";
  name.textContent = stage.key;
  item.append(mark, word, name);
  if (stage.label) {
    const label = document.createElement("p");
    label.className = stage.labelTone === "attention" ? "step-label is-attention" : "step-label";
    label.textContent = stage.label;
    item.append(label);
  }
  return item;
}

function milestoneList(hire) {
  const list = document.createElement("ol");
  list.className = "stepper";
  list.setAttribute("aria-label", "Milestones");
  const stages = caseStages(hire);
  stages.forEach((stage, index) => list.append(milestoneItem(stage, index, stages[index - 1])));
  return list;
}

function nextActionBlock(next) {
  const action = document.createElement("div");
  action.className = "next-action";
  const kicker = document.createElement("p");
  kicker.className = "next-kicker";
  kicker.textContent = "Next";
  const heading = document.createElement("h3");
  heading.className = "next-detail";
  heading.textContent = next.name;
  action.append(kicker, heading);
  if (next.role) {
    const role = document.createElement("p");
    role.className = "next-who";
    role.textContent = next.role;
    action.append(role);
  }
  if (next.action) {
    const line = document.createElement("p");
    line.className = "next-action-line";
    line.textContent = next.action;
    action.append(line);
  }
  return action;
}

function renderPosition(hire) {
  if (!positionHeading || !positionBody) return;
  positionHeading.textContent = bandIsPriorCase() ? "Last verified case" : "Case position";
  if (!hire) {
    const line = document.createElement("p");
    line.className = "position-line";
    line.textContent = "No case loaded. Start an intake to create a fictional case.";
    positionBody.replaceChildren(line, milestoneList(null));
    return;
  }
  const next = nextAction(hire);
  const line = document.createElement("p");
  line.className = "position-line";
  line.textContent = positionCopy(hire);
  const action = nextActionBlock(next);
  const stages = milestoneList(hire);
  const taskWrap = document.createElement("div");
  const taskTitle = document.createElement("h3");
  taskTitle.className = "group-title";
  taskTitle.textContent = "Tasks";
  taskWrap.append(taskTitle);
  const tasks = hire.tasks ?? [];
  if (tasks.length === 0) {
    const empty = document.createElement("p");
    empty.className = "position-line";
    empty.textContent = hire.activation === "review"
      ? "No tasks were created. The role or location is waiting for HR review."
      : "No tasks were created. The role was not on the intake.";
    taskWrap.append(empty);
  } else {
    const chips = document.createElement("ul");
    chips.className = "task-rows";
    for (const task of tasks) {
      const chipState = taskChipState(hire, task, next);
      const chip = document.createElement("li");
      chip.className = "task-row";
      const copy = document.createElement("div");
      const title = document.createElement("p");
      title.className = "task-name";
      title.textContent = task.name;
      const glance = document.createElement("p");
      glance.className = "task-glance";
      const execution = WORDS[task.execution_status] ?? String(task.execution_status ?? "Pending");
      const readiness = WORDS[task.readiness] ?? String(task.readiness ?? "Unconfirmed");
      glance.textContent = `${task.owner || "Owner not named"} · ${execution} · ${readiness} · Due ${task.due_date || "—"} · Overdue ${task.overdue ? "Yes" : "No"} · Escalated ${task.escalated ? "Yes" : "No"}`;
      copy.append(title, glance);
      const word = document.createElement("p");
      word.className = `row-status state-${chipState.state}`;
      word.textContent = chipState.word;
      chip.append(copy, word);
      chips.append(chip);
    }
    taskWrap.append(chips);
  }
  const blockers = blockerItems(hire);
  const blockWrap = document.createElement("div");
  if (blockers.length > 0) {
    const blockTitle = document.createElement("h3");
    blockTitle.className = "group-title";
    blockTitle.textContent = "Blockers";
    const list = document.createElement("ul");
    list.className = "blocker-list";
    for (const blocker of blockers) {
      const item = document.createElement("li");
      if (blocker.quiet) item.className = "quiet";
      item.append(document.createTextNode(blocker.text));
      if (blocker.person) {
        const who = document.createElement("span");
        who.className = "who";
        who.textContent = ` · ${blocker.person}`;
        item.append(who);
      }
      list.append(item);
    }
    blockWrap.append(blockTitle, list);
  }
  positionBody.replaceChildren(line, action, stages, processList(hire), taskWrap, blockWrap);
}

function renderCase() {
  const hire = lastVerified;
  const heading = document.querySelector("#hire-heading");
  const subtitle = document.querySelector("#hire-subtitle");
  const avatar = document.querySelector("#avatar");
  const badge = document.querySelector("#readiness-badge");
  const meta = document.querySelector("#hire-meta");
  if (!hire) {
    heading.textContent = "No case loaded";
    subtitle.textContent = "Start an intake to create a fictional case.";
    avatar.textContent = "—";
    badge.hidden = true;
    meta.replaceChildren();
    attention.hidden = true;
    renderPosition(null);
    panels.tasks.replaceChildren(emptyLine("No tasks yet."));
    panels.activity.replaceChildren(emptyLine("No activity yet."));
    panels.policy.replaceChildren(policyEmpty());
    panels.decisions.replaceChildren(emptyLine("No HR decision is recorded."));
    completion.hidden = true;
    return;
  }
  const name = hire.employee_name || "Unnamed hire";
  heading.textContent = name;
  subtitle.textContent = `${hire.role || "Role not recorded"} · ${hire.location || "—"}`;
  avatar.textContent = initials(name);
  badge.hidden = false;
  badge.textContent = WORDS[hire.readiness] ?? String(hire.readiness ?? "—");
  badge.className = `badge ${hire.readiness === "ready" ? "ok" : "warn"}`;
  meta.replaceChildren(
    metaItem("Start date", hire.start_date || "—"),
    metaItem("Hiring manager", hire.manager_name || "—"),
    metaItem("Plan", `${activationLabel(hire.activation)} · Version ${hire.plan_version ?? "None"}`),
    metaItem("Hire ID", hire.hire_id),
  );
  attention.hidden = true;
  attention.replaceChildren();
  renderPosition(hire);
  const happened = whatHappened(hire);
  completion.hidden = !happened;
  completion.replaceChildren();
  if (happened) {
    completion.append(happened);
    const view = document.createElement("button");
    view.type = "button";
    view.textContent = "View result";
    view.addEventListener("click", () => selectTab(resultTab()));
    completion.append(view);
  }
  panels.tasks.replaceChildren(...taskRows(hire));
  panels.activity.replaceChildren(...activityRows(hire));
  panels.policy.replaceChildren(policyPanel(hire));
  panels.decisions.replaceChildren(decisionPanel(hire));
}

function resultTab() {
  const kind = eventTypeSelect.value;
  if (kind === "policy_question") return "policy";
  if (kind === "hr_decision") return "decisions";
  return "tasks";
}

function emptyLine(text) {
  const p = document.createElement("p");
  p.className = "empty panel-body";
  p.textContent = text;
  return p;
}

function metaItem(term, value) {
  const wrap = document.createElement("div");
  const dt = document.createElement("dt");
  dt.textContent = term;
  const dd = document.createElement("dd");
  dd.textContent = value;
  wrap.append(dt, dd);
  return wrap;
}

function initials(name) {
  const parts = name.split(" ").filter(Boolean);
  return parts.slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "—";
}

function activationLabel(value) {
  return { active: "Active", proposed: "Proposed", held: "Held", review: "In review" }[value] ?? "—";
}

function taskRows(hire) {
  const tasks = hire.tasks ?? [];
  if (tasks.length === 0) return [emptyLine("Zero tasks were created.")];
  return tasks.map((task) => {
    const article = document.createElement("article");
    article.className = "task";
    const top = document.createElement("div");
    top.className = "task-line";
    const title = document.createElement("h3");
    title.textContent = task.name;
    const chip = document.createElement("span");
    chip.className = `chip ${task.readiness === "blocked" ? "bad" : task.readiness === "confirmed" || task.execution_status === "complete" ? "ok" : "warn"}`;
    chip.textContent = WORDS[task.readiness] ?? String(task.readiness);
    top.append(title, chip);
    const owner = document.createElement("p");
    owner.className = "task-meta";
    owner.textContent = `${task.owner || "—"} · Due ${task.due_date || "—"}`;
    const state = document.createElement("p");
    state.className = "task-meta";
    state.textContent = `Execution ${WORDS[task.execution_status] ?? task.execution_status} · Readiness ${WORDS[task.readiness] ?? task.readiness}`;
    const flags = document.createElement("p");
    flags.className = "task-meta";
    flags.textContent = `Overdue: ${task.overdue ? "yes" : "no"} · Escalated: ${task.escalated ? "yes" : "no"}`;
    const evidence = document.createElement("p");
    evidence.className = "task-meta";
    const refs = Array.isArray(task.evidence_refs) && task.evidence_refs.length ? task.evidence_refs.join(", ") : "None recorded";
    evidence.textContent = `Evidence: ${refs}`;
    const reason = blockedTaskReason(hire, task);
    article.append(top, owner, state, flags, evidence);
    if (reason) {
      const extra = document.createElement("p");
      extra.textContent = reason;
      article.append(extra);
    }
    return article;
  });
}

function activityRows(hire) {
  const rows = timelineModels(hire);
  if (rows.length === 0) return [emptyLine("No activity yet.")];
  return rows.map(renderTimelineRow);
}

function timelineModels(hire) {
  const versions = (hire.versions ?? []).filter((item) => item && item.event_id);
  const decisions = (hire.decisions ?? []).filter((item) => item && item.event_id);
  const messages = hire.messages ?? [];
  const events = hire.events ?? [];
  const buckets = new Map();
  const bucket = (id) => {
    if (!buckets.has(id)) buckets.set(id, { event_id: id, versions: [], decisions: [], messages: [] });
    return buckets.get(id);
  };
  for (const version of versions) bucket(version.event_id).versions.push(version);
  for (const decision of decisions) bucket(decision.event_id).decisions.push(decision);
  const intake = versions.find((item) => item.route === "intake");
  for (const message of messages) {
    if (typeof message === "string") {
      if (intake) bucket(intake.event_id).messages.push(message);
      continue;
    }
    if (message && message.event_id && buckets.has(message.event_id)) {
      bucket(message.event_id).messages.push(message);
    }
  }
  const dated = [];
  for (const row of buckets.values()) {
    const source = [...row.versions, ...row.decisions].find((item) => item.occurred_at);
    if (!source) continue;
    dated.push({ ...row, occurred_at: source.occurred_at, record: timelineRecord(row) });
  }
  dated.sort((left, right) => left.occurred_at < right.occurred_at ? -1 : left.occurred_at > right.occurred_at ? 1 : 0);
  const datedIds = new Set(dated.map((row) => row.event_id));
  const extras = [];
  for (const event of events) {
    if (!event || datedIds.has(event.event_id)) continue;
    const attached = messages.filter((message) => message && message.event_id === event.event_id);
    extras.push({ undated: true, event, messages: attached });
  }
  return [...dated, ...extras];
}

function timelineRecord(row) {
  const hr = row.decisions.find((item) => item.decision_type === "approve_held_plan" || item.decision_type === "escalation_disposition");
  if (hr) return hr;
  const withProposal = [...row.decisions, ...row.versions].find((item) => item.proposal && typeof item.proposal === "object");
  if (withProposal) return withProposal;
  return row.decisions[0] || row.versions[0] || null;
}

function handlingFor(record) {
  if (!record) return { kind: "rules", label: "Rules only. No assistant reading." };
  if (record.decision_type === "approve_held_plan" || record.decision_type === "escalation_disposition") {
    return { kind: "human", label: "HR decision." };
  }
  const route = record.route;
  const proposal = record.proposal;
  if (route === "policy_router") return { kind: "rules", label: "Rules only. No assistant reading." };
  if (route === "reply_reader" && proposal == null) return { kind: "rules", label: "Rules only. No assistant reading was applied." };
  if (route === "reply_reader" && proposal && typeof proposal === "object") {
    return { kind: "assistant", label: "Assistant reading. The case then applied its rules." };
  }
  if (route === "policy_answerer") return { kind: "assistant", label: "Assistant reading, then checked against the policy pack." };
  if ((route === "intake" || route === "plan") && proposal == null) return { kind: "rules", label: "Rules only. No assistant reading." };
  return { kind: "rules", label: "Rules only. No assistant reading." };
}

function readingLines(record, messages) {
  const proposal = record && record.proposal;
  const lines = [];
  if (proposal && typeof proposal === "object") {
    if (typeof proposal.claimed_fact === "string" && proposal.claimed_fact.trim()) {
      lines.push(`Reading: ${proposal.claimed_fact.trim()}`);
    }
    if (proposal.uncertainty === true) lines.push("The reading was marked uncertain.");
    if (proposal.uncertainty === false) lines.push("The reading was not marked uncertain.");
    if (Array.isArray(proposal.date_candidates) && proposal.date_candidates.length > 0) {
      lines.push(`Dates in the reading: ${proposal.date_candidates.join(", ")}`);
    }
    for (const statement of Array.isArray(proposal.statements) ? proposal.statements : []) {
      if (!statement || typeof statement !== "object") continue;
      if (DEVICE_WORDS[statement.device]) lines.push(DEVICE_WORDS[statement.device]);
      if (POSTURE_WORDS[statement.posture]) lines.push(POSTURE_WORDS[statement.posture]);
      if (statement.ready_date) lines.push(`Ready date ${statement.ready_date}`);
      if (typeof statement.excerpt === "string" && statement.excerpt) lines.push(`Words used: ${statement.excerpt}`);
    }
  }
  const rule = record && record.rule_result;
  if (rule === "published") {
    for (const message of messages) {
      if (message && message.citation) lines.push(`Citation ${message.citation}`);
    }
  }
  if (rule === "manual_review" || rule === "outside_the_pack") lines.push("The reading was not published.");
  return lines;
}

function recordedSentence(record) {
  const rule = record && record.rule_result;
  if (!rule) return "";
  return RULE_SENTENCE[rule] || `The case recorded “${rule}”.`;
}

function actorName(actorId) {
  if (!actorId) return "No person recorded";
  return ACTOR_NAMES[actorId] || actorId;
}

function renderTimelineRow(row) {
  const article = document.createElement("article");
  if (row.undated) {
    article.className = "event timeline-row";
    const when = document.createElement("p");
    when.className = "when";
    when.textContent = "The case read did not include a time.";
    const state = document.createElement("p");
    const stateWord = { processing: "Processing", complete: "Complete", failed: "Failed" }[row.event.state] || row.event.state || "Unknown";
    state.textContent = stateWord;
    article.append(when, state);
    if (row.event.failure) {
      const failure = document.createElement("p");
      failure.textContent = row.event.failure.message || "This event failed.";
      article.append(failure);
    }
    appendTimelineMessages(article, row.messages);
    return article;
  }
  const handling = handlingFor(row.record);
  const tone = handling.kind === "assistant" ? "handling-assistant" : handling.kind === "human" ? "handling-human" : "handling-rules";
  article.className = `event timeline-row ${tone}`;
  const when = document.createElement("p");
  when.className = "when";
  when.textContent = row.occurred_at;
  const who = document.createElement("p");
  who.textContent = actorName(row.record && row.record.actor_id);
  const how = document.createElement("p");
  how.className = "handling";
  how.textContent = handling.label;
  article.append(when, who, how);
  if (handling.kind === "assistant") {
    const lines = readingLines(row.record, row.messages);
    if (lines.length > 0) {
      const reading = document.createElement("div");
      reading.className = "reading";
      const label = document.createElement("p");
      label.className = "part-label";
      label.textContent = "What the assistant read";
      reading.append(label);
      for (const text of lines) {
        const line = document.createElement("p");
        line.textContent = text;
        reading.append(line);
      }
      article.append(reading);
    }
  }
  const recorded = document.createElement("div");
  recorded.className = "recorded";
  const recordedLabel = document.createElement("p");
  recordedLabel.className = "part-label";
  recordedLabel.textContent = "What the case recorded";
  recorded.append(recordedLabel);
  const sentence = recordedSentence(row.record);
  if (sentence) {
    const line = document.createElement("p");
    line.textContent = sentence;
    recorded.append(line);
  }
  appendTimelineMessages(recorded, row.messages);
  article.append(recorded);
  return article;
}

function appendTimelineMessages(parent, messages) {
  for (const message of messages ?? []) {
    if (typeof message === "string") {
      const line = document.createElement("p");
      line.textContent = message;
      parent.append(line);
      continue;
    }
    if (!message) continue;
    if (message.body) {
      const line = document.createElement("p");
      line.textContent = message.body;
      parent.append(line);
    }
    if (message.citation) {
      const cite = document.createElement("p");
      cite.textContent = message.body ? `Citation ${message.citation}. ${message.body}` : `Citation ${message.citation}`;
      parent.append(cite);
    }
    if (message.deadline) {
      const due = document.createElement("p");
      due.textContent = `Reply by ${message.deadline}`;
      parent.append(due);
    }
  }
}

function policyEmpty() {
  const wrap = document.createElement("div");
  wrap.className = "panel-body";
  const title = document.createElement("h3");
  title.textContent = "No policy questions yet.";
  const note = document.createElement("p");
  note.textContent = "Supported question patterns are limited. A published answer is the exact approved passage and its citation. It does not confirm equipment.";
  wrap.append(title, note);
  return wrap;
}

function policyPanel(hire) {
  const questions = (hire.messages ?? []).filter((message) => message && message.kind === "policy_question");
  if (questions.length === 0) return policyEmpty();
  const wrap = document.createElement("div");
  for (const question of questions) {
    const card = document.createElement("article");
    card.className = "policy-card";
    const asked = document.createElement("h3");
    asked.textContent = question.body || "Question";
    card.append(asked);
    const related = (hire.messages ?? []).filter((message) => message && message.event_id === question.event_id && message.kind !== "policy_question");
    const lines = policyLines(related);
    if (lines) card.append(lines);
    else {
      const none = document.createElement("p");
      none.textContent = "No policy answer was published.";
      card.append(none);
    }
    wrap.append(card);
  }
  const limit = document.createElement("p");
  limit.className = "panel-body";
  limit.textContent = "Supported question patterns are limited.";
  wrap.append(limit);
  return wrap;
}

function decisionPanel(hire) {
  const wrap = document.createElement("div");
  wrap.className = "panel-body";
  const state = document.createElement("h3");
  state.textContent = `Plan is ${activationLabel(hire.activation).toLowerCase()}.`;
  const note = document.createElement("p");
  note.textContent = hire.activation === "active" && !(hire.decisions ?? []).some((item) => item.decision_type)
    ? "This case did not require an approval hold. HR approval does not confirm missing evidence."
    : "HR approval does not confirm missing evidence.";
  wrap.append(state, note);
  const decisions = (hire.decisions ?? []).filter((item) => item && item.decision_type);
  if (decisions.length === 0 && hire.activation !== "proposed" && hire.activation !== "held") {
    return wrap;
  }
  if (hire.activation === "proposed") {
    const pending = document.createElement("p");
    pending.textContent = "Proposed plan. It is not active until HR approves it.";
    wrap.append(pending);
  }
  for (const decision of decisions) {
    const card = document.createElement("article");
    card.className = "decision";
    const title = document.createElement("h3");
    title.textContent = decision.decision_type;
    const who = document.createElement("p");
    who.textContent = `${decision.actor_id || "—"} · plan version ${decision.plan_version ?? "—"}`;
    const rationale = document.createElement("p");
    rationale.textContent = decision.rationale || decision.rule_result || "";
    card.append(title, who, rationale);
    if (decision.needs_review) {
      const flag = document.createElement("p");
      flag.textContent = "Needs review";
      card.append(flag);
    }
    wrap.append(card);
  }
  return wrap;
}

function whatHappened(hire) {
  const lines = Array.isArray(hire.case_summary) ? hire.case_summary : [];
  if (lines.length === 0) {
    return null;
  }
  const block = document.createElement("div");
  const heading = document.createElement("p");
  heading.className = "case-label";
  heading.textContent = "What happened";
  block.append(heading);
  for (const text of lines) {
    const line = document.createElement("p");
    line.textContent = text;
    block.append(line);
  }
  return block;
}

function policyLines(messages) {
  const answers = messages.filter((message) => message.kind === "policy_answer");
  const referral = messages.some((message) => message.kind === "policy_referral");
  const review = messages.some((message) => message.kind === "policy_review");
  if (answers.length === 0 && !referral && !review) {
    return null;
  }
  const block = document.createDocumentFragment();
  if (referral) {
    const line = document.createElement("p");
    line.textContent = "Outside the pack. Routed to HR. No policy answer was published.";
    block.append(line);
  }
  if (review) {
    const line = document.createElement("p");
    line.textContent = "Manual review. No policy conclusion was published.";
    block.append(line);
  }
  for (const answer of answers) {
    const line = document.createElement("p");
    line.textContent = `${answer.citation}: ${answer.body}`;
    block.append(line);
  }
  return block;
}

function caseList(hire) {
  const dl = document.createElement("dl");
  addPair(dl, "Activation", hire.activation ?? "active");
  addPair(dl, "Readiness", WORDS[hire.readiness] ?? String(hire.readiness));
  addReasons(dl, hire.readiness_reasons ?? []);
  addPair(dl, "Start date", hire.start_date);
  addPair(dl, "Role", hire.role);
  addPair(dl, "Location", hire.location);
  addTasks(dl, hire);
  addPair(dl, "Hire id", hire.hire_id);
  addPair(dl, "Event id", document.body.dataset.eventId ?? "");
  addPair(dl, "Plan version", hire.plan_version == null ? "None" : String(hire.plan_version));
  if (hire.failure) {
    addPair(dl, "Failure", hire.failure.message || JSON.stringify(hire.failure));
  }
  return dl;
}

function addPair(dl, term, value) {
  const dt = document.createElement("dt");
  dt.textContent = term;
  const dd = document.createElement("dd");
  dd.textContent = value;
  dl.append(dt, dd);
}

function addReasons(dl, reasons) {
  const dt = document.createElement("dt");
  dt.textContent = "What needs attention";
  const dd = document.createElement("dd");
  if (reasons.length === 0) {
    dd.textContent = "Nothing needs attention.";
  } else {
    const list = document.createElement("ul");
    for (const reason of reasons) {
      const item = document.createElement("li");
      item.textContent = reason;
      list.append(item);
    }
    dd.append(list);
  }
  dl.append(dt, dd);
}

function addTasks(dl, hire) {
  const dt = document.createElement("dt");
  dt.textContent = "Tasks";
  const dd = document.createElement("dd");
  const tasks = hire.tasks ?? [];
  if (tasks.length === 0) {
    dd.textContent = "Zero tasks were created.";
    dl.append(dt, dd);
    return;
  }
  const list = document.createElement("ul");
  list.className = "tasks";
  for (const task of tasks) {
    const item = document.createElement("li");
    const evidence = Array.isArray(task.evidence_refs) && task.evidence_refs.length > 0
      ? task.evidence_refs.join(", ")
      : "None recorded";
    const rows = [
      line("Task", task.name),
      line("Owner", task.owner),
      line("Execution", WORDS[task.execution_status] ?? String(task.execution_status)),
      line("Readiness", WORDS[task.readiness] ?? String(task.readiness)),
    ];
    const reason = blockedTaskReason(hire, task);
    if (reason) {
      rows.push(line("Reason", reason));
    }
    rows.push(
      line("Due", task.due_date),
      line("Overdue", task.overdue ? "yes" : "no"),
      line("Escalated", task.escalated ? "yes" : "no"),
      line("Evidence", evidence),
    );
    item.append(...rows);
    list.append(item);
  }
  dd.append(list);
  dl.append(dt, dd);
}

function blockedTaskReason(hire, task) {
  if (!task || task.readiness !== "blocked") {
    return "";
  }
  const reasons = (hire.readiness_reasons ?? []).filter((reason) => typeof reason === "string" && reason.trim());
  const otherNames = (hire.tasks ?? [])
    .filter((other) => other && other.name && other.name !== task.name)
    .map((other) => other.name.toLowerCase());
  const own = reasons.filter((reason) => {
    const text = reason.toLowerCase();
    return !otherNames.some((name) => text.includes(name));
  });
  return own.join(" ");
}

function followUpMessages(hire) {
  return (hire.messages ?? []).filter(
    (message) => message && (message.kind === "follow_up" || message.kind === "role_follow_up"),
  );
}

function line(name, value) {
  const p = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = `${name}: `;
  p.append(strong, document.createTextNode(value ?? ""));
  return p;
}

render();

fetch(`${API}/health`)
  .then((response) => response.json())
  .then((body) => {
    if (body && body.demo_lock && demoLock) {
      demoLock.hidden = false;
    }
  })
  .catch(() => {});
