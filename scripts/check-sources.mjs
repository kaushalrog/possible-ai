import { readFile, writeFile } from "node:fs/promises";

const sourceText = await readFile(
  new URL("../src/data.ts", import.meta.url),
  "utf8",
);
const urls = [
  ...new Set(
    [...sourceText.matchAll(/url:\s*["']([^"']+)["']/g)].map(
      (match) => match[1],
    ),
  ),
];
const timeout = 20_000;

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "possible-ai-source-check/0.2" },
    });
    return {
      status: response.status,
      checkedAt: new Date().toISOString().slice(0, 10),
    };
  } catch (error) {
    return {
      status: 0,
      checkedAt: new Date().toISOString().slice(0, 10),
      error: error instanceof Error ? error.name : "unknown",
    };
  } finally {
    clearTimeout(timer);
  }
}

const manifest = Object.fromEntries(
  await Promise.all(urls.map(async (url) => [url, await check(url)])),
);
await writeFile(
  new URL("../src/access.json", import.meta.url),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

const failures = Object.entries(manifest).filter(
  ([, result]) =>
    result.status === 0 || result.status >= 500 || result.status === 404,
);
const restricted = Object.entries(manifest).filter(
  ([, result]) => result.status === 401 || result.status === 403,
);
console.log(`Checked ${urls.length} catalogue sources.`);
console.log(
  `Restricted or bot-protected sources requiring human review: ${restricted.length}.`,
);
if (failures.length > 0) {
  console.error(
    `Unreachable or missing sources: ${failures.map(([url]) => url).join(", ")}`,
  );
  process.exitCode = 1;
}
