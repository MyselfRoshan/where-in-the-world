// Resolves a country's flag SVG URL from the local dataset.
// SVGs live in ./flags and are keyed by lowercased cca3 code.
const flagModules = import.meta.glob("./flags/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

export function flagUrl(cca3) {
  if (!cca3) return undefined;
  return flagModules[`./flags/${cca3.toLowerCase()}.svg`];
}
