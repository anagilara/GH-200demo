import fs from "node:fs";

function readInput(name, fallback) {
  const key = `INPUT_${name.replace(/ /g, "_").toUpperCase()}`;
  return (process.env[key] || fallback).trim();
}

function writeOutput(name, value) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${value}\n`);
}

const name = readInput("name", "Mundo").replace(/\s+/g, " ") || "Mundo";
const prefix = readInput("prefix", "Hola").replace(/\s+/g, " ") || "Hola";
const greeting = `${prefix}, ${name}!`;

writeOutput("greeting", greeting);
writeOutput("normalized-name", name);

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    `### Accion JavaScript\n\n${greeting}\n`
  );
}

console.log(greeting);
