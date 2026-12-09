const themeButton = document.querySelector("#theme");
const menuButton = document.querySelector("#menu");
const rail = document.querySelector(".rail");
const scrim = document.querySelector(".scrim");
const finder = document.querySelector("#finder");
const empty = document.querySelector("#finder-empty");
const links = [...document.querySelectorAll(".rail-scroll a")];

const stored = localStorage.getItem("rd-guide-theme");
if (stored === "dark" || stored === "light") {
  document.documentElement.dataset.theme = stored;
}
syncThemeLabel();

themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("rd-guide-theme", next);
  syncThemeLabel();
});

function syncThemeLabel() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.textContent = dark ? "Light page" : "Dark page";
}

function closeRail() {
  rail.classList.remove("open");
  scrim.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const open = rail.classList.toggle("open");
  scrim.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
});
scrim.addEventListener("click", closeRail);
links.forEach((link) => link.addEventListener("click", closeRail));

finder.addEventListener("input", () => {
  const query = finder.value.trim().toLowerCase();
  let shown = 0;
  links.forEach((link) => {
    const match = link.textContent.toLowerCase().includes(query);
    link.hidden = !match;
    if (match) shown += 1;
  });
  empty.hidden = shown > 0;
});

const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.dataset.visible = entry.isIntersecting ? "1" : "0";
    });
    const ranked = sections
      .filter((section) => section.dataset.visible === "1")
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    const pick = ranked.find((section) => section.getBoundingClientRect().top >= 0) || ranked[0];
    if (!pick) return;
    links.forEach((link) => {
      const current = link.getAttribute("href") === `#${pick.id}`;
      if (current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  },
  { rootMargin: "-10% 0px -40% 0px", threshold: [0.1, 0.25, 0.6] }
);
sections.forEach((section) => spy.observe(section));
links[0]?.setAttribute("aria-current", "true");

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const node = document.querySelector(button.dataset.copy);
    const text = node?.innerText?.trim() || "";
    const original = button.dataset.label || button.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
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
      button.textContent = copied ? "Copied" : "Select text";
    }
    window.setTimeout(() => {
      button.textContent = original;
    }, 1600);
  });
});
