import { createGreeting } from "./greeting.js";

const form = document.querySelector("#greeting-form");
const nameInput = document.querySelector("#name");
const output = document.querySelector("#greeting-output");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  output.textContent = createGreeting(nameInput.value);
});

async function loadBuildInformation() {
  try {
    const response = await fetch("./build-info.json", { cache: "no-store" });
    if (!response.ok) {
      return;
    }

    const build = await response.json();
    document.querySelector("#build-environment").textContent = build.environment;
    document.querySelector("#build-sha").textContent = build.sha;
    document.querySelector("#build-run").textContent = build.run;
  } catch {
    // La aplicacion tambien debe funcionar al abrir el codigo fuente sin compilar.
  }
}

loadBuildInformation();
