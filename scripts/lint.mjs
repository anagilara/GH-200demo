import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const files = [
  "lib/greeting.js",
  "src/app.js",
  "scripts/build.mjs",
  "scripts/lint.mjs",
  "scripts/serve.mjs",
  "test/greeting.test.js",
  ".github/actions/javascript-greeting/index.js",
  "packages/greeting/index.js"
];

const issues = [];

for (const file of files) {
  const content = await readFile(file, "utf8");
  content.split("\n").forEach((line, index) => {
    if (line.includes("\t")) {
      issues.push(`${file}:${index + 1} contiene una tabulacion`);
    }
    if (line.endsWith(" ")) {
      issues.push(`${file}:${index + 1} contiene espacios finales`);
    }
  });

  const syntaxCheck = spawnSync(process.execPath, ["--check", file], {
    encoding: "utf8"
  });
  if (syntaxCheck.status !== 0) {
    issues.push(`${file}: ${syntaxCheck.stderr.trim()}`);
  }
}

if (issues.length > 0) {
  console.error(issues.join("\n"));
  process.exit(1);
}

console.log(`Lint correcto: ${files.length} archivos revisados`);
