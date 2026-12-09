import { AGENTS, PATTERNS, PASSAGES, composeDraft, passageById, patternById } from "./model.js";

export const PARALLEL_LIMIT = 4;

export function blankTask(patternId, overrides = {}) {
  return {
    id: patternId,
    patternId,
    status: "queued",
    stage: 0,
    progress: 0,
    draft: "",
    elapsed: 0,
    holdReason: "",
    ...overrides,
  };
}

export function createJob(project, passage, now = Date.now()) {
  const id = `job-${passage.id}-${now}`;
  return {
    id,
    projectId: project.id,
    passageId: passage.id,
    title: passage.ref,
    created: now,
    steers: [],
    tasks: PATTERNS.map((pattern, index) =>
      blankTask(pattern.id, {
        id: `${id}-${pattern.id}`,
        status: index < 2 ? "running" : "queued",
        progress: index === 0 ? 8 : 0,
      })
    ),
  };
}

function agentOwns(agent, task) {
  if (agent.kind === "stage") return task.status === "running" && task.stage === agent.stage;
  if (agent.kind === "pattern") {
    return task.patternId === agent.patternId && task.status === "running" && task.stage === 2;
  }
  if (agent.kind === "keeper") return task.status === "needs-human";
  return false;
}

export function activity(tasks) {
  return AGENTS.map((agent) => {
    const hits = tasks.filter((task) => agentOwns(agent, task));
    const progress = hits.reduce((max, task) => Math.max(max, task.progress), 0);
    return {
      ...agent,
      count: hits.length,
      active: hits.length > 0,
      progress: agent.kind === "keeper" && hits.length ? Math.min(progress, 88) : progress,
      detail: hits.length > 1 && agent.kind === "keeper"
        ? `${hits.length} holding`
        : hits[0]
          ? patternById(hits[0].patternId)?.label || "In motion"
          : "Waiting",
    };
  });
}

export function tickJob(job, { step = 24, parallel = PARALLEL_LIMIT, dt = 0.9, passage } = {}) {
  const source = passage || passageById(job.passageId);
  const tasks = job.tasks.map((task) => ({ ...task }));
  let running = tasks.filter((task) => task.status === "running").length;

  for (const task of tasks) {
    if (task.status === "queued" && running < parallel) {
      task.status = "running";
      running += 1;
    }
  }

  for (const task of tasks) {
    if (task.status !== "running") continue;
    const pattern = patternById(task.patternId);
    task.elapsed += dt;
    task.progress = Math.min(100, task.progress + step);
    if (task.progress < 100 || !pattern) continue;

    if (task.stage === 2 && !task.draft) task.draft = composeDraft(pattern, source);

    const next = task.stage + 1;
    const last = pattern.sensitive ? 3 : 2;
    if (next > last) {
      task.status = "done";
      task.progress = 100;
      continue;
    }
    if (next === 3 && pattern.sensitive) {
      task.stage = 3;
      task.progress = 100;
      task.status = "needs-human";
      task.holdReason = task.holdReason || "approve";
      continue;
    }
    task.stage = next;
    task.progress = 8;
  }

  return { ...job, tasks };
}

export function resumeTask(job, taskId, { sealed }) {
  return {
    ...job,
    tasks: job.tasks.map((task) => {
      if (task.id !== taskId || task.status !== "needs-human") return task;
      if (!sealed) return { ...task, holdReason: "missing-slot" };
      const note = "Human approved this handoff. The secret was not read.";
      const draft = task.draft.includes(note) ? task.draft : `${task.draft}\n\n— ${note}`;
      return { ...task, status: "done", progress: 100, holdReason: "", draft };
    }),
  };
}

export function steerJob(job, text, now = Date.now()) {
  const note = text.trim();
  if (!note) return job;
  return {
    ...job,
    steers: [...(job.steers || []), { at: now, text: note }].slice(-8),
  };
}

export function summarize(job) {
  if (!job) return "No job on the desk.";
  const running = job.tasks.filter((task) => task.status === "running").length;
  const held = job.tasks.filter((task) => task.status === "needs-human").length;
  const done = job.tasks.filter((task) => task.status === "done").length;
  return `${running} running, ${held} waiting for you, ${done} done`;
}

export function seedJob(passage = PASSAGES[0]) {
  const id = "job-workman-week";
  const draftFor = (patternId) => composeDraft(patternById(patternId), passage);
  return {
    id,
    projectId: "workman",
    passageId: passage.id,
    title: passage.ref,
    created: Date.UTC(2026, 11, 9, 16, 0, 0),
    steers: [],
    tasks: [
      blankTask("long", { id: `${id}-long`, status: "running", stage: 2, progress: 18, elapsed: 48, draft: draftFor("long") }),
      blankTask("short", { id: `${id}-short`, status: "running", stage: 0, progress: 28, elapsed: 22 }),
      blankTask("blog", { id: `${id}-blog`, status: "running", stage: 1, progress: 16, elapsed: 30 }),
      blankTask("sns", { id: `${id}-sns`, status: "needs-human", stage: 3, progress: 100, elapsed: 96, draft: draftFor("sns"), holdReason: "approve" }),
      blankTask("media", { id: `${id}-media`, status: "queued", elapsed: 0 }),
      blankTask("letter", { id: `${id}-letter`, status: "queued", elapsed: 0 }),
    ],
  };
}

export function formatElapsed(seconds) {
  const whole = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(whole / 60);
  return `${minutes}:${String(whole % 60).padStart(2, "0")}`;
}
