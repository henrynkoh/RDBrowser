import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, "../out");
const docs = resolve(here, "../../docs");

rmSync(docs, { recursive: true, force: true });
mkdirSync(docs, { recursive: true });
cpSync(out, docs, { recursive: true });
writeFileSync(resolve(docs, ".nojekyll"), "");
console.log("Published", docs);
