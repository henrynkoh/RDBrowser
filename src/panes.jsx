import { useEffect, useState } from "react";
import { CHANNEL, CHANNELS, LINKS, channelLabel, passageById, patternById } from "./model.js";
import { formatElapsed } from "./engine.js";

const STAGES = ["Reading", "Dividing", "Composing", "Holding"];

function ChannelCopy() {
  const workman = passageById("2tim-2-15").verses.find((verse) => verse.n === 15);
  const scripture = passageById("2tim-3-16").verses.find((verse) => verse.n === 16);
  return (
    <section className="channel">
      <p className="lead">“{workman.kjv}” — 2 Timothy 2:15 KJV</p>
      <p className="ko">흠정역 한글성경전서 · {workman.ko}</p>
      <p>{CHANNEL.welcome}</p>
      <ul>
        {CHANNEL.finds.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="lead">“{scripture.kjv}” — 2 Timothy 3:16 KJV</p>
      <p className="ko">흠정역 한글성경전서 · {scripture.ko}</p>
      <p>Our mission: {CHANNEL.mission}</p>
      <p>
        {CHANNEL.close} {CHANNEL.tags.join(" ")}
      </p>
      <ul className="hubs">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="fine">
        Bible lines on this desk are the KJV, then the 흠정역 한글성경전서, from{" "}
        <a href="https://www.keepbible.com/Bible">www.keepbible.com</a> alone.
      </p>
    </section>
  );
}

function excerpt(draft) {
  if (!draft) return "The swarm has not set this yet.";
  const lines = draft.split("\n").map((line) => line.trim()).filter(Boolean);
  return (
    lines.find((line) => /^(Title:|Hook,|1\/5|Thumbnail line:|Dear reader,|Spoken open:)/.test(line)) ||
    lines.find((line) => line.length > 48) ||
    lines[0]
  );
}

export function HumanPane({
  passage,
  project,
  projects,
  jobs,
  activeJobId,
  tab,
  address,
  webUrl,
  notes,
  playing,
  canBack,
  canForward,
  handoffs,
  tasks,
  draft,
  bridges,
  notice,
  statusLine,
  onAddress,
  onGo,
  onBack,
  onForward,
  onTab,
  onProject,
  onJob,
  onNotes,
  onDivide,
  onAsk,
  onTogglePlay,
  onOpenVault,
  onHandoff,
  onRead,
  onEgo,
}) {
  const [ask, setAsk] = useState("");

  return (
    <section className="human" aria-label="Human browser">
      <div className="sticky-tools">
      <header className="pane-head">
        <div className="mark">
          <img src="/rd-logo.png" alt="RD" width="52" height="52" />
          <span>
            <strong>{CHANNEL.title}</strong>
            <small>{CHANNEL.handle}</small>
          </span>
        </div>
        <div className="head-actions">
          <button type="button" onClick={onTogglePlay}>
            {playing ? "Pause swarm" : "Play swarm"}
          </button>
          <button type="button" onClick={onOpenVault}>
            Keys
          </button>
        </div>
      </header>

      <div className="chrome">
        <div className="tabs" role="tablist" aria-label="Human pages">
          {[
            ["study", "Study"],
            ["notes", "Notes"],
            ["web", "Web"],
            ["draft", "Drafts"],
          ].map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => onTab(id)}>
              {label}
            </button>
          ))}
        </div>
        <form
          className="nav"
          onSubmit={(event) => {
            event.preventDefault();
            onGo();
          }}
        >
          <button type="button" onClick={onBack} disabled={!canBack} aria-label="Back">
            ←
          </button>
          <button type="button" onClick={onForward} disabled={!canForward} aria-label="Forward">
            →
          </button>
          <input
            aria-label="Address"
            value={address}
            spellCheck="false"
            onChange={(event) => onAddress(event.target.value)}
          />
          <button type="submit">Go</button>
        </form>
      </div>
      </div>

      <div className="human-body">
        <div className="work-row">
          <label>
            Project
            <select value={project.id} onChange={(event) => onProject(event.target.value)}>
              {projects.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="rubric" onClick={onDivide}>
            Divide this passage
          </button>
        </div>
        <p className="aim">{project.aim}</p>
        <p className="status" role="status">
          {statusLine}
          {notice ? ` · ${notice}` : ""}
        </p>

        {handoffs.length > 0 && (
          <article className="slip">
            <h2>Your turn · {handoffs.length === 1 ? handoffs[0].label : `${handoffs.length} formats`}</h2>
            <p>The keeper stopped at the gutter. Unlock the vault, seal the channel, then hand that format back. The secret never enters the draft.</p>
            <ul className="hold-list">
              {handoffs.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.label} · {item.channel}
                    {!item.sealed ? " · slot missing" : ""}
                  </span>
                  <button type="button" disabled={!item.sealed} onClick={() => onHandoff(item.id)}>
                    Hand back
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={onOpenVault}>
              Open vault
            </button>
          </article>
        )}

        {tab === "study" && (
          <article className="scripture">
            <ChannelCopy />
            <p className="kicker">
              <a href={passage.source}>KJV · 흠정역 한글성경전서 · www.keepbible.com</a>
            </p>
            <h1>{passage.ref}</h1>
            {passage.verses.map((verse) => (
              <div key={verse.n} id={`v${verse.n}`} className={verse.n === passage.focus ? "verse focus-verse" : "verse"}>
                <p>
                  <sup>{verse.n}</sup>
                  <span className="lang">KJV</span>
                  {verse.kjv}
                </p>
                <p className="ko">
                  <span className="lang">흠정역 한글성경전서</span>
                  {verse.ko}
                </p>
              </div>
            ))}
            <dl className="cut">
              <div>
                <dt>Speaker</dt>
                <dd>{passage.speaker}</dd>
              </div>
              <div>
                <dt>Audience</dt>
                <dd>{passage.audience}</dd>
              </div>
              <div>
                <dt>Administration</dt>
                <dd>{passage.administration}</dd>
              </div>
              <div>
                <dt>Charge</dt>
                <dd>{passage.charge}</dd>
              </div>
            </dl>
            <ul>
              {passage.cut.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        )}

        {tab === "notes" && (
          <label className="notes">
            Notes for {passage.ref}
            <textarea
              value={notes}
              onChange={(event) => onNotes(event.target.value)}
              placeholder="Notes stay on this device. Passwords belong in the vault, not here."
            />
          </label>
        )}

        {tab === "web" && (
          <div className="web">
            {webUrl ? (
              <iframe title="Human web page" sandbox="allow-scripts allow-forms allow-popups" referrerPolicy="no-referrer" src={webUrl} />
            ) : (
              <p className="empty">This is your browser. Agents have no address bar and cannot type in this pane.</p>
            )}
            {webUrl && bridges.egoLite && (
              <button type="button" onClick={onEgo}>
                Open this page in an ego lite task space
              </button>
            )}
            <p className="fine">
              {bridges.egoLite
                ? "Ego lite is on this Mac. A task space is a separate Chromium window. RD does not send the vault with it."
                : "Ego lite was not detected. The human page stays in this pane."}
              {bridges.connectAiBrowser ? " A local agent browser is also installed, and it does not receive these secrets." : ""}
            </p>
          </div>
        )}

        {tab === "draft" && (
          <div className="drafts">
            <ul className="task-controls">
              {tasks.map((task) => {
                const pattern = patternById(task.patternId);
                return (
                  <li key={task.id}>
                    <span>
                      {pattern?.label} · {task.status === "done" ? "Done" : task.status === "needs-human" ? "Holding" : STAGES[task.stage]}
                    </span>
                    <button type="button" disabled={!task.draft} onClick={() => onRead(task.id)}>
                      Read draft
                    </button>
                  </li>
                );
              })}
            </ul>
            {draft?.draft ? <pre className="draft">{draft.draft}</pre> : <p className="empty">No draft has crossed the gutter yet.</p>}
          </div>
        )}

        <form
          className="ask"
          onSubmit={(event) => {
            event.preventDefault();
            if (!ask.trim()) return;
            onAsk(ask.trim());
            setAsk("");
          }}
        >
          <label htmlFor="ask-passage">Ask on this passage</label>
          <input
            id="ask-passage"
            value={ask}
            onChange={(event) => setAsk(event.target.value)}
            placeholder="Steer the swarm. Secrets are ignored here."
          />
          <button type="submit">Send</button>
        </form>

        <div className="jobs">
          <h2>Jobs</h2>
          <ul>
            {jobs.map((job) => (
              <li key={job.id}>
                <button type="button" aria-pressed={job.id === activeJobId} onClick={() => onJob(job.id)}>
                  {job.title}
                </button>
              </li>
            ))}
            {jobs.length === 0 && <li>No job yet. Divide this passage.</li>}
          </ul>
        </div>
        <p className="fine">Cmd/Ctrl+E asks from the passage you have open. Publish steps wait on this side.</p>
      </div>
    </section>
  );
}

export function AgentPane({ project, job, lanes, channels, playing }) {
  return (
    <section className="agents" aria-label="Agent swarm">
      <header className="pane-head shop-head">
        <div>
          <p className="kicker">Agents only</p>
          <strong>{playing ? "Swarm playing" : "Swarm paused"}</strong>
        </div>
        <p className="fine light">{project.name}</p>
      </header>
      <div className="shop-body">
        <p className="job-line">
          Job · {job?.title || "Waiting"} {job ? `· ${job.tasks.filter((task) => task.status === "running").length} in motion` : ""}
        </p>
        <ol className="lanes">
          {lanes.map((lane) => (
            <li key={lane.id} className={lane.active ? "active" : undefined}>
              <span className="who">
                <b>{lane.name}</b>
                <small>{lane.role}</small>
              </span>
              <span className="track" aria-hidden="true">
                <i className="notch" />
                {lane.active && <i className="bead" style={{ "--p": lane.progress }} />}
              </span>
              <em>{lane.active ? lane.detail : "Waiting"}</em>
            </li>
          ))}
        </ol>

        {job?.steers?.length > 0 && (
          <div className="steers">
            <h2>Instructions from the human side</h2>
            <ul>
              {job.steers.map((steer) => (
                <li key={steer.at}>{steer.text}</li>
              ))}
            </ul>
          </div>
        )}

        <h2>Tasks</h2>
        <ul className="tasks">
          {(job?.tasks || []).map((task) => {
            const pattern = patternById(task.patternId);
            return (
              <li key={task.id} data-status={task.status}>
                <header>
                  <b>{pattern?.label}</b>
                  <span>
                    {task.status === "done" ? "Done" : task.status === "needs-human" ? "Holding" : STAGES[task.stage]} · {formatElapsed(task.elapsed)}
                  </span>
                </header>
                <p>{excerpt(task.draft)}</p>
                <small>
                  {task.status === "needs-human"
                    ? `Holding at the gutter · ${channelLabel(pattern?.channel)}`
                    : task.status}
                </small>
              </li>
            );
          })}
        </ul>

        <h2>Channel profiles</h2>
        <ul className="profiles">
          {channels.map((channel) => (
            <li key={channel.id}>
              <b>{channel.label}</b>
              <span>
                {channel.state === "locked" && "Vault locked"}
                {channel.state === "sealed" && "Sealed on this device"}
                {channel.state === "empty" && "No slot yet"}
              </span>
            </li>
          ))}
        </ul>
        <p className="fine light">
          Parallel tasks, live lanes, and separate channel slots follow the working pattern of an agent browser. This pane never receives a password field.
        </p>
      </div>
    </section>
  );
}

export function VaultDialog({
  open,
  unlocked,
  hasRecord,
  meta,
  onClose,
  onCreate,
  onUnlock,
  onLock,
  onSave,
  onRemove,
  onResetDesk,
}) {
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [label, setLabel] = useState("");
  const [value, setValue] = useState("");
  const [channel, setChannel] = useState("youtube");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) {
      setPass("");
      setConfirm("");
      setValue("");
      setError("");
    }
  }, [open]);

  if (!open) return null;

  async function run(work) {
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (caught) {
      setError(caught.message || "The vault refused that.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="veil" role="presentation" onMouseDown={onClose}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vault-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header>
          <h2 id="vault-title">Vault</h2>
          <button type="button" onClick={onClose} aria-label="Close vault">
            Close
          </button>
        </header>
        <p>The passphrase never leaves this browser, and RD cannot recover it. Agents see a sealed slot, never the value.</p>
        {error && <p className="error">{error}</p>}

        {!unlocked && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (hasRecord) {
                run(async () => {
                  await onUnlock(pass);
                  setPass("");
                });
                return;
              }
              if (pass.length < 8) {
                setError("Use at least 8 characters.");
                return;
              }
              if (pass !== confirm) {
                setError("The two passphrases differ.");
                return;
              }
              run(async () => {
                await onCreate(pass);
                setPass("");
                setConfirm("");
              });
            }}
          >
            <label>
              Passphrase
              <input
                type="password"
                autoComplete={hasRecord ? "current-password" : "new-password"}
                value={pass}
                onChange={(event) => setPass(event.target.value)}
              />
            </label>
            {!hasRecord && (
              <label>
                Confirm
                <input type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
              </label>
            )}
            <button type="submit" className="rubric" disabled={busy}>
              {hasRecord ? "Unlock vault" : "Seal vault"}
            </button>
          </form>
        )}

        {unlocked && (
          <>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                run(async () => {
                  await onSave({ channel, label, value });
                  setLabel("");
                  setValue("");
                });
              }}
            >
              <label>
                Channel
                <select value={channel} onChange={(event) => setChannel(event.target.value)}>
                  {CHANNELS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Label
                <input value={label} onChange={(event) => setLabel(event.target.value)} autoComplete="off" />
              </label>
              <label>
                Secret
                <input
                  type="password"
                  value={value}
                  autoComplete="off"
                  spellCheck="false"
                  onChange={(event) => setValue(event.target.value)}
                />
              </label>
              <button type="submit" className="rubric" disabled={busy}>
                Save secret
              </button>
            </form>
            <ul className="secret-list">
              {meta.map((item) => (
                <li key={item.id}>
                  <span>
                    {channelLabel(item.channel)} · {item.label}
                  </span>
                  <button type="button" onClick={() => run(() => onRemove(item.id))}>
                    Remove
                  </button>
                </li>
              ))}
              {meta.length === 0 && <li>No sealed slots yet.</li>}
            </ul>
            <button type="button" onClick={onLock}>
              Lock vault
            </button>
          </>
        )}
        <button type="button" className="quiet" onClick={onResetDesk}>
          Reset the desk
        </button>
      </div>
    </div>
  );
}
