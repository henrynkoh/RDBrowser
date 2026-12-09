import assert from "node:assert/strict";
import test from "node:test";
import { PASSAGES, patternById } from "../src/model.js";
import { activity, blankTask, createJob, resumeTask, seedJob, tickJob } from "../src/engine.js";

const passage = PASSAGES[0];
const secret = "SUPER_SECRET_SENTINEL_42";

test("a tick fills open lanes and does not invent a secret", () => {
  const job = {
    id: "j",
    passageId: passage.id,
    tasks: ["long", "short", "blog", "sns", "media", "letter"].map((id) => blankTask(id)),
  };
  const next = tickJob(job, { passage, step: 10, parallel: 4, dt: 1 });
  assert.equal(next.tasks.filter((task) => task.status === "running").length, 4);
  assert.equal(JSON.stringify(next).includes(secret), false);
});

test("a sensitive compose stops for the human and a local kit can finish", () => {
  const held = tickJob(
    {
      id: "hold",
      passageId: passage.id,
      tasks: [blankTask("sns", { status: "running", stage: 2, progress: 90, draft: "" })],
    },
    { passage, step: 20 }
  ).tasks[0];
  assert.equal(held.status, "needs-human");
  assert.match(held.draft, /Not posted/);
  assert.equal(held.draft.includes(secret), false);

  const done = tickJob(
    {
      id: "local",
      passageId: passage.id,
      tasks: [blankTask("media", { status: "running", stage: 2, progress: 90 })],
    },
    { passage, step: 20 }
  ).tasks[0];
  assert.equal(done.status, "done");
  assert.match(done.draft, /Local media kit/);
});

test("resume requires a sealed slot and still does not copy a secret", () => {
  const job = {
    id: "resume",
    tasks: [blankTask("long", { status: "needs-human", stage: 3, progress: 100, draft: "Outline only" })],
  };
  const blocked = resumeTask(job, "long", { sealed: false }).tasks[0];
  assert.equal(blocked.status, "needs-human");
  assert.equal(blocked.holdReason, "missing-slot");

  const opened = resumeTask(job, "long", { sealed: true }).tasks[0];
  assert.equal(opened.status, "done");
  assert.match(opened.draft, /secret was not read/);
  assert.equal(opened.draft.includes(secret), false);
});

test("the seeded swarm is already in motion and the keeper is visible", () => {
  const job = seedJob(passage);
  const lanes = activity(job.tasks);
  assert.equal(lanes.find((lane) => lane.id === "longform").active, true);
  assert.equal(lanes.find((lane) => lane.id === "keeper").active, true);
  assert.equal(job.tasks.find((task) => task.patternId === "sns").status, "needs-human");
  const created = createJob({ id: "workman" }, passage, 10);
  assert.equal(created.tasks.length, 6);
  assert.equal(patternById("letter").sensitive, true);
});
