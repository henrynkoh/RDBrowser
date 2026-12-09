import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { safeHttps } from "./src/safe-url.js";

function which(command) {
  return spawnSync("which", [command], { encoding: "utf8" }).status === 0;
}

function cabInstalled() {
  const root = join(homedir(), ".connect-ai", "connect-ai-browser");
  if (!existsSync(root)) return false;
  return readdirSync(root).some((entry) => existsSync(join(root, entry, "bin", "cab.mjs")));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 2000) reject(new Error("too large"));
    });
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "rd-bridges",
      configureServer(server) {
        server.middlewares.use("/api/bridges", (_req, res) => {
          send(res, 200, {
            egoLite: which("ego-browser"),
            connectAiBrowser: cabInstalled(),
            secretsLeaveBrowser: false,
          });
        });
        server.middlewares.use("/api/ego-open", async (req, res) => {
          if (req.method !== "POST") return send(res, 405, { error: "POST only" });
          let body;
          try {
            body = await readJson(req);
          } catch {
            return send(res, 400, { error: "Unreadable request" });
          }
          const url = safeHttps(typeof body.url === "string" ? body.url : "");
          if (!url) return send(res, 400, { error: "Only a plain https address can be opened." });
          if (!which("ego-browser")) return send(res, 404, { error: "Ego lite is not on PATH." });
          const script = `const task = await useOrCreateTaskSpace('rd human study')
await openOrReuseTab(${JSON.stringify(url)}, { wait: true, timeout: 25 })
cliLog('rd opened human url')
`;
          const child = spawn("ego-browser", ["nodejs"], {
            detached: true,
            stdio: ["pipe", "ignore", "ignore"],
          });
          child.on("error", () => {});
          child.stdin.end(script);
          child.unref();
          send(res, 202, { opened: true });
        });
      },
    },
  ],
  server: { host: "127.0.0.1", port: 5173 },
});
