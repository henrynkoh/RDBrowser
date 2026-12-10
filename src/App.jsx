import { useEffect, useRef, useState } from "react";
import { AgentPane, HumanPane, VaultDialog } from "./panes.jsx";
import { CHANNELS, PASSAGES, PROJECTS, channelLabel, passageById, patternById } from "./model.js";
import { activity, createJob, resumeTask, steerJob, summarize, tickJob } from "./engine.js";
import { DESK_KEY, loadDesk, loadVaultRecord, saveDesk, saveVaultRecord } from "./persist.js";
import { findPassageByAddress, passageRequest, safeHttps } from "./safe-url.js";
import {
  createVault,
  hasChannel,
  lockVault,
  putSecret,
  removeSecret,
  unlockVault,
  vaultMeta,
} from "./vault.js";

const initialDesk = loadDesk();

function openedPassage(desk, addressText) {
  const found = findPassageByAddress(addressText, PASSAGES);
  if (!found) return null;
  const nextProject = PROJECTS.find((item) => item.passageId === found.id);
  const projectId = nextProject?.id || desk.projectId;
  const nextJob = desk.jobs.find((job) => job.projectId === projectId);
  return {
    desk: {
      ...desk,
      passageId: found.id,
      projectId,
      tab: "study",
      webUrl: "",
      activeJobId: nextJob?.id || null,
    },
    address: found.address,
    focus: found.focus,
  };
}

const requested = typeof window === "undefined" ? "" : passageRequest(window.location.hash, window.location.search);
const opened = requested ? openedPassage(initialDesk, requested) : null;

function locationOf(desk) {
  return {
    tab: desk.tab,
    passageId: desk.passageId,
    projectId: desk.projectId,
    webUrl: desk.webUrl,
    draftTaskId: desk.draftTaskId,
    activeJobId: desk.activeJobId,
  };
}

export default function App() {
  const [desk, setDesk] = useState(opened?.desk || initialDesk);
  const [address, setAddress] = useState(opened?.address || passageById(initialDesk.passageId).address);
  const [history, setHistory] = useState({ past: [], future: [] });
  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultRecord, setVaultRecord] = useState(loadVaultRecord);
  const [unlocked, setUnlocked] = useState(false);
  const [meta, setMeta] = useState([]);
  const [bridges, setBridges] = useState({ egoLite: false, connectAiBrowser: false });
  const [notice, setNotice] = useState("");
  const deskRef = useRef(desk);
  deskRef.current = desk;

  useEffect(() => {
    saveDesk(desk);
  }, [desk]);

  useEffect(() => {
    function showPassage(addressText) {
      const next = openedPassage(deskRef.current, addressText);
      if (!next) return;
      setDesk(next.desk);
      setAddress(next.address);
      setNotice("");
      window.requestAnimationFrame(() => {
        document.getElementById(`v${next.focus}`)?.scrollIntoView({ block: "center" });
      });
    }
    function onHash() {
      showPassage(passageRequest(window.location.hash, window.location.search));
    }
    window.addEventListener("hashchange", onHash);
    if (opened) showPassage(requested);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    fetch("/api/bridges")
      .then((response) => response.json())
      .then(setBridges)
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!desk.playing) return undefined;
    const timer = setInterval(() => {
      setDesk((current) => ({
        ...current,
        jobs: current.activeJobId
          ? current.jobs.map((job) =>
              job.id === current.activeJobId ? tickJob(job, { passage: passageById(job.passageId), step: 8 }) : job
            )
          : current.jobs,
      }));
    }, 900);
    return () => clearInterval(timer);
  }, [desk.playing]);

  useEffect(() => {
    function onKey(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "e") {
        event.preventDefault();
        document.getElementById("ask-passage")?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const passage = passageById(desk.passageId);
  const project = PROJECTS.find((item) => item.id === desk.projectId) || PROJECTS[0];
  const jobs = desk.jobs.filter((job) => job.projectId === project.id);
  const activeJob = jobs.find((job) => job.id === desk.activeJobId) || null;
  const lanes = activity(activeJob?.tasks || []);
  const draftTask =
    activeJob?.tasks.find((task) => task.id === desk.draftTaskId) ||
    activeJob?.tasks.find((task) => task.draft) ||
    null;

  function visit(partial) {
    const current = deskRef.current;
    setHistory((items) => ({ past: [...items.past, locationOf(current)].slice(-40), future: [] }));
    setDesk((state) => ({ ...state, ...partial }));
  }

  function back() {
    const previous = history.past[history.past.length - 1];
    if (!previous) return;
    setHistory({ past: history.past.slice(0, -1), future: [locationOf(deskRef.current), ...history.future] });
    setDesk((state) => ({ ...state, ...previous }));
    setAddress(previous.webUrl || passageById(previous.passageId).address);
  }

  function forward() {
    const next = history.future[0];
    if (!next) return;
    setHistory({ past: [...history.past, locationOf(deskRef.current)], future: history.future.slice(1) });
    setDesk((state) => ({ ...state, ...next }));
    setAddress(next.webUrl || passageById(next.passageId).address);
  }

  function onGo() {
    const text = address.trim();
    const found = findPassageByAddress(text, PASSAGES);
    if (found) {
      const nextProject = PROJECTS.find((item) => item.passageId === found.id);
      const projectId = nextProject?.id || deskRef.current.projectId;
      const nextJob = deskRef.current.jobs.find((job) => job.projectId === projectId);
      visit({
        passageId: found.id,
        projectId,
        tab: "study",
        webUrl: "",
        activeJobId: nextJob?.id || null,
      });
      setAddress(found.address);
      setNotice("");
      return;
    }
    const url = safeHttps(text);
    if (!url) {
      setNotice("Use an rd:// passage, such as rd://2timothy/2/15, or a plain https address.");
      return;
    }
    visit({ tab: "web", webUrl: url });
    setNotice("");
  }

  function onProject(projectId) {
    const next = PROJECTS.find((item) => item.id === projectId);
    const nextPassage = passageById(next.passageId);
    const nextJob = deskRef.current.jobs.find((job) => job.projectId === projectId);
    const current = deskRef.current;
    setHistory((items) => ({ past: [...items.past, locationOf(current)].slice(-40), future: [] }));
    setDesk((state) => ({
      ...state,
      projectId,
      passageId: nextPassage.id,
      tab: "study",
      webUrl: "",
      activeJobId: nextJob?.id || null,
    }));
    setAddress(nextPassage.address);
    setNotice("");
  }

  function onDivide() {
    const job = createJob(project, passage);
    setDesk((current) => ({
      ...current,
      jobs: [job, ...current.jobs],
      activeJobId: job.id,
      playing: true,
      tab: "study",
    }));
    setNotice(`The swarm is setting ${passage.ref} into every format.`);
  }

  function onAsk(text) {
    setDesk((current) => ({
      ...current,
      jobs: current.jobs.map((job) =>
        job.id === current.activeJobId ? steerJob(job, `Ask on ${passage.ref}: ${text}`) : job
      ),
    }));
  }

  function onHandoff(taskId) {
    setDesk((current) => ({
      ...current,
      jobs: current.jobs.map((job) => {
        if (job.id !== current.activeJobId) return job;
        const task = job.tasks.find((item) => item.id === taskId);
        const pattern = patternById(task?.patternId);
        const sealed = pattern?.channel ? hasChannel(pattern.channel) : true;
        return resumeTask(job, taskId, { sealed });
      }),
    }));
  }

  const handoffs = (activeJob?.tasks || [])
    .filter((task) => task.status === "needs-human")
    .map((task) => {
      const pattern = patternById(task.patternId);
      const channel = pattern?.channel || null;
      return {
        id: task.id,
        label: pattern?.label || "Task",
        channel: channel ? channelLabel(channel) : "This desk",
        sealed: channel ? unlocked && hasChannel(channel) : true,
        vaultLocked: !unlocked,
        missing: task.holdReason === "missing-slot",
      };
    });

  const channels = CHANNELS.map((channel) => ({
    ...channel,
    state: !unlocked ? "locked" : hasChannel(channel.id) ? "sealed" : "empty",
  }));

  return (
    <>
    <div className="spread">
      <HumanPane
        passage={passage}
        project={project}
        projects={PROJECTS}
        jobs={jobs}
        activeJobId={activeJob?.id}
        tab={desk.tab}
        address={address}
        webUrl={desk.webUrl}
        notes={desk.notes[passage.id] || ""}
        playing={desk.playing}
        canBack={history.past.length > 0}
        canForward={history.future.length > 0}
        handoffs={handoffs}
        tasks={activeJob?.tasks || []}
        draft={draftTask}
        bridges={bridges}
        notice={notice}
        statusLine={summarize(activeJob)}
        onAddress={setAddress}
        onGo={onGo}
        onBack={back}
        onForward={forward}
        onTab={(tab) => setDesk((current) => ({ ...current, tab }))}
        onProject={onProject}
        onJob={(activeJobId) => setDesk((current) => ({ ...current, activeJobId }))}
        onNotes={(notes) =>
          setDesk((current) => ({
            ...current,
            notes: { ...current.notes, [passage.id]: notes },
          }))
        }
        onDivide={onDivide}
        onAsk={onAsk}
        onTogglePlay={() => setDesk((current) => ({ ...current, playing: !current.playing }))}
        onOpenVault={() => setVaultOpen(true)}
        onHandoff={onHandoff}
        onRead={(draftTaskId) => setDesk((current) => ({ ...current, tab: "draft", draftTaskId }))}
        onEgo={async () => {
          const url = safeHttps(desk.webUrl);
          if (!url) return;
          setNotice("Opening that page in an ego lite task space…");
          try {
            const response = await fetch("/api/ego-open", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ url }),
            });
            const body = await response.json();
            setNotice(body.opened ? "Ego lite has the page in its own task space. This vault stayed here." : body.error);
          } catch {
            setNotice("Ego lite did not start.");
          }
        }}
      />
      <div className="gutter" aria-hidden="true">
        <span>Rightly dividing the word of truth</span>
      </div>
      <AgentPane
        project={project}
        job={activeJob}
        lanes={lanes}
        channels={channels}
        playing={desk.playing}
      />
    </div>
      <VaultDialog
        open={vaultOpen}
        unlocked={unlocked}
        hasRecord={Boolean(vaultRecord)}
        meta={meta}
        onClose={() => setVaultOpen(false)}
        onCreate={async (passphrase) => {
          const record = await createVault(passphrase);
          saveVaultRecord(record);
          setVaultRecord(record);
          setMeta(vaultMeta());
          setUnlocked(true);
        }}
        onUnlock={async (passphrase) => {
          const next = await unlockVault(vaultRecord, passphrase);
          setMeta(next);
          setUnlocked(true);
        }}
        onLock={() => {
          lockVault();
          setUnlocked(false);
          setMeta([]);
        }}
        onSave={async (secret) => {
          const record = await putSecret(secret);
          saveVaultRecord(record);
          setVaultRecord(record);
          setMeta(vaultMeta());
        }}
        onRemove={async (id) => {
          const record = await removeSecret(id);
          saveVaultRecord(record);
          setVaultRecord(record);
          setMeta(vaultMeta());
        }}
        onResetDesk={() => {
          localStorage.removeItem(DESK_KEY);
          window.location.reload();
        }}
      />
    </>
  );
}
