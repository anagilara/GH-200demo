export function normalizeName(value) {
  if (typeof value !== "string") {
    return "Mundo";
  }

  const normalized = value.trim().replace(/\s+/g, " ");
  return normalized || "Mundo";
}

export function createGreeting(name, prefix = "Hola") {
  const normalizedName = normalizeName(name);
  const normalizedPrefix = normalizeName(prefix);
  return `${normalizedPrefix}, ${normalizedName}!`;
}
