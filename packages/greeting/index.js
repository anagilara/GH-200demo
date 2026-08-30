export function packageGreeting(name = "Mundo") {
  return `Hola desde GitHub Packages, ${String(name).trim() || "Mundo"}!`;
}
