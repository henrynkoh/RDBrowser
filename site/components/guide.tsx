"use client";

import { GithubLogo, Moon, Sun, YoutubeLogo } from "@phosphor-icons/react";
import { useEffect, useMemo, useState } from "react";
import { asset } from "@/lib/asset";
import { FluidField } from "@/components/fluid-field";
import {
  commands,
  deskPassageUrl,
  hubs,
  lanes,
  nav,
  posts,
  postText,
  scripture,
  verse,
} from "@/lib/content";

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-999px";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  }
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [caption, setCaption] = useState(label);

  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink active:scale-[0.98]"
      onClick={async () => {
        const ok = await writeClipboard(text);
        setCaption(ok ? "Copied" : "Select text");
        window.setTimeout(() => setCaption(label), 1600);
      }}
    >
      {caption}
    </button>
  );
}

const title = "Rightly Dividing the Word of Truth";

export function Guide() {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState("start");
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [lane, setLane] = useState<(typeof lanes)[number]["id"]>("long");
  const [focus, setFocus] = useState<"workman" | "scripture">("workman");
  const activeLane = lanes.find((item) => item.id === lane) ?? lanes[0];

  const links = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return nav;
    return nav.filter((item) => item.label.toLowerCase().includes(needle));
  }, [query]);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const pick = visible.find((entry) => entry.boundingClientRect.top >= 0) ?? visible[0];
        if (pick?.target.id) setCurrent(pick.target.id);
      },
      { rootMargin: "-10% 0px -45% 0px", threshold: [0.15, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("rd-guide-theme", next);
  }

  return (
    <>
      <a
        href="#start"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        Skip to the guide
      </a>
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-paper px-4 py-3 md:hidden">
        <strong>Rightly Dividing</strong>
        <button
          type="button"
          className="min-h-11 rounded-full bg-accent px-4 text-sm font-medium text-accent-ink active:scale-[0.98]"
          aria-expanded={open}
          aria-controls="guide-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Sections
        </button>
      </header>
      {open ? (
        <button
          type="button"
          aria-label="Close sections"
          className="fixed inset-0 z-30 bg-[#172033]/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <nav
        id="guide-nav"
        aria-label="Guide sections"
        className={`fixed top-0 left-0 z-40 flex h-dvh w-[min(100%,20rem)] flex-col border-r border-line bg-paper p-4 transition-transform md:w-[272px] md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-[105%] md:translate-x-0"
        }`}
      >
        <a href="#start" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={asset("/rd-logo.png")} alt="RD" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
          <span>
            <strong className="block leading-tight">Rightly Dividing</strong>
            <small className="text-muted">@rightlydividingkjv</small>
          </span>
        </a>
        <label className="mt-4 block text-sm font-medium" htmlFor="finder">
          Find a section
          <input
            id="finder"
            type="search"
            value={query}
            placeholder="Facebook, vault, install"
            onChange={(event) => setQuery(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-2xl border border-line bg-surface px-3 text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-accent"
          />
        </label>
        <p className="mt-2 text-sm text-muted">The list narrows as you type.</p>
        {links.length === 0 ? <p className="mt-3 text-sm font-medium">No section matches.</p> : null}
        <div className="rail-scroll mt-3 min-h-0 flex-1 overflow-auto pr-1">
          {links.map((item) => (
            <div key={item.href}>
              {item.group ? <p className="mt-4 mb-1 text-xs font-medium text-muted">{item.group}</p> : null}
              <a
                href={item.href}
                aria-current={current === item.href.slice(1) ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-11 items-center rounded-full px-3 text-sm ${
                  current === item.href.slice(1) ? "bg-accent text-accent-ink" : "text-ink hover:bg-wash"
                }`}
              >
                {item.label}
              </a>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-medium active:scale-[0.98]"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          {theme === "dark" ? "Light page" : "Dark page"}
        </button>
      </nav>

      <main className="md:ml-[272px]">
        <section id="start" className="relative grid items-center gap-8 overflow-hidden px-5 pt-6 pb-10 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:pt-8">
          <FluidField theme={theme} />
          <div className="relative">
            <p className="rise-1 text-sm font-medium text-accent">King James study</p>
            <h1 className="mt-3 max-w-[12em] text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl">
              <span className="sr-only">{title}</span>
              <span aria-hidden="true">
                {title.split(" ").map((word, wordIndex) => {
                  const start = title.split(" ").slice(0, wordIndex).join(" ").length + (wordIndex === 0 ? 0 : 1);
                  return (
                    <span key={`${word}-${wordIndex}`}>
                      <span className="inline-block whitespace-nowrap">
                        {word.split("").map((character, index) => (
                          <span key={`${character}-${start + index}`} className="ch" style={{ animationDelay: `${(start + index) * 0.035}s` }}>
                            {character}
                          </span>
                        ))}
                      </span>
                      {wordIndex < title.split(" ").length - 1 ? " " : null}
                    </span>
                  );
                })}
              </span>
            </h1>
            <p className="rise-2 mt-4 max-w-[38ch] text-lg text-muted">
              Verse-by-verse King James lessons, with the 흠정역 on every line.
            </p>
            <div className="rise-3 mt-6 flex flex-wrap gap-3">
              <a
                href="#quickstart"
                className="inline-flex min-h-12 items-center rounded-full bg-accent px-5 font-medium text-accent-ink active:scale-[0.98]"
              >
                Quick start
              </a>
              <a
                href="https://www.youtube.com/@rightlydividingkjv"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 font-medium active:scale-[0.98]"
              >
                <YoutubeLogo size={18} weight="fill" />
                Watch on YouTube
              </a>
            </div>
          </div>
          <div className="photo-drift relative">
            <img
              src={asset("/hero-desk.jpg")}
              alt="Open book on a slate desk with a magenta ribbon"
              width={1280}
              height={720}
              className="h-auto max-h-[62vh] w-full rounded-2xl object-cover shadow-[var(--shadow)] ring-1 ring-line"
            />
            <img
              src={asset("/rd-logo.png")}
              alt="Magenta circle with the letters RD"
              width={92}
              height={92}
              className="logo-float absolute bottom-4 left-4 h-[92px] w-[92px] rounded-full object-cover"
            />
          </div>
        </section>

        <section id="passage" className="bg-wash px-5 py-12 md:px-10">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFocus("workman")}
              className={`min-h-11 rounded-full px-4 text-sm font-medium active:scale-[0.98] ${
                focus === "workman" ? "bg-accent text-accent-ink" : "bg-surface text-ink"
              }`}
            >
              2 Timothy 2:15
            </button>
            <button
              type="button"
              onClick={() => setFocus("scripture")}
              className={`min-h-11 rounded-full px-4 text-sm font-medium active:scale-[0.98] ${
                focus === "scripture" ? "bg-accent text-accent-ink" : "bg-surface text-ink"
              }`}
            >
              2 Timothy 3:16
            </button>
          </div>
          <blockquote
            className={`mt-6 max-w-[40rem] font-serif text-ink ${focus === "workman" ? "text-3xl leading-snug md:text-4xl" : "text-xl leading-snug"}`}
          >
            “{verse.kjv}”
          </blockquote>
          <p className={`mt-4 max-w-[40rem] ${focus === "workman" ? "text-lg" : "text-base text-muted"}`}>
            흠정역 한글성경전서. {verse.ko}
          </p>
          <p className="mt-3 text-sm">
            {verse.ref}.{" "}
            <a className="font-medium text-accent underline" href={verse.href}>
              www.keepbible.com
            </a>
          </p>
          <blockquote
            className={`mt-8 max-w-[40rem] font-serif ${focus === "scripture" ? "text-3xl leading-snug md:text-4xl" : "text-xl leading-snug"}`}
          >
            “{scripture.kjv}”
          </blockquote>
          <p className={`mt-4 max-w-[40rem] ${focus === "scripture" ? "text-lg" : "text-base text-muted"}`}>
            흠정역 한글성경전서. {scripture.ko}
          </p>
          <p className="mt-3 text-sm">
            {scripture.ref}.{" "}
            <a className="font-medium text-accent underline" href={scripture.href}>
              www.keepbible.com
            </a>
          </p>
        </section>

        <section id="features" className="px-5 py-14 md:px-10">
          <h2 className="text-3xl font-semibold tracking-tight">One desk, two sides</h2>
          <p className="mt-3 max-w-[65ch] text-muted">
            The left page is yours. The right page sets the lesson into the formats you publish by hand.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3 md:grid-rows-2">
            <article className="overflow-hidden rounded-2xl bg-surface shadow-[var(--shadow)] md:col-span-2 md:row-span-2">
              <img
                src={asset("/study-hands.jpg")}
                alt="Hands beside an open book with a magenta ribbon"
                width={1152}
                height={864}
                className="h-64 w-full object-cover ring-1 ring-line md:h-72"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold">Your browser</h3>
                <p className="mt-2 max-w-[48ch] text-muted">
                  Study, notes, the web, and drafts stay on the left. The address bar takes rd://2timothy/2/15 or a plain https link.
                </p>
              </div>
            </article>
            <article className="rounded-2xl bg-deep p-6 text-deep-ink">
              <h3 className="text-2xl font-semibold">The swarm</h3>
              <p className="mt-2 text-sm text-deep-ink/90">{activeLane.body}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {lanes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLane(item.id)}
                    className={`min-h-11 rounded-full px-3 text-sm font-medium active:scale-[0.98] ${
                      lane === item.id ? "bg-surface text-ink" : "border border-white text-deep-ink"
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </article>
            <article className="overflow-hidden rounded-2xl bg-surface shadow-[var(--shadow)]">
              <div className="grid grid-cols-[7rem_1fr]">
                <img
                  src={asset("/ribbon-page.jpg")}
                  alt="Magenta ribbon in an open book"
                  width={864}
                  height={1152}
                  className="h-full w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold">A sealed vault</h3>
                  <p className="mt-2 text-sm text-muted">
                    Channel secrets stay in this browser. A draft never receives the secret value.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="quickstart" className="bg-wash px-5 py-14 md:px-10">
          <h2 className="text-3xl font-semibold tracking-tight">Quick start</h2>
          <p className="mt-3 max-w-[65ch] text-muted">Clone the desk, install, and open it on this computer. Nothing is posted.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
            <ol className="grid gap-4">
              {[
                ["Install", "Node.js 22 or newer. Then install the packages in the repo."],
                ["Start", "Run the tests, then start the local desk."],
                ["Open a passage", "Go to http://127.0.0.1:5173 and read 2 Timothy 2:15."],
              ].map(([title, body], index) => (
                <li key={title} className="rounded-2xl bg-surface p-4">
                  <p className="font-mono text-sm text-accent">0{index + 1}</p>
                  <h3 className="mt-1 text-xl font-semibold">{title}</h3>
                  {title === "Open a passage" ? (
                    <a href={deskPassageUrl} className="mt-1 block text-muted">
                      Go to <span className="font-medium text-accent underline">http://127.0.0.1:5173</span> and read{" "}
                      <span className="font-medium text-accent underline">2 Timothy 2:15</span>.
                    </a>
                  ) : (
                    <p className="mt-1 text-muted">{body}</p>
                  )}
                </li>
              ))}
            </ol>
            <div className="rounded-2xl bg-[#172033] p-5 text-[#f4f7fb]">
              <div className="mb-3 flex items-center justify-between gap-3">
                <strong>Commands</strong>
                <CopyButton text={commands} label="Copy commands" />
              </div>
              <pre className="overflow-auto font-mono text-sm leading-6">{commands}</pre>
            </div>
          </div>
        </section>

        <section id="manual" className="px-5 py-14 md:px-10">
          <h2 className="text-3xl font-semibold tracking-tight">Manual</h2>
          <p className="mt-3 max-w-[65ch] text-muted">What each control does. The same text is in MANUAL.md.</p>
          <div className="mt-6 divide-y divide-line border-y border-line">
            <details open className="py-4">
              <summary className="cursor-pointer text-lg font-semibold">Left page</summary>
              <ul className="mt-3 grid max-w-[65ch] gap-2 text-muted">
                <li>Study shows the KJV line, then the 흠정역 한글성경전서. The only Bible link is www.keepbible.com.</li>
                <li>Notes stay on this device. Passwords do not belong in notes.</li>
                <li>Web loads an https page in a sandboxed frame. Agents have no address bar.</li>
                <li>Drafts holds the text the swarm has set. Publish still waits for you.</li>
              </ul>
            </details>
            <details open className="py-4">
              <summary className="cursor-pointer text-lg font-semibold">Projects</summary>
              <ul className="mt-3 grid max-w-[65ch] gap-2 text-muted">
                <li>The Workman opens 2 Timothy 2:14-15.</li>
                <li>All Scripture opens 2 Timothy 3:16-17.</li>
                <li>The Mystery opens Ephesians 3:1-9.</li>
                <li>The Foundation opens 1 Corinthians 3:10.</li>
              </ul>
            </details>
            <details open className="py-4">
              <summary className="cursor-pointer text-lg font-semibold">Divide, ask, and the swarm</summary>
              <p className="mt-3 max-w-[65ch] text-muted">
                Divide this passage starts a job. The right side advances on its own. Ask on this passage steers the swarm. Cmd or Ctrl+E focuses that field. Do not type a password there.
              </p>
            </details>
            <details open className="py-4">
              <summary className="cursor-pointer text-lg font-semibold">Vault and handoff</summary>
              <p className="mt-3 max-w-[65ch] text-muted">
                Keys opens the vault. The passphrase is not stored, and the desk cannot recover it. Seal a channel slot, then hand that format back. The keeper stops until the slot exists. The secret is not copied into the draft.
              </p>
            </details>
            <details open className="py-4">
              <summary className="cursor-pointer text-lg font-semibold">What the desk will not do</summary>
              <p className="mt-3 max-w-[65ch] text-muted">
                It does not post to YouTube or social networks. It does not read passwords from another browser. If Ego lite is on this Mac, the web tab can open the human URL in a separate task space, and the vault is not sent with that request.
              </p>
            </details>
          </div>
        </section>

        <section id="tutorial" className="bg-[#172033] px-5 py-14 text-[#f4f7fb] md:px-10">
          <h2 className="text-3xl font-semibold tracking-tight">Tutorial</h2>
          <p className="mt-3 max-w-[65ch] text-[#d5deea]">
            One lesson, from the verse to a draft you approve. The same walk is in TUTORIAL.md.
          </p>
          <ol className="mt-8 grid gap-0">
            {[
              ["Open 2 Timothy 2:15", "After the quick start, stay on Study. The address reads rd://2timothy/2/15. Read the KJV line, then the 흠정역 line under it."],
              ["Divide the passage", "Press Divide this passage. The right side starts setting a long lesson, a short, a blog, an SNS set, a media kit, and a letter."],
              ["Read the draft", "Open Drafts and press Read draft. The text quotes the KJV, then the 흠정역, and cites www.keepbible.com. It says it was not posted."],
              ["Seal one channel", "Press Keys. Create a passphrase of at least 8 characters. Save a YouTube slot with a label such as Studio. The value stays in the vault."],
              ["Hand it back", "Hand back becomes available for YouTube after the slot is sealed. Press it. The draft gains a line that the secret was not read."],
              ["Visit a hub", "Use a study hub link below, or type an https address and press Go. The page loads on the left. The swarm still has no address bar."],
            ].map(([title, body], index) => (
              <li key={title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/15 py-5">
                <span className="font-mono text-accent">{index + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 max-w-[62ch] text-[#d5deea]">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {posts.map((post) => (
          <section key={post.id} id={post.id} className="border-t border-line px-5 py-12 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-3xl font-semibold tracking-tight">{post.title}</h2>
              <CopyButton text={postText(post)} label={`Copy ${post.title}`} />
            </div>
            {post.intro ? <p className="mt-3 max-w-[65ch] text-muted">{post.intro}</p> : null}
            <div className="mt-5 max-w-[68ch] rounded-2xl bg-surface p-5 shadow-[var(--shadow)]">
              {post.id === "email" ? (
                <p className="whitespace-pre-line leading-7">{postText(post)}</p>
              ) : (
                post.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-7 first:mt-0">
                    {paragraph}
                  </p>
                ))
              )}
            </div>
          </section>
        ))}

        <section id="hubs" className="border-t border-line px-5 py-14 md:px-10">
          <h2 className="text-3xl font-semibold tracking-tight">Study hubs</h2>
          <p className="mt-3 text-muted">The same places linked from the desk.</p>
          <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
            {hubs.map((hub) => (
              <a
                key={hub.href}
                href={hub.href}
                className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-accent px-5 font-medium text-accent-ink active:scale-[0.98]"
              >
                {hub.label}
              </a>
            ))}
          </div>
        </section>
        <p className="px-5 pb-24 text-sm text-muted md:px-10">
          Scripture on this guide is the King James text, then the 흠정역 한글성경전서, from www.keepbible.com alone. The desk does not post for you.
        </p>
      </main>
      <a
        href="https://github.com/henrynkoh/RDBrowser"
        className="fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 font-medium text-accent-ink shadow-[var(--shadow)] active:scale-[0.98]"
      >
        <GithubLogo size={18} weight="fill" />
        GitHub
      </a>
    </>
  );
}
