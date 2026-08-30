import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

await cp(path.join(root, "src"), dist, { recursive: true });
await cp(path.join(root, "lib", "greeting.js"), path.join(dist, "greeting.js"));

const buildInformation = {
  environment: process.env.APP_ENV || "local",
  sha: (process.env.GITHUB_SHA || "local").slice(0, 12),
  run: process.env.GITHUB_RUN_NUMBER || "local",
  generatedAt: new Date().toISOString()
};

await writeFile(
  path.join(dist, "build-info.json"),
  `${JSON.stringify(buildInformation, null, 2)}\n`,
  "utf8"
);

console.log(`Build listo en ${path.relative(root, dist)}`);
