#!/usr/bin/env node
// Erzeugt data/licenses/ATTRIBUTION.md aus den Datensatz-Registern in data/licenses/.
// Der Text ist bewusst unabhängig vom Erzeugungsdatum, damit scripts/validate.mjs
// erkennen kann, ob die Datei veraltet ist.
//
// Aufruf: npm run attribution

import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const dir = join(root, "data", "licenses");
const target = join(dir, "ATTRIBUTION.md");

export function loadDatasets() {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ file: `data/licenses/${f}`, doc: JSON.parse(readFileSync(join(dir, f), "utf8")) }))
    .sort((a, b) => a.doc.id.localeCompare(b.doc.id, "de"));
}

/** Kürzt eine Notiz auf den ersten Satz, damit die erzeugte Seite lesbar bleibt. */
const firstSentence = (s, max = 240) => {
  if (!s) return "–";
  const cut = (s.split(/(?<=[.!?]) /)[0] ?? s).trim();
  return cut.length > max ? `${cut.slice(0, max).replace(/,?\s+\S*$/, "")} …` : cut;
};

const fullEntry = (d) => {
  const link = d.url.startsWith("http") ? `[${d.title}](${d.url})` : d.title;
  const bits = [d.licenseSpdx, d.doi && `doi:${d.doi}`, d.version && `v${d.version}`].filter(Boolean);
  return `- ${link} — ${bits.join(", ")} · [Lizenztext](${d.licenseUrl})`;
};

export function buildAttribution(entries = loadDatasets()) {
  const docs = entries.map((e) => e.doc);
  const app = docs.filter((d) => d.usage === "app");
  const other = docs.filter((d) => d.usage !== "app");
  const open = docs.filter((d) => !d.verified);

  return [
    "# Namensnennung der Kartendaten",
    "",
    "> Automatisch erzeugt aus `data/licenses/*.json` mit `npm run attribution`.",
    "> Nicht von Hand bearbeiten – Änderungen gehen beim nächsten Lauf verloren.",
    "",
    "Diese Datei liefert zwei Dinge: die kurze Quellenzeile für den Kartenfuß und das",
    "vollständige Verzeichnis für die „Über“-Seite.",
    "",
    "## Kurzform für die Kartenfußzeile",
    "",
    ...app.map((d) => `- ${d.attribution}`),
    "",
    "## Vollständige Angabe (Impressum / Über)",
    "",
    ...app.map(fullEntry),
    "",
    "## Nicht in der öffentlichen App verwendet",
    "",
    ...(other.length
      ? other.map((d) => `- **${d.id}** (${d.licenseSpdx}, usage: ${d.usage}) — ${firstSentence(d.notes ?? d.verificationNote)}`)
      : ["- _nichts_"]),
    "",
    "## Offene Lizenzprüfungen",
    "",
    "Noch nicht am Original verifiziert und vor dem Release zu klären:",
    "",
    ...(open.length
      ? open.map((d) => `- **${d.id}** — ${firstSentence(d.verificationNote ?? d.notes, 340)}`)
      : ["- alle Einträge verifiziert"]),
    "",
    "## Eigenanteile",
    "",
    "Eigene Kuratierung (Touren, abgeleitete Sprachräume, Konfidenzstufen, Paläo-Küstenableitungen)",
    "steht unter CC BY-SA 4.0, siehe [LICENSE-CONTENT.md](../../LICENSE-CONTENT.md). Fremdgeometrien",
    "von dieser Lizenz auszunehmen ist die Aufgabe der Listen oben.",
    "",
  ].join("\n");
}

const invokedDirectly = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (invokedDirectly) {
  const entries = loadDatasets();
  writeFileSync(target, buildAttribution(entries), "utf8");
  const app = entries.filter((e) => e.doc.usage === "app").length;
  console.log(`ATTRIBUTION.md geschrieben: ${entries.length} Datensätze, davon ${app} für die App.`);
}

