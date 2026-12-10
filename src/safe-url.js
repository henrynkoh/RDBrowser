export function safeHttps(input) {
  if (typeof input !== "string") return null;
  let url;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  return url.toString();
}

export function passageRequest(hash, search) {
  const raw = typeof hash === "string" && hash.startsWith("#") ? hash.slice(1) : typeof hash === "string" ? hash : "";
  let text = raw;
  try {
    text = decodeURIComponent(raw);
  } catch {
    text = raw;
  }
  if (/^rd:\/\//i.test(text.trim())) return text.trim();
  const query = new URLSearchParams(typeof search === "string" ? search : "").get("address");
  return query && query.trim() ? query.trim() : "";
}

export function findPassageByAddress(input, passages) {
  if (typeof input !== "string") return null;
  const match = input.trim().match(/^rd:\/\/([^/\s]+)\/(\d+)\/(\d+)/i);
  if (!match) return null;
  const slug = match[1].toLowerCase().replace(/[^a-z0-9]/g, "");
  const chapter = Number(match[2]);
  const verse = Number(match[3]);
  return (
    passages.find(
      (passage) =>
        passage.chapter === chapter &&
        passage.verses.some((item) => item.n === verse) &&
        passage.slugs.some((item) => item.replace(/[^a-z0-9]/g, "") === slug)
    ) || null
  );
}
