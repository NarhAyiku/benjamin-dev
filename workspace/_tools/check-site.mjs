#!/usr/bin/env node
/**
 * Check the built site and write stages/02_build/output/site-report.md.
 * Run from the repo root after `pnpm build`:  pnpm check:site
 * Its first line is `pass` or `fail: <why>`, and the exit code matches. Any older
 * check.md is deleted, so a past verdict can never approve a new build.
 */
import { spawn } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = path.resolve(import.meta.dirname, "../..");
const DIST = path.join(ROOT, "dist/public");
const OUTPUT = path.join(ROOT, "workspace/stages/02_build/output");

const MAX_HTML_BYTES = 20 * 1024;
const MAX_ENTRY_GZIP_BYTES = 300 * 1024;
const START_PORT = "4600";
const SERVER_START_MS = 15_000;
const REQUEST_MS = 20_000;

const kb = bytes => `${Math.round(bytes / 1024)} KB`;
const result = (name, ok, detail = "") => ({ name, ok: Boolean(ok), detail });

function metaContent(html, key) {
  const tag = html.match(
    new RegExp(`<meta[^>]*(?:name|property)="${key}"[^>]*>`, "i")
  )?.[0];
  return tag?.match(/content="([^"]*)"/i)?.[1] ?? "";
}

function checkHtml(html) {
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1].trim() ?? "";
  const ogImage = metaContent(html, "og:image");
  const ogFile =
    ogImage && path.join(DIST, new URL(ogImage, "http://x").pathname);
  const size = Buffer.byteLength(html);

  return [
    result("Title names the owner", /Benjamin Narh/.test(title), title),
    result("Has a description", metaContent(html, "description").length >= 50),
    result(
      "Share image is in the build",
      ogFile && existsSync(ogFile),
      ogImage
    ),
    result("Has a favicon", /<link[^>]*rel="icon"/i.test(html)),
    result("No unfilled %VITE_ placeholders", !html.includes("%VITE_")),
    result("No Manus editor runtime", !/manus/i.test(html)),
    result("Pinch-zoom allowed", !/maximum-scale|user-scalable=no/i.test(html)),
    result(`HTML under ${kb(MAX_HTML_BYTES)}`, size < MAX_HTML_BYTES, kb(size)),
  ];
}

function checkEntryScript(html) {
  // Count the entry script plus everything the page preloads with it.
  const files = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)];
  const size = files.reduce(
    (sum, [, file]) =>
      sum + gzipSync(readFileSync(path.join(DIST, file))).length,
    0
  );
  return result(
    `First-load script under ${kb(MAX_ENTRY_GZIP_BYTES)} gzipped`,
    size > 0 && size < MAX_ENTRY_GZIP_BYTES,
    kb(size)
  );
}

function startServer() {
  const child = spawn("node", ["dist/index.js"], {
    cwd: ROOT,
    env: { ...process.env, NODE_ENV: "production", PORT: START_PORT },
  });
  const ready = new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("server did not start")),
      SERVER_START_MS
    );
    child.once("exit", code => reject(new Error(`server exited (${code})`)));
    child.stdout.on("data", chunk => {
      const url = String(chunk).match(/http:\/\/localhost:\d+/)?.[0];
      if (!url) return;
      clearTimeout(timer);
      resolve(url);
    });
  });
  return { child, ready };
}

async function checkLink(project, url) {
  const name = `${project}: ${url}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(REQUEST_MS) });
    return result(name, res.ok, String(res.status));
  } catch (error) {
    return result(name, false, error.message);
  }
}

async function checkProjects() {
  const { child, ready } = startServer();
  try {
    const base = await ready;
    const res = await fetch(`${base}/api/trpc/github.repos`, {
      signal: AbortSignal.timeout(REQUEST_MS),
    });
    const projects = (await res.json()).result.data.json;
    const synced = projects.filter(project => !project.featured);
    const links = projects.flatMap(project =>
      [project.url, project.liveUrl]
        .filter(Boolean)
        .map(url => checkLink(project.name, url))
    );
    return [
      result(
        "GitHub sync returned projects",
        synced.length > 0,
        synced.length
          ? `${synced.length} synced`
          : "GitHub may be rate-limiting"
      ),
      ...(await Promise.all(links)),
    ];
  } catch (error) {
    return [result("Project feed responds", false, error.message)];
  } finally {
    child.kill();
  }
}

rmSync(path.join(OUTPUT, "check.md"), { force: true });

const html = readFileSync(path.join(DIST, "index.html"), "utf8");
const results = [
  ...checkHtml(html),
  checkEntryScript(html),
  ...(await checkProjects()),
];
const failed = results.filter(item => !item.ok);
const verdict = failed.length
  ? `fail: ${failed.map(item => item.name).join("; ")}`
  : "pass";
const lines = results.map(
  ({ ok, name, detail }) =>
    `- [${ok ? "x" : " "}] ${name}${detail ? ` (${detail})` : ""}`
);

writeFileSync(
  path.join(OUTPUT, "site-report.md"),
  `${verdict}\n\n# Site checks\n\n${lines.join("\n")}\n`
);
console.log(`${lines.join("\n")}\n\n${verdict}`);
process.exit(failed.length ? 1 : 0);
