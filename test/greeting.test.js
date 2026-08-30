import test from "node:test";
import assert from "node:assert/strict";

import { createGreeting, normalizeName } from "../lib/greeting.js";

test("normaliza espacios en un nombre", () => {
  assert.equal(normalizeName("  Ana   Gil  "), "Ana Gil");
});

test("usa Mundo cuando el nombre esta vacio", () => {
  assert.equal(normalizeName("   "), "Mundo");
});

test("usa Mundo cuando el valor no es texto", () => {
  assert.equal(normalizeName(null), "Mundo");
});

test("crea el saludo predeterminado", () => {
  assert.equal(createGreeting("GitHub Actions"), "Hola, GitHub Actions!");
});

test("acepta un prefijo personalizado", () => {
  assert.equal(createGreeting("equipo", "Bienvenido"), "Bienvenido, equipo!");
});
