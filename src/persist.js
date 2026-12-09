import { passageById } from "./model.js";
import { seedJob } from "./engine.js";

export const DESK_KEY = "rd-browser-desk-v2";
export const VAULT_KEY = "rd-browser-vault-v1";
const DESK_VERSION = 2;

export function freshDesk() {
  const passage = passageById("2tim-2-15");
  return {
    version: DESK_VERSION,
    passageId: passage.id,
    projectId: "workman",
    jobs: [seedJob(passage)],
    activeJobId: "job-workman-week",
    notes: {},
    webUrl: "",
    tab: "study",
    draftTaskId: null,
    playing: true,
  };
}

export function normalizeDesk(value) {
  const fresh = freshDesk();
  if (!value || typeof value !== "object") return fresh;
  const saved = JSON.stringify(value.jobs || []);
  const current = saved.includes("흠정역 한글성경전서") && saved.includes("www.keepbible.com");
  if (value.version !== DESK_VERSION || !current) return fresh;
  const jobs = Array.isArray(value.jobs) && value.jobs.length ? value.jobs : fresh.jobs;
  return {
    ...fresh,
    ...value,
    jobs: jobs.map((job) => ({
      steers: [],
      ...job,
      tasks: (job.tasks || []).map((task) => ({
        holdReason: "",
        draft: "",
        elapsed: 0,
        progress: 0,
        stage: 0,
        status: "queued",
        ...task,
      })),
    })),
    notes: value.notes && typeof value.notes === "object" ? value.notes : {},
  };
}

export function loadDesk() {
  try {
    const raw = localStorage.getItem(DESK_KEY);
    if (!raw) return freshDesk();
    return normalizeDesk(JSON.parse(raw));
  } catch {
    return freshDesk();
  }
}

export function saveDesk(desk) {
  const { passageId, projectId, jobs, activeJobId, notes, webUrl, tab, draftTaskId, playing } = desk;
  localStorage.setItem(
    DESK_KEY,
    JSON.stringify({
      version: DESK_VERSION,
      passageId,
      projectId,
      jobs,
      activeJobId,
      notes,
      webUrl,
      tab,
      draftTaskId,
      playing,
    })
  );
}

export function loadVaultRecord() {
  try {
    const raw = localStorage.getItem(VAULT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveVaultRecord(record) {
  localStorage.setItem(VAULT_KEY, JSON.stringify(record));
}
