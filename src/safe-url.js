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
